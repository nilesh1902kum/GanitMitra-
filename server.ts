import 'dotenv/config';
import express from 'express';
import path from 'path';
import {fileURLToPath} from 'url';
import {GoogleGenAI, ThinkingLevel, Type} from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({limit: '12mb'}));

function getAiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getLanguageDirective(language: string): string {
  if (language === 'hi') {
    return 'Respond completely in warm, clear, everyday Hindi (Devanagari script). Keep math symbols and LaTeX standard ($...$), while writing explanations, hints, real-life examples, and encouragement in gentle Hindi.';
  }
  if (language === 'hinglish') {
    return 'Respond in natural, friendly Hinglish (Hindi written in Roman script mixed with simple English maths terms, like a kind Indian elder sibling or favourite school teacher). Keep LaTeX clean ($...$).';
  }
  return 'Respond in warm, crystal-clear, encouraging English suitable for Indian students and learners.';
}

function getFearToneDirective(fearLevel: number): string {
  if (fearLevel >= 4) {
    return 'The learner feels VERY nervous or scared about maths right now (Fear Meter 4–5/5). Go extra slowly, break every step into tiny bite-sized pieces, avoid heavy jargon, praise their courage for asking, and reassure them warmly.';
  }
  if (fearLevel === 3) {
    return 'The learner feels moderately unsure about maths (Fear Meter 3/5). Keep the tone calm, patient, structured, and reassuring with clear analogies.';
  }
  return 'The learner feels fairly comfortable (Fear Meter 1–2/5). Be encouraging, crisp, mathematically accurate, and still explain the "why" behind each step.';
}

function getModeDirective(mode: string, userAttempt?: string): string {
  switch (mode) {
    case 'eli7':
      return 'MODE: EXPLAIN LIKE I AM 7 YEARS OLD. Use ultra-simple words, playful visual stories (roti slices, marbles, laddoos, steps on a staircase), zero intimidating vocabulary, and tiny steps.';
    case 'simpler':
      return 'MODE: MAKE IT SIMPLER. Re-explain the problem more gently and simply than a textbook would, breaking any tricky algebraic jump into smaller, obvious micro-steps.';
    case 'more_detail':
      return 'MODE: EXPLAIN IN MORE DETAIL. Provide deeper mathematical intuition, justify every rule or theorem used, mention edge cases or exam traps, and show how it connects to broader concepts.';
    case 'check_attempt':
      return `MODE: CHECK STUDENT ATTEMPT. The student tried this answer/working: "${userAttempt || ''}". If they are right, celebrate warmly and reinforce why their thinking works. If they made a mistake, NEVER scold or sound harsh — start with something like "No worries, great try!" (in the selected language), point out the exact spot where things slipped gently, give a helpful hint, and walk through the clean solution.`;
    case 'full_solution':
      return 'MODE: FULL STEP-BY-STEP SOLUTION. Provide a gentle first hint, then every logical step with the "why" behind it, a relatable real-life example, final answer, and a memory trick.';
    case 'hint_first':
    default:
      return 'MODE: HINTS FIRST, FINAL ANSWER LATER. Make the "hint" field a genuinely helpful first nudge that lets the student try on their own without spoiling the final number, while still populating the complete step-by-step solution and finalAnswer cleanly in their dedicated JSON fields so the UI can reveal them progressively when the student is ready.';
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ok: true});
});

app.post('/api/tutor', async (req, res) => {
  try {
    const {
      question = '',
      imageBase64,
      imageMimeType,
      history = [],
      language = 'en',
      level = 'Class 8',
      fearLevel = 3,
      mode = 'hint_first',
      userAttempt,
    } = req.body ?? {};

    if (!question.trim() && !imageBase64) {
      res.status(400).json({error: 'Please enter a maths question or upload a photo.'});
      return;
    }

    const ai = getAiClient();

    const systemInstruction = `You are GanitMitra ("Maths Friend"), a deeply empathetic, patient, fear-removing mathematics tutor for learners across India and the world — covering Class 1 to 12 (NCERT/CBSE), JEE, NEET, Olympiads, and Adult Beginners.

Core Philosophy:
- Never intimidate, rush, or judge. Mistakes are stepping stones.
- Always explain WHY each step works, not just mechanical rules.
- Use inline KaTeX math wrapped in single dollar signs like $x^2 + 3x = 0$ or $\\frac{3}{4}$ wherever mathematical expressions appear. Never use double backslashes carelessly outside LaTeX; ensure valid LaTeX syntax.
- Target learner level: ${level}.
- ${getLanguageDirective(language)}
- ${getFearToneDirective(Number(fearLevel) || 3)}
- ${getModeDirective(mode, userAttempt)}
- If an image is provided, first perform accurate OCR to transcribe the maths problem into "extractedQuestion", then solve and explain it carefully.
- Keep explanations concise, structured, and warm.`;

    const recentContext = Array.isArray(history)
      ? history
          .slice(-4)
          .map((m: {role?: string; text?: string}) => `${m.role === 'user' ? 'Student' : 'GanitMitra'}: ${String(m.text || '').slice(0, 400)}`)
          .join('\n')
      : '';

    const promptText = [
      recentContext ? `Recent conversation context:\n${recentContext}\n` : '',
      question.trim()
        ? `Student's maths question: ${question.trim()}`
        : 'Please read the maths problem from the uploaded photo accurately and explain it step-by-step.',
      userAttempt ? `Student's own attempt: ${userAttempt}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    const parts: Array<{text?: string; inlineData?: {mimeType: string; data: string}}> = [];
    if (imageBase64 && typeof imageBase64 === 'string') {
      const cleanedBase64 = imageBase64.includes(',') ? imageBase64.split(',')[1] : imageBase64;
      parts.push({
        inlineData: {
          mimeType: typeof imageMimeType === 'string' && imageMimeType.startsWith('image/') ? imageMimeType : 'image/jpeg',
          data: cleanedBase64,
        },
      });
    }
    parts.push({text: promptText});

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: {parts},
      config: {
        systemInstruction,
        thinkingConfig: {thinkingLevel: ThinkingLevel.MEDIUM},
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            extractedQuestion: {
              type: Type.STRING,
              description: 'Clean statement of the question (especially OCR transcription if an image was attached).',
            },
            warmOpening: {
              type: Type.STRING,
              description: 'Short, warm, fear-reducing opening sentence.',
            },
            hint: {
              type: Type.STRING,
              description: 'Gentle first hint that guides the student toward the first step without revealing the final answer.',
            },
            steps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: {type: Type.STRING, description: 'Short title for this step'},
                  math: {type: Type.STRING, description: 'The mathematical expression or working using $...$ KaTeX syntax'},
                  why: {type: Type.STRING, description: 'Plain-language explanation of WHY we do this step'},
                },
                required: ['title', 'math', 'why'],
              },
              description: 'Ordered step-by-step solution.',
            },
            realLifeExample: {
              type: Type.STRING,
              description: 'A relatable everyday real-life example showing this concept in action.',
            },
            finalAnswer: {
              type: Type.STRING,
              description: 'Clear final answer using $...$ KaTeX syntax where helpful.',
            },
            memoryTrick: {
              type: Type.STRING,
              description: 'A short memorable trick or mental anchor for remembering the idea.',
            },
            encouragement: {
              type: Type.STRING,
              description: 'Warm, motivating closing sentence.',
            },
            detectedTopic: {
              type: Type.STRING,
              description: 'Short maths topic name (e.g. Fractions, Quadratic Equations, Trigonometry).',
            },
            prerequisiteTip: {
              type: Type.STRING,
              description: 'Optional gentle pointer to a prerequisite concept if useful (or empty string).',
            },
            attemptCorrect: {
              type: Type.BOOLEAN,
              description: 'Only meaningful when mode is check_attempt: true if student attempt is correct, false otherwise.',
            },
          },
          required: [
            'extractedQuestion',
            'warmOpening',
            'hint',
            'steps',
            'realLifeExample',
            'finalAnswer',
            'memoryTrick',
            'encouragement',
            'detectedTopic',
          ],
        },
      },
    });

    const rawText = (response.text ?? '{}').trim();
    const parsed = JSON.parse(rawText);
    res.json(parsed);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unable to reach AI Tutor right now.';
    console.error('[/api/tutor] error:', err);
    res.status(500).json({error: message});
  }
});

app.post('/api/practice/generate', async (req, res) => {
  try {
    const {
      level = 'Class 8',
      chapter = 'Linear Equations',
      difficulty = 'medium',
      examStyle = 'Boards',
      language = 'en',
      count = 4,
    } = req.body ?? {};

    const safeCount = Math.min(Math.max(Number(count) || 4, 1), 6);
    const ai = getAiClient();

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Generate ${safeCount} original, crystal-clear multiple-choice maths practice questions for:
- Level: ${level}
- Chapter/Topic: ${chapter}
- Difficulty: ${difficulty}
- Exam Style: ${examStyle} (Boards / JEE Main / JEE Advanced / NEET Basic Maths / Olympiad / Friendly Concept Check)

${getLanguageDirective(language)}
Wrap math expressions in single dollar signs ($...$) for KaTeX.
Ensure exactly 4 distinct options per question and a verified correctIndex (0–3). Include a helpful hint (without giving away the option) and a warm step-by-step explanation.`,
      config: {
        thinkingConfig: {thinkingLevel: ThinkingLevel.LOW},
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: {type: Type.STRING},
              question: {type: Type.STRING},
              options: {
                type: Type.ARRAY,
                items: {type: Type.STRING},
              },
              correctIndex: {type: Type.INTEGER},
              hint: {type: Type.STRING},
              explanation: {type: Type.STRING},
              topic: {type: Type.STRING},
              difficulty: {type: Type.STRING},
            },
            required: ['id', 'question', 'options', 'correctIndex', 'hint', 'explanation', 'topic', 'difficulty'],
          },
        },
      },
    });

    const rawText = (response.text ?? '[]').trim();
    const parsed = JSON.parse(rawText);
    res.json({questions: parsed});
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unable to generate practice questions right now.';
    console.error('[/api/practice/generate] error:', err);
    res.status(500).json({error: message});
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GanitMitra server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();

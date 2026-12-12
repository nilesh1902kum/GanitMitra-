import React, {useEffect, useRef, useState} from 'react';
import {
  Camera,
  CheckCircle2,
  ChevronRight,
  Image as ImageIcon,
  Lightbulb,
  Loader2,
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {Language, MathLevel, TutorMessage, TutorResponse} from '../types';
import {tLoc, UI_COPY} from '../data/i18n';
import {MathText} from './MathText';
import {speakText, startVoiceRecognition, stopSpeaking} from '../utils/speech';

interface AITutorViewProps {
  language: Language;
  level: MathLevel;
  fearLevel: number;
  initialPrompt?: string;
  onClearInitialPrompt?: () => void;
  onQuestionAsked: (topic: string) => void;
  onRecordTopicAttempt: (topic: string, isCorrect: boolean) => void;
}

const STARTER_PROMPTS: Record<Language, string[]> = {
  en: [
    'Why do we find LCM when adding 1/3 + 1/4?',
    'Solve 3x + 7 = 22 step by step',
    'Explain sin²θ + cos²θ = 1 with a real-life example',
    'Find the derivative of x³ + 5x calmly',
  ],
  hi: [
    '1/3 + 1/4 जोड़ते समय LCM क्यों निकालते हैं?',
    '3x + 7 = 22 को चरण-दर-चरण हल करें',
    'प्रतिशत (Percentage) को आसान उदाहरण से समझाएं',
    'द्विघात समीकरण x² - 5x + 6 = 0 हल करें',
  ],
  hinglish: [
    '1/3 + 1/4 add karte waqt LCM kyun lete hain?',
    '3x + 7 = 22 ko step-by-step solve karo',
    'Quadratic formula yaad karne ka aasaan tarika batao',
    'x³ + 5x ka derivative simple language mein samjhao',
  ],
};

export const AITutorView: React.FC<AITutorViewProps> = ({
  language,
  level,
  fearLevel,
  initialPrompt,
  onClearInitialPrompt,
  onQuestionAsked,
  onRecordTopicAttempt,
}) => {
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [input, setInput] = useState('');
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imageMimeType, setImageMimeType] = useState<string>('image/jpeg');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [attemptInputs, setAttemptInputs] = useState<Record<string, string>>({});

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const stopVoiceRef = useRef<(() => void) | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialPrompt && initialPrompt.trim()) {
      setInput(initialPrompt);
      onClearInitialPrompt?.();
    }
  }, [initialPrompt, onClearInitialPrompt]);

  useEffect(() => {
    endRef.current?.scrollIntoView({behavior: 'smooth', block: 'end'});
  }, [messages, loading]);

  useEffect(() => {
    return () => {
      stopSpeaking();
      stopVoiceRef.current?.();
    };
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      setError(
        language === 'hi'
          ? 'कृपया 8 MB से छोटी फोटो चुनें।'
          : 'Please choose a photo smaller than 8 MB.'
      );
      return;
    }
    setImageMimeType(file.type || 'image/jpeg');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageBase64(reader.result);
        setError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleVoice = () => {
    if (isListening) {
      stopVoiceRef.current?.();
      stopVoiceRef.current = null;
      setIsListening(false);
      return;
    }
    setError(null);
    setIsListening(true);
    const stopFn = startVoiceRecognition(
      language,
      (transcript) => {
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
      },
      () => {
        setIsListening(false);
        stopVoiceRef.current = null;
      },
      (msg) => {
        setError(msg);
        setIsListening(false);
      }
    );
    stopVoiceRef.current = stopFn;
  };

  const callTutorApi = async (params: {
    question: string;
    mode: 'hint_first' | 'full_solution' | 'eli7' | 'simpler' | 'more_detail' | 'check_attempt';
    userAttempt?: string;
    imgBase64?: string | null;
    imgMime?: string;
    displayUserText: string;
  }) => {
    setError(null);
    setLoading(true);

    const userMsg: TutorMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: params.displayUserText,
      imagePreview: params.imgBase64 || undefined,
      mode: params.mode,
      timestamp: Date.now(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);

    try {
      const response = await fetch('/api/tutor', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          question: params.question,
          imageBase64: params.imgBase64 || undefined,
          imageMimeType: params.imgMime,
          history: messages.slice(-4).map((m) => ({
            role: m.role,
            text: m.structured
              ? `${m.structured.extractedQuestion} -> ${m.structured.finalAnswer}`
              : m.text,
          })),
          language,
          level,
          fearLevel,
          mode: params.mode,
          userAttempt: params.userAttempt,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not get an answer right now.');
      }

      const structured = data as TutorResponse;
      const assistantMsg: TutorMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: structured.warmOpening,
        mode: params.mode,
        structured,
        revealStage: params.mode === 'hint_first' ? 'hint' : 'full',
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, assistantMsg]);
      onQuestionAsked(structured.detectedTopic || 'General Maths');
      if (params.mode === 'check_attempt' && typeof structured.attemptCorrect === 'boolean') {
        onRecordTopicAttempt(structured.detectedTopic || 'General Maths', structured.attemptCorrect);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!input.trim() && !imageBase64) || loading) return;
    const q = input.trim();
    const img = imageBase64;
    const mime = imageMimeType;
    setInput('');
    setImageBase64(null);
    if (fileInputRef.current) fileInputRef.current.value = '';

    await callTutorApi({
      question: q,
      mode: 'hint_first',
      imgBase64: img,
      imgMime: mime,
      displayUserText:
        q ||
        (language === 'hi'
          ? 'फोटो से सवाल समझें'
          : language === 'hinglish'
            ? 'Photo se sawal samjhao'
            : 'Please read and explain the maths problem in this photo'),
    });
  };

  const handleReframe = async (
    originalQuestion: string,
    mode: 'eli7' | 'simpler' | 'more_detail'
  ) => {
    if (loading) return;
    const labels = {
      eli7: tLoc(UI_COPY.tutor.eli7, language),
      simpler: tLoc(UI_COPY.tutor.simpler, language),
      more_detail: tLoc(UI_COPY.tutor.moreDetail, language),
    };
    await callTutorApi({
      question: originalQuestion,
      mode,
      displayUserText: `${labels[mode]} — ${originalQuestion}`,
    });
  };

  const handleCheckAttempt = async (msgId: string, originalQuestion: string) => {
    const attempt = (attemptInputs[msgId] || '').trim();
    if (!attempt || loading) return;
    setAttemptInputs((prev) => ({...prev, [msgId]: ''}));
    await callTutorApi({
      question: originalQuestion,
      mode: 'check_attempt',
      userAttempt: attempt,
      displayUserText:
        language === 'hi'
          ? `मेरा प्रयास: ${attempt}`
          : language === 'hinglish'
            ? `Mera try: ${attempt}`
            : `My attempt: ${attempt}`,
    });
  };

  const updateRevealStage = (msgId: string, stage: 'hint' | 'steps' | 'full') => {
    setMessages((prev) =>
      prev.map((m) => (m.id === msgId ? {...m, revealStage: stage} : m))
    );
  };

  const handleSpeak = (msg: TutorMessage) => {
    if (speakingMsgId === msg.id) {
      stopSpeaking();
      setSpeakingMsgId(null);
      return;
    }
    const s = msg.structured;
    const textToRead = s
      ? [
          s.warmOpening,
          msg.revealStage === 'hint'
            ? s.hint
            : [
                ...s.steps.map((st, i) => `Step ${i + 1}: ${st.title}. ${st.why}`),
                s.realLifeExample,
                msg.revealStage === 'full' ? `Final answer: ${s.finalAnswer}` : '',
              ].join('. '),
        ].join('. ')
      : msg.text;

    setSpeakingMsgId(msg.id);
    speakText(textToRead, language, () => setSpeakingMsgId(null));
  };

  const fearInfo = UI_COPY.fearMeter.levels[Math.min(Math.max(fearLevel - 1, 0), 4)];

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Header summary */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            {level} · {tLoc(fearInfo.label, language)} ({fearLevel}/5)
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {tLoc(UI_COPY.nav.tutor, language)}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
            {tLoc(UI_COPY.tutor.hintFirstNote, language)}
          </p>
        </div>
      </div>

      {/* Conversation thread */}
      <div className="mt-6 space-y-6 min-h-[340px]">
        {messages.length === 0 && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              {language === 'hi'
                ? 'कोई भी सवाल पूछें — यहाँ कोई भी सवाल छोटा नहीं होता।'
                : language === 'hinglish'
                  ? 'Koi bhi sawal poocho — yahan koi sawal chhota ya silly nahi hota.'
                  : 'Ask anything freely — no question is ever too basic here.'}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {tLoc(fearInfo.note, language)}
            </p>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {STARTER_PROMPTS[language].map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => setInput(prompt)}
                  className="text-left rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 px-4 py-3 text-sm text-slate-800 dark:text-slate-100 hover:border-teal-600 dark:hover:border-teal-500 hover:bg-teal-50/40 dark:hover:bg-teal-950/30 transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => {
          if (msg.role === 'user') {
            return (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-xl rounded-xl bg-teal-700 text-white px-4 py-3 shadow-xs">
                  {msg.imagePreview && (
                    <img
                      src={msg.imagePreview}
                      alt="Uploaded maths question"
                      referrerPolicy="no-referrer"
                      className="mb-2.5 max-h-52 rounded-lg object-contain bg-white/10"
                    />
                  )}
                  <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
                    <MathText text={msg.text} />
                  </p>
                </div>
              </div>
            );
          }

          const s = msg.structured;
          const stage = msg.revealStage || 'full';

          return (
            <article
              key={msg.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5"
            >
              {/* Meta & Audio */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-teal-700 dark:text-teal-400">
                    {tLoc(UI_COPY.brand, language)}
                  </span>
                  {s?.detectedTopic && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{s.detectedTopic}</span>
                    </>
                  )}
                  {msg.mode === 'eli7' && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{tLoc(UI_COPY.tutor.eli7, language)}</span>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleSpeak(msg)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {speakingMsgId === msg.id ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                      {tLoc(UI_COPY.tutor.stopAudio, language)}
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      {tLoc(UI_COPY.tutor.listenAloud, language)}
                    </>
                  )}
                </button>
              </div>

              {s ? (
                <>
                  {/* Warm opening */}
                  <p className="text-base text-slate-800 dark:text-slate-100 leading-relaxed">
                    <MathText text={s.warmOpening} />
                  </p>

                  {/* OCR extracted question if different */}
                  {s.extractedQuestion && (
                    <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 px-4 py-3 text-sm text-slate-700 dark:text-slate-200">
                      <span className="font-semibold text-slate-900 dark:text-white mr-2">
                        {language === 'hi' ? 'प्रश्न:' : 'Question:'}
                      </span>
                      <MathText text={s.extractedQuestion} />
                    </div>
                  )}

                  {/* Gentle First Hint */}
                  <div className="rounded-lg border border-amber-200/80 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/30 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-900 dark:text-amber-200">
                      <Lightbulb className="w-4 h-4 shrink-0" />
                      <span>
                        {language === 'hi'
                          ? 'पहला संकेत (Hint)'
                          : language === 'hinglish'
                            ? 'Pehla Hint'
                            : 'Gentle First Hint'}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed">
                      <MathText text={s.hint} />
                    </p>
                  </div>

                  {/* Try your own answer before revealing! */}
                  {stage === 'hint' && (
                    <div className="space-y-3 pt-1">
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={attemptInputs[msg.id] || ''}
                          onChange={(e) =>
                            setAttemptInputs((prev) => ({...prev, [msg.id]: e.target.value}))
                          }
                          placeholder={tLoc(UI_COPY.tutor.tryYourself, language)}
                          className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600"
                        />
                        <button
                          type="button"
                          onClick={() => handleCheckAttempt(msg.id, s.extractedQuestion)}
                          disabled={loading || !(attemptInputs[msg.id] || '').trim()}
                          className="rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {tLoc(UI_COPY.tutor.checkAnswer, language)}
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateRevealStage(msg.id, 'steps')}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-teal-700/30 bg-teal-50 dark:bg-teal-950/50 px-3.5 py-2 text-xs font-semibold text-teal-900 dark:text-teal-200 hover:bg-teal-100 dark:hover:bg-teal-900/50 transition-colors cursor-pointer"
                        >
                          {tLoc(UI_COPY.tutor.showSteps, language)}
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => updateRevealStage(msg.id, 'full')}
                          className="rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                        >
                          {tLoc(UI_COPY.tutor.showAnswer, language)}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step-by-step working with WHY */}
                  {(stage === 'steps' || stage === 'full') && s.steps?.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {language === 'hi'
                          ? 'चरण-दर-चरण हल (हर कदम के “क्यों” के साथ)'
                          : language === 'hinglish'
                            ? 'Step-by-Step Solution (Har step ke “kyun” ke saath)'
                            : 'Step-by-Step Explanation (With “Why”)'}
                      </h3>
                      <ol className="space-y-3">
                        {s.steps.map((step, i) => (
                          <li
                            key={i}
                            className="rounded-lg border border-slate-200/90 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-4"
                          >
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                              {i + 1}. {step.title}
                            </p>
                            {step.math && (
                              <div className="mt-2 font-mono text-sm sm:text-base text-teal-900 dark:text-teal-200">
                                <MathText text={step.math} />
                              </div>
                            )}
                            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                              <span className="font-medium text-slate-800 dark:text-slate-200">
                                {language === 'hi' ? 'क्यों? ' : language === 'hinglish' ? 'Kyun? ' : 'Why? '}
                              </span>
                              <MathText text={step.why} />
                            </p>
                          </li>
                        ))}
                      </ol>

                      {stage === 'steps' && (
                        <button
                          type="button"
                          onClick={() => updateRevealStage(msg.id, 'full')}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 transition-colors cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {tLoc(UI_COPY.tutor.showAnswer, language)}
                        </button>
                      )}
                    </div>
                  )}

                  {/* Final Answer + Real-life Example + Memory Trick */}
                  {stage === 'full' && (
                    <div className="space-y-4 pt-1">
                      <div className="rounded-lg border border-teal-200 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/40 p-4">
                        <p className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                          {language === 'hi' ? 'अंतिम उत्तर' : language === 'hinglish' ? 'Final Answer' : 'Final Answer'}
                        </p>
                        <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
                          <MathText text={s.finalAnswer} />
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4">
                          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {language === 'hi'
                              ? 'असली ज़िंदगी का उदाहरण'
                              : language === 'hinglish'
                                ? 'Real-Life Example'
                                : 'Real-Life Example'}
                          </p>
                          <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                            <MathText text={s.realLifeExample} />
                          </p>
                        </div>

                        <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4">
                          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {language === 'hi'
                              ? 'याद रखने की आसान ट्रिक'
                              : language === 'hinglish'
                                ? 'Memory Trick'
                                : 'Memory Trick'}
                          </p>
                          <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                            <MathText text={s.memoryTrick} />
                          </p>
                        </div>
                      </div>

                      {s.prerequisiteTip && (
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          <strong className="text-slate-800 dark:text-slate-200">
                            {language === 'hi' ? 'बुनियादी सुझाव: ' : 'Helpful Foundation: '}
                          </strong>
                          <MathText text={s.prerequisiteTip} />
                        </p>
                      )}

                      <p className="text-sm font-medium text-teal-800 dark:text-teal-300">
                        <MathText text={s.encouragement} />
                      </p>
                    </div>
                  )}

                  {/* Reframing Buttons: ELI7, Simpler, More Detail */}
                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => handleReframe(s.extractedQuestion, 'eli7')}
                      className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-100 hover:border-teal-600 dark:hover:border-teal-500 transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {tLoc(UI_COPY.tutor.eli7, language)}
                    </button>
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => handleReframe(s.extractedQuestion, 'simpler')}
                      className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-100 hover:border-teal-600 dark:hover:border-teal-500 transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {tLoc(UI_COPY.tutor.simpler, language)}
                    </button>
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => handleReframe(s.extractedQuestion, 'more_detail')}
                      className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-100 hover:border-teal-600 dark:hover:border-teal-500 transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {tLoc(UI_COPY.tutor.moreDetail, language)}
                    </button>
                  </div>
                </>
              ) : (
                <p className="text-sm text-slate-700 dark:text-slate-200">
                  <MathText text={msg.text} />
                </p>
              )}
            </article>
          );
        })}

        {loading && (
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 text-sm text-slate-600 dark:text-slate-300">
            <Loader2 className="w-4 h-4 animate-spin text-teal-700 dark:text-teal-400" />
            <span>
              {language === 'hi'
                ? 'गणितमित्र आपके लिए आसान चरण तैयार कर रहा है...'
                : language === 'hinglish'
                  ? 'GanitMitra aapke liye aasaan steps tayyar kar raha hai...'
                  : 'GanitMitra is preparing a calm, step-by-step explanation...'}
            </span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-sm text-rose-800 dark:text-rose-200"
          >
            {error}
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Composer Bar */}
      <form
        onSubmit={handleSubmit}
        className="mt-6 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 sm:p-4 shadow-xs"
      >
        {imageBase64 && (
          <div className="mb-3 flex items-center gap-3 rounded-lg bg-slate-50 dark:bg-slate-800 p-2.5">
            <img
              src={imageBase64}
              alt="Preview of uploaded maths problem"
              referrerPolicy="no-referrer"
              className="h-16 w-16 rounded-md object-cover border border-slate-200 dark:border-slate-700"
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                {language === 'hi' ? 'फोटो संलग्न (OCR तैयार)' : 'Photo attached (OCR ready)'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {language === 'hi'
                  ? 'AI फोटो से सवाल पढ़कर समझाएगा'
                  : 'GanitMitra will read the handwritten or printed maths problem'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setImageBase64(null);
                if (fileInputRef.current) fileInputRef.current.value = '';
              }}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              aria-label="Remove image"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <textarea
          rows={2}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          placeholder={tLoc(UI_COPY.tutor.placeholder, language)}
          className="w-full resize-none bg-transparent text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none"
        />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleImageUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              {tLoc(UI_COPY.tutor.uploadPhoto, language)}
            </button>

            <button
              type="button"
              onClick={toggleVoice}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                isListening
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              {isListening
                ? tLoc(UI_COPY.tutor.listening, language)
                : tLoc(UI_COPY.tutor.voiceInput, language)}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading || (!input.trim() && !imageBase64)}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            {tLoc(UI_COPY.tutor.send, language)}
          </button>
        </div>
      </form>
    </section>
  );
};

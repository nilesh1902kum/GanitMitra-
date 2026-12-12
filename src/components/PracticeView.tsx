import React, {useEffect, useMemo, useState} from 'react';
import {
  CheckCircle2,
  Clock,
  Flame,
  Lightbulb,
  Loader2,
  MessageSquare,
  RefreshCw,
  Timer,
  XCircle,
} from 'lucide-react';
import {Difficulty, ExamStyle, Language, MathLevel, MockTestResult, PracticeQuestion} from '../types';
import {CURATED_QUESTIONS, DAILY_CHALLENGE} from '../data/curriculum';
import {tLoc, UI_COPY} from '../data/i18n';
import {getTodayISO} from '../utils/storage';
import {MathText} from './MathText';

interface PracticeViewProps {
  language: Language;
  level: MathLevel;
  initialTopicFilter?: string;
  dailyChallengeDoneDate: string;
  onRecordAttempt: (topic: string, isCorrect: boolean) => void;
  onCompleteDailyChallenge: () => void;
  onCompleteMockTest: (result: MockTestResult) => void;
  onAskTutor: (prompt: string) => void;
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  language,
  level,
  initialTopicFilter,
  dailyChallengeDoneDate,
  onRecordAttempt,
  onCompleteDailyChallenge,
  onCompleteMockTest,
  onAskTutor,
}) => {
  const [mode, setMode] = useState<'practice' | 'mock' | 'daily'>('practice');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [examStyle, setExamStyle] = useState<ExamStyle | 'all'>('all');
  const [customQuestions, setCustomQuestions] = useState<PracticeQuestion[]>([]);
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);

  // Practice card states
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [feedbackBanner, setFeedbackBanner] = useState<Record<string, {ok: boolean; msg: string}>>({});

  // Timed Mock Test states
  const [mockActive, setMockActive] = useState(false);
  const [mockQuestions, setMockQuestions] = useState<PracticeQuestion[]>([]);
  const [mockAnswers, setMockAnswers] = useState<Record<string, number>>({});
  const [mockSecondsLeft, setMockSecondsLeft] = useState(300);
  const [mockStartTime, setMockStartTime] = useState<number>(0);
  const [mockSummary, setMockSummary] = useState<MockTestResult | null>(null);

  const combinedQuestions = useMemo(() => {
    const all = [...customQuestions, ...CURATED_QUESTIONS];
    return all.filter((q) => {
      const diffOk = difficulty === 'all' || q.difficulty === difficulty;
      const styleOk = examStyle === 'all' || q.examStyle === examStyle;
      return diffOk && styleOk;
    });
  }, [customQuestions, difficulty, examStyle]);

  useEffect(() => {
    if (!mockActive) return;
    const id = window.setInterval(() => {
      setMockSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [mockActive]);

  useEffect(() => {
    if (mockActive && mockSecondsLeft === 0) {
      finishMockTest();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mockSecondsLeft, mockActive]);

  const handleSelectOption = (q: PracticeQuestion, idx: number, isDaily = false) => {
    if (selectedAnswers[q.id] === q.correctIndex) return; // already mastered this card
    setSelectedAnswers((prev) => ({...prev, [q.id]: idx}));
    const isCorrect = idx === q.correctIndex;
    onRecordAttempt(q.topic, isCorrect);

    if (isCorrect) {
      const list = UI_COPY.encouragements.rightAttempt;
      const msg = tLoc(list[Math.floor(Math.random() * list.length)], language);
      setFeedbackBanner((prev) => ({...prev, [q.id]: {ok: true, msg}}));
      if (isDaily) {
        onCompleteDailyChallenge();
      }
    } else {
      const list = UI_COPY.encouragements.wrongAttempt;
      const msg = tLoc(list[Math.floor(Math.random() * list.length)], language);
      setFeedbackBanner((prev) => ({...prev, [q.id]: {ok: false, msg}}));
    }
  };

  const handleGenerateQuestions = async () => {
    setGenerating(true);
    setGenError(null);
    try {
      const chosenStyle = examStyle === 'all' ? (level === 'JEE' ? 'JEE Main' : level === 'NEET' ? 'NEET' : 'Boards') : examStyle;
      const chosenDiff = difficulty === 'all' ? 'medium' : difficulty;
      const resp = await fetch('/api/practice/generate', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          level,
          chapter: initialTopicFilter || `${level} Core Concepts`,
          difficulty: chosenDiff,
          examStyle: chosenStyle,
          language,
          count: 3,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Could not generate fresh questions.');
      const incoming: PracticeQuestion[] = (data.questions || []).map(
        (raw: {
          id?: string;
          question: string;
          options: string[];
          correctIndex: number;
          hint: string;
          explanation: string;
          topic: string;
          difficulty: string;
        }, i: number) => ({
          id: `ai-${Date.now()}-${i}`,
          level,
          topic: raw.topic || initialTopicFilter || level,
          difficulty: (['easy', 'medium', 'hard', 'exam'].includes(raw.difficulty) ? raw.difficulty : chosenDiff) as Difficulty,
          examStyle: chosenStyle as ExamStyle,
          question: raw.question,
          options: raw.options,
          correctIndex: raw.correctIndex,
          hint: raw.hint,
          explanation: raw.explanation,
        })
      );
      setCustomQuestions((prev) => [...incoming, ...prev]);
    } catch (err: unknown) {
      setGenError(err instanceof Error ? err.message : 'Unable to generate questions right now.');
    } finally {
      setGenerating(false);
    }
  };

  const startMockTest = () => {
    const pool = combinedQuestions.length >= 4 ? combinedQuestions.slice(0, 5) : CURATED_QUESTIONS.slice(0, 5);
    setMockQuestions(pool);
    setMockAnswers({});
    setMockSummary(null);
    setMockSecondsLeft(pool.length * 60);
    setMockStartTime(Date.now());
    setMockActive(true);
  };

  const finishMockTest = () => {
    setMockActive(false);
    const total = mockQuestions.length || 1;
    let correctCount = 0;
    const weakTopicsSet = new Set<string>();

    mockQuestions.forEach((q) => {
      const ans = mockAnswers[q.id];
      const ok = ans === q.correctIndex;
      if (ok) correctCount += 1;
      else weakTopicsSet.add(q.topic);
      onRecordAttempt(q.topic, ok);
    });

    const elapsedSec = Math.max(5, Math.round((Date.now() - mockStartTime) / 1000));
    const result: MockTestResult = {
      id: `mock-${Date.now()}`,
      date: Date.now(),
      examStyle: examStyle === 'all' ? 'Boards' : examStyle,
      level,
      totalQuestions: total,
      correctCount,
      accuracyPercent: Math.round((correctCount / total) * 100),
      avgSecondsPerQuestion: Math.round(elapsedSec / total),
      weakTopics: Array.from(weakTopicsSet),
    };
    setMockSummary(result);
    onCompleteMockTest(result);
  };

  const isDailyDone = dailyChallengeDoneDate === getTodayISO();

  const formatClock = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Header & Mode Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            {level} · Boards · JEE · NEET · Olympiad
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {tLoc(UI_COPY.nav.practice, language)}
          </h1>
        </div>

        <div className="flex gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
          {(
            [
              {id: 'practice', label: language === 'hi' ? 'अभ्यास सेट' : 'Guided Practice'},
              {id: 'mock', label: language === 'hi' ? 'समयबद्ध मॉक टेस्ट' : 'Timed Mock Test'},
              {id: 'daily', label: language === 'hi' ? 'दैनिक चुनौती' : 'Daily Challenge'},
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === tab.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* MODE 1: GUIDED PRACTICE */}
      {mode === 'practice' && (
        <div className="space-y-6">
          {/* Filters & Fresh AI Generator */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
                {(['all', 'easy', 'medium', 'hard', 'exam'] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDifficulty(d)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize cursor-pointer ${
                      difficulty === d
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>

              <select
                value={examStyle}
                onChange={(e) => setExamStyle(e.target.value as ExamStyle | 'all')}
                aria-label="Exam style"
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-100"
              >
                <option value="all">{language === 'hi' ? 'सभी परीक्षा शैलियाँ' : 'All Exam Styles'}</option>
                <option value="Friendly">Friendly Concept Check</option>
                <option value="Boards">CBSE / NCERT Boards</option>
                <option value="JEE Main">JEE Main</option>
                <option value="JEE Advanced">JEE Advanced</option>
                <option value="NEET">NEET Basic Maths</option>
                <option value="Olympiad">Olympiad</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleGenerateQuestions}
              disabled={generating}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {generating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
              {language === 'hi'
                ? `${level} के लिए नए AI प्रश्न बनाएं`
                : `Generate Fresh ${level} Questions`}
            </button>
          </div>

          {genError && (
            <div className="rounded-lg border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-3 text-xs text-rose-800 dark:text-rose-200">
              {genError}
            </div>
          )}

          {/* Question Cards */}
          <div className="space-y-5">
            {combinedQuestions.map((q, qIdx) => {
              const chosen = selectedAnswers[q.id];
              const fb = feedbackBanner[q.id];
              const isSolved = chosen === q.correctIndex;
              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      Q{qIdx + 1} · {q.topic} · {q.examStyle} · <span className="capitalize">{q.difficulty}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setRevealedHints((p) => ({...p, [q.id]: !p[q.id]}))}
                      className="inline-flex items-center gap-1 font-medium text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
                    >
                      <Lightbulb className="w-3.5 h-3.5" />
                      {revealedHints[q.id]
                        ? language === 'hi'
                          ? 'संकेत छुपाएं'
                          : 'Hide Hint'
                        : language === 'hi'
                          ? 'संकेत देखें'
                          : 'Need a Hint?'}
                    </button>
                  </div>

                  <p className="text-base sm:text-lg font-medium text-slate-900 dark:text-white leading-relaxed">
                    <MathText text={tLoc(q.question, language)} />
                  </p>

                  {revealedHints[q.id] && (
                    <div className="rounded-lg border border-amber-200 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/30 p-3 text-sm text-slate-800 dark:text-slate-100">
                      <MathText text={tLoc(q.hint, language)} />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, idx) => {
                      const isPicked = chosen === idx;
                      const isCorrectOpt = idx === q.correctIndex;
                      let stateClass =
                        'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 text-slate-800 dark:text-slate-100 hover:border-teal-600';
                      if (isPicked && isCorrectOpt) {
                        stateClass =
                          'border-teal-600 bg-teal-50 dark:bg-teal-950/50 text-teal-950 dark:text-teal-100 font-semibold';
                      } else if (isPicked && !isCorrectOpt) {
                        stateClass =
                          'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100';
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSelectOption(q, idx)}
                          className={`flex items-center justify-between gap-2 rounded-lg border px-4 py-3 text-left text-sm transition-colors cursor-pointer ${stateClass}`}
                        >
                          <span>
                            <span className="font-mono text-xs mr-2 opacity-60">
                              {String.fromCharCode(65 + idx)}.
                            </span>
                            <MathText text={tLoc(opt, language)} />
                          </span>
                          {isPicked && isCorrectOpt && (
                            <CheckCircle2 className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                          )}
                          {isPicked && !isCorrectOpt && (
                            <XCircle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {fb && (
                    <div
                      className={`rounded-lg border p-3.5 text-sm ${
                        fb.ok
                          ? 'border-teal-200 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/30 text-teal-900 dark:text-teal-100'
                          : 'border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 text-amber-950 dark:text-amber-100'
                      }`}
                    >
                      <p className="font-semibold">{fb.msg}</p>
                      {isSolved && (
                        <p className="mt-1.5 text-slate-700 dark:text-slate-200 leading-relaxed">
                          <MathText text={tLoc(q.explanation, language)} />
                        </p>
                      )}
                      <div className="mt-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            onAskTutor(
                              `Please explain this question step-by-step: ${tLoc(q.question, language)}`
                            )
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 dark:text-teal-300 hover:underline cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          {language === 'hi'
                            ? 'AI गुरु से गहराई से समझें'
                            : 'Ask AI Tutor to explain why'}
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* MODE 2: TIMED MOCK TEST */}
      {mode === 'mock' && (
        <div className="space-y-6">
          {!mockActive && !mockSummary && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-teal-700 dark:text-teal-400 text-xs font-semibold">
                <Timer className="w-4 h-4" />
                <span>{language === 'hi' ? 'शांत परीक्षा अभ्यास' : 'Calm Timed Mock Exam'}</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {language === 'hi'
                  ? '5 प्रश्नों का समयबद्ध मॉक टेस्ट (5 मिनट)'
                  : '5-Question Timed Mock Test (5 Minutes)'}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                {language === 'hi'
                  ? 'बिना तनाव समय प्रबंधन का अभ्यास करें। समाप्त होने पर आपको सटीकता, प्रति प्रश्न गति और विस्तृत चरण-दर-चरण हल मिलेंगे।'
                  : 'Practice calm pacing under a gentle timer. When you submit, GanitMitra calculates your accuracy, speed per question, weak topics for revision, and complete solutions.'}
              </p>
              <button
                type="button"
                onClick={startMockTest}
                className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 transition-colors cursor-pointer"
              >
                <Clock className="w-4 h-4" />
                {language === 'hi' ? 'मॉक टेस्ट शुरू करें' : 'Start Timed Mock Test'}
              </button>
            </div>
          )}

          {mockActive && (
            <div className="space-y-5">
              <div className="sticky top-16 z-20 flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur px-4 py-3 shadow-xs">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                  {Object.keys(mockAnswers).length} / {mockQuestions.length}{' '}
                  {language === 'hi' ? 'उत्तरित' : 'answered'}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-teal-800 dark:text-teal-300 tabular-nums">
                  <Clock className="w-4 h-4" />
                  {formatClock(mockSecondsLeft)}
                </span>
                <button
                  type="button"
                  onClick={finishMockTest}
                  className="rounded-lg bg-teal-700 px-4 py-1.5 text-xs font-semibold text-white hover:bg-teal-800 cursor-pointer"
                >
                  {language === 'hi' ? 'टेस्ट जमा करें' : 'Submit Test'}
                </button>
              </div>

              {mockQuestions.map((q, idx) => (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
                >
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Q{idx + 1} · {q.topic} · {q.examStyle}
                  </p>
                  <p className="text-base font-medium text-slate-900 dark:text-white">
                    <MathText text={tLoc(q.question, language)} />
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const picked = mockAnswers[q.id] === optIdx;
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => setMockAnswers((p) => ({...p, [q.id]: optIdx}))}
                          className={`rounded-lg border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                            picked
                              ? 'border-teal-700 bg-teal-50 dark:bg-teal-950/50 text-teal-950 dark:text-teal-100 font-semibold'
                              : 'border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-slate-400'
                          }`}
                        >
                          <span className="font-mono text-xs mr-2 opacity-60">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <MathText text={tLoc(opt, language)} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {mockSummary && (
            <div className="space-y-6">
              <div className="rounded-xl border border-teal-200 dark:border-teal-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {language === 'hi' ? 'मॉक टेस्ट विश्लेषण' : 'Mock Test Analysis'}
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Score</p>
                    <p className="mt-1 text-2xl font-bold font-mono text-slate-900 dark:text-white tabular-nums">
                      {mockSummary.correctCount}/{mockSummary.totalQuestions}
                    </p>
                  </div>
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Accuracy</p>
                    <p className="mt-1 text-2xl font-bold font-mono text-teal-700 dark:text-teal-400 tabular-nums">
                      {mockSummary.accuracyPercent}%
                    </p>
                  </div>
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Avg Speed</p>
                    <p className="mt-1 text-2xl font-bold font-mono text-slate-900 dark:text-white tabular-nums">
                      {mockSummary.avgSecondsPerQuestion}s/q
                    </p>
                  </div>
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400">To Revise</p>
                    <p className="mt-1 text-sm font-semibold text-amber-800 dark:text-amber-300">
                      {mockSummary.weakTopics.length > 0 ? mockSummary.weakTopics.join(', ') : 'All Strong!'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={startMockTest}
                  className="rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 cursor-pointer"
                >
                  {language === 'hi' ? 'एक और मॉक टेस्ट दें' : 'Take Another Mock Test'}
                </button>
              </div>

              {/* Detailed Solutions */}
              <div className="space-y-3">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  {language === 'hi' ? 'विस्तृत हल' : 'Detailed Solutions'}
                </h3>
                {mockQuestions.map((q, idx) => {
                  const picked = mockAnswers[q.id];
                  const ok = picked === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                          Q{idx + 1} · {q.topic}
                        </span>
                        <span className={ok ? 'text-teal-700 dark:text-teal-400 font-semibold' : 'text-amber-700 dark:text-amber-400 font-semibold'}>
                          {ok ? 'Correct' : 'Needs Review'}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        <MathText text={tLoc(q.question, language)} />
                      </p>
                      <p className="text-xs text-teal-800 dark:text-teal-300 font-semibold">
                        Correct Answer: <MathText text={tLoc(q.options[q.correctIndex], language)} />
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        <MathText text={tLoc(q.explanation, language)} />
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 3: DAILY CHALLENGE */}
      {mode === 'daily' && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-400">
              <Flame className="w-4 h-4" />
              <span>
                {language === 'hi' ? 'आज की मज़ेदार चुनौती (+25 ★)' : 'Today’s Fear-Free Brain Teaser (+25 ★)'}
              </span>
            </div>
            {isDailyDone && (
              <span className="text-xs font-semibold text-teal-700 dark:text-teal-400 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                {language === 'hi' ? 'आज का लक्ष्य पूरा!' : 'Completed Today'}
              </span>
            )}
          </div>

          <p className="text-lg font-medium text-slate-900 dark:text-white leading-relaxed">
            <MathText text={tLoc(DAILY_CHALLENGE.question, language)} />
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {DAILY_CHALLENGE.options.map((opt, idx) => {
              const picked = selectedAnswers[DAILY_CHALLENGE.id] === idx;
              const correct = idx === DAILY_CHALLENGE.correctIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(DAILY_CHALLENGE, idx, true)}
                  className={`rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                    picked && correct
                      ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/50 text-teal-950 dark:text-teal-100'
                      : picked && !correct
                        ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100'
                        : 'border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-teal-600'
                  }`}
                >
                  <MathText text={tLoc(opt, language)} />
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() =>
                setRevealedHints((p) => ({...p, [DAILY_CHALLENGE.id]: !p[DAILY_CHALLENGE.id]}))
              }
              className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
            >
              {language === 'hi' ? 'संकेत देखें' : 'Show Gentle Hint'}
            </button>
          </div>

          {revealedHints[DAILY_CHALLENGE.id] && (
            <div className="rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-3.5 text-sm text-slate-800 dark:text-slate-100">
              <MathText text={tLoc(DAILY_CHALLENGE.hint, language)} />
            </div>
          )}

          {feedbackBanner[DAILY_CHALLENGE.id] && (
            <div className="rounded-lg border border-teal-200 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/30 p-4 text-sm text-slate-800 dark:text-slate-100">
              <p className="font-semibold">{feedbackBanner[DAILY_CHALLENGE.id].msg}</p>
              {selectedAnswers[DAILY_CHALLENGE.id] === DAILY_CHALLENGE.correctIndex && (
                <p className="mt-1.5 leading-relaxed">
                  <MathText text={tLoc(DAILY_CHALLENGE.explanation, language)} />
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
};

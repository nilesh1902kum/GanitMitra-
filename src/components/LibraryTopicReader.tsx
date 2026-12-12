import React, {useState} from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  GitBranch,
  Lightbulb,
  Loader2,
  MessageSquare,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import {Language, TutorResponse} from '../types';
import {LibraryTopic} from '../data/library/types';
import {getLibraryClassMeta, getLibraryTopicById} from '../data/library';
import {tLoc, UI_COPY} from '../data/i18n';
import {MathText} from './MathText';
import {speakText, stopSpeaking} from '../utils/speech';

interface LibraryTopicReaderProps {
  topic: LibraryTopic;
  language: Language;
  fearLevel: number;
  isBookmarked: boolean;
  isCompleted: boolean;
  onToggleBookmark: (topicId: string) => void;
  onToggleComplete: (topicId: string) => void;
  onSelectTopic: (topicId: string) => void;
  onBackToChapters: () => void;
  onAskTutor: (prompt: string) => void;
  onRecordTopicAttempt: (topicName: string, isCorrect: boolean) => void;
}

export const LibraryTopicReader: React.FC<LibraryTopicReaderProps> = ({
  topic,
  language,
  fearLevel,
  isBookmarked,
  isCompleted,
  onToggleBookmark,
  onToggleComplete,
  onSelectTopic,
  onBackToChapters,
  onAskTutor,
  onRecordTopicAttempt,
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [shownHints, setShownHints] = useState<Record<string, boolean>>({});
  const [shownSolutions, setShownSolutions] = useState<Record<string, boolean>>({});
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Inline "Explain Like I'm 7" AI drawer state
  const [eli7Loading, setEli7Loading] = useState(false);
  const [eli7Data, setEli7Data] = useState<TutorResponse | null>(null);
  const [eli7Error, setEli7Error] = useState<string | null>(null);

  const classMeta = getLibraryClassMeta(topic.classId);
  const prereqTopics = topic.prerequisiteTopicIds
    .map((id) => getLibraryTopicById(id))
    .filter((t): t is LibraryTopic => Boolean(t));

  const handleReadAloud = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const text = [
      tLoc(topic.title, language),
      tLoc(topic.definition, language),
      tLoc(topic.whyWeLearn, language),
      ...topic.explanationFromScratch.map((p) => tLoc(p, language)),
    ].join('. ');
    setIsSpeaking(true);
    speakText(text, language, () => setIsSpeaking(false));
  };

  const handleExplainLike7 = async () => {
    setEli7Loading(true);
    setEli7Error(null);
    try {
      const resp = await fetch('/api/tutor', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          question: `Explain the topic "${tLoc(topic.title, language)}" (${tLoc(classMeta.shortLabel, language)}) using a playful story a 7-year-old child can immediately picture. Definition: ${tLoc(topic.definition, language)}`,
          language,
          level: tLoc(classMeta.shortLabel, 'en'),
          fearLevel: Math.max(fearLevel, 4),
          mode: 'eli7',
        }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Could not load simple explanation right now.');
      setEli7Data(data as TutorResponse);
    } catch (err: unknown) {
      setEli7Error(err instanceof Error ? err.message : 'Unable to reach AI Tutor right now.');
    } finally {
      setEli7Loading(false);
    }
  };

  const handleAnswerPractice = (qId: string, chosenIdx: number, correctIdx: number) => {
    setSelectedAnswers((prev) => ({...prev, [qId]: chosenIdx}));
    onRecordTopicAttempt(tLoc(topic.title, 'en'), chosenIdx === correctIdx);
    if (chosenIdx === correctIdx) {
      setShownSolutions((prev) => ({...prev, [qId]: true}));
    }
  };

  const levelBadgeText = (lvl: 'easy' | 'medium' | 'hard') => {
    if (language === 'hi') {
      return lvl === 'easy' ? 'आसान' : lvl === 'medium' ? 'मध्यम' : 'कठिन';
    }
    return lvl === 'easy' ? 'Easy' : lvl === 'medium' ? 'Medium' : 'Hard';
  };

  return (
    <article className="space-y-8">
      {/* Topic Top Header & Action Bar */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToChapters}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 dark:text-teal-300 hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {language === 'hi' ? 'अध्यायों पर लौटें' : 'Back to Chapters'}
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleReadAloud}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              {isSpeaking ? <VolumeX className="w-3.5 h-3.5 text-teal-700" /> : <Volume2 className="w-3.5 h-3.5" />}
              {isSpeaking ? tLoc(UI_COPY.tutor.stopAudio, language) : tLoc(UI_COPY.tutor.listenAloud, language)}
            </button>

            <button
              type="button"
              onClick={() => onToggleBookmark(topic.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                isBookmarked
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {isBookmarked ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
              {isBookmarked
                ? language === 'hi'
                  ? 'बुकमार्क किया'
                  : 'Bookmarked'
                : language === 'hi'
                  ? 'बुकमार्क'
                  : 'Bookmark'}
            </button>

            <button
              type="button"
              onClick={() => onToggleComplete(topic.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                isCompleted
                  ? 'border-teal-700 bg-teal-50 dark:bg-teal-950/60 text-teal-900 dark:text-teal-200'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-600'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isCompleted
                ? language === 'hi'
                  ? 'पूर्ण हुआ'
                  : 'Marked Done'
                : language === 'hi'
                  ? 'पूर्ण चिह्नित करें'
                  : 'Mark as Done'}
            </button>
          </div>
        </div>

        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {tLoc(classMeta.shortLabel, language)} ·{' '}
            {language === 'hi' ? `विषय 0${topic.number}` : `Topic 0${topic.number}`}
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {tLoc(topic.title, language)}
          </h2>
        </div>

        {/* Prerequisite Jump Links */}
        {prereqTopics.length > 0 && (
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 p-3.5 flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200">
              <GitBranch className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
              {language === 'hi' ? 'पहले यह जानें (Prerequisites):' : 'Helpful Prerequisites:'}
            </span>
            {prereqTopics.map((pre) => (
              <button
                key={pre.id}
                type="button"
                onClick={() => onSelectTopic(pre.id)}
                className="inline-flex items-center gap-1 rounded-md border border-teal-700/30 bg-white dark:bg-slate-900 px-2.5 py-1 font-semibold text-teal-800 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/40 cursor-pointer"
              >
                {tLoc(pre.title, language)}
                <ArrowRight className="w-3 h-3" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* SECTION 1: WHAT IS IT? (DEFINITION) */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-3">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          01. {language === 'hi' ? 'यह क्या है? (परिभाषा)' : 'What is it? (Definition)'}
        </h3>
        <p className="text-base text-slate-800 dark:text-slate-100 leading-relaxed">
          <MathText text={tLoc(topic.definition, language)} />
        </p>
        {/* Bilingual companion line so learner always sees Hindi & English side by side */}
        <p className="pt-2 border-t border-slate-100 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          <MathText text={language === 'hi' ? topic.definition.en : topic.definition.hi} />
        </p>
      </section>

      {/* SECTION 2: WHY DO WE LEARN IT? */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-3">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          02. {language === 'hi' ? 'हम इसे क्यों सीखते हैं? (असली ज़िंदगी में उपयोग)' : 'Why Do We Learn It?'}
        </h3>
        <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
          <MathText text={tLoc(topic.whyWeLearn, language)} />
        </p>
      </section>

      {/* SECTION 3: EXPLANATION FROM SCRATCH */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          03. {language === 'hi' ? 'बिल्कुल शुरुआत से समझें (कदम-दर-कदम)' : 'Explanation From Scratch'}
        </h3>
        <ol className="space-y-4">
          {topic.explanationFromScratch.map((para, idx) => (
            <li key={idx} className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-teal-50 dark:bg-teal-950 text-xs font-bold font-mono text-teal-800 dark:text-teal-300 tabular-nums">
                {idx + 1}
              </span>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                <MathText text={tLoc(para, language)} />
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* SECTION 4: KEY TERMS (GLOSSARY) */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          04. {language === 'hi' ? 'प्रमुख शब्दावली (Glossary)' : 'Key Terms (Glossary)'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {topic.keyTerms.map((term) => (
            <div
              key={term.id}
              className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-4 space-y-1.5"
            >
              <p className="text-sm font-bold text-teal-800 dark:text-teal-300">
                <MathText text={tLoc(term.term, language)} />
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'hi' ? term.term.en : term.term.hi}
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                <MathText text={tLoc(term.definition, language)} />
              </p>
              {term.example && (
                <p className="pt-1 text-xs font-mono text-slate-600 dark:text-slate-300">
                  e.g. <MathText text={term.example} />
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: FORMULAS & RULES */}
      <section className="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/55 dark:bg-teal-950/30 p-5 sm:p-7 space-y-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          05. {language === 'hi' ? 'सूत्र और मुख्य नियम (Formulas & Rules)' : 'Formulas & Rules'}
        </h3>
        <div className="space-y-4">
          {topic.formulas.map((f) => (
            <div
              key={f.id}
              className="rounded-xl border border-teal-200/90 dark:border-teal-800 bg-white dark:bg-slate-900 p-5 space-y-3"
            >
              <p className="text-sm font-bold text-teal-800 dark:text-teal-300">
                {tLoc(f.title, language)}
              </p>
              <div className="rounded-lg bg-slate-50 dark:bg-slate-950 px-4 py-3 text-base sm:text-lg text-slate-900 dark:text-white overflow-x-auto">
                <MathText text={f.latex} displayBlock />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 text-xs sm:text-sm">
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {language === 'hi' ? 'सरल अर्थ' : 'Plain Meaning'}
                  </p>
                  <p className="mt-1 text-slate-600 dark:text-slate-300 leading-relaxed">
                    <MathText text={tLoc(f.meaning, language)} />
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-amber-800 dark:text-amber-300">
                    {language === 'hi' ? 'याद रखने की ट्रिक' : 'How to Remember'}
                  </p>
                  <p className="mt-1 text-slate-600 dark:text-slate-300 leading-relaxed">
                    <MathText text={tLoc(f.rememberTrick, language)} />
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-teal-800 dark:text-teal-300">
                    {language === 'hi' ? 'कब उपयोग करें' : 'When to Use'}
                  </p>
                  <p className="mt-1 text-slate-600 dark:text-slate-300 leading-relaxed">
                    <MathText text={tLoc(f.whenToUse, language)} />
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: SOLVED EXAMPLES (EASY -> MEDIUM -> HARD WITH WHY) */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-5">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          06. {language === 'hi' ? 'हल किए गए उदाहरण (आसान से कठिन)' : 'Solved Examples (Easy to Hard)'}
        </h3>
        <div className="space-y-5">
          {topic.solvedExamples.map((ex, exIdx) => (
            <div
              key={exIdx}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/35 p-5 space-y-3"
            >
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {language === 'hi' ? `उदाहरण ${exIdx + 1}` : `Example ${exIdx + 1}`} · {levelBadgeText(ex.level)}
              </p>
              <p className="text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                <MathText text={tLoc(ex.problem, language)} />
              </p>
              <ol className="space-y-2.5 pt-1">
                {ex.steps.map((st, sIdx) => (
                  <li
                    key={sIdx}
                    className="rounded-lg border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5"
                  >
                    <p className="font-mono text-sm sm:text-base text-teal-900 dark:text-teal-200">
                      <MathText text={`$${st.math}$`} />
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      <strong className="text-slate-800 dark:text-slate-100">
                        {language === 'hi' ? 'क्यों? ' : language === 'hinglish' ? 'Kyun? ' : 'Why? '}
                      </strong>
                      <MathText text={tLoc(st.why, language)} />
                    </p>
                  </li>
                ))}
              </ol>
              <p className="pt-2 text-sm font-bold text-teal-800 dark:text-teal-300">
                {language === 'hi' ? 'अंतिम उत्तर: ' : 'Final Answer: '}
                <MathText text={ex.answer} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 7: COMMON MISTAKES */}
      <section className="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/55 dark:bg-amber-950/25 p-5 sm:p-7 space-y-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-400" />
          07. {language === 'hi' ? 'आम गलतियाँ जिनसे बचें' : 'Common Mistakes to Watch Out For'}
        </h3>
        <div className="space-y-4">
          {topic.commonMistakes.map((m, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-amber-200/80 dark:border-amber-800/60 bg-white dark:bg-slate-900 p-4 space-y-2.5 text-sm"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <p className="text-xs font-semibold text-rose-700 dark:text-rose-400">
                    {language === 'hi' ? 'आम भूल' : 'Common Mistake'}
                  </p>
                  <p className="mt-1 text-slate-800 dark:text-slate-200">
                    <MathText text={tLoc(m.wrong, language)} />
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                    {language === 'hi' ? 'सही तरीका' : 'Right Way'}
                  </p>
                  <p className="mt-1 text-slate-800 dark:text-slate-200">
                    <MathText text={tLoc(m.right, language)} />
                  </p>
                </div>
              </div>
              <p className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <strong className="text-slate-800 dark:text-slate-100">
                  {language === 'hi' ? 'कारण: ' : 'Why: '}
                </strong>
                <MathText text={tLoc(m.reason, language)} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 8: PRACTICE QUESTIONS (EASY / MEDIUM / HARD WITH HINTS & SOLUTIONS) */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-5">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          08. {language === 'hi' ? 'अभ्यास प्रश्न (आसान / मध्यम / कठिन)' : 'Practice Questions (Easy / Medium / Hard)'}
        </h3>
        <div className="space-y-5">
          {topic.practiceQuestions.map((q, qIdx) => {
            const chosen = selectedAnswers[q.id];
            const isCorrect = chosen === q.correctIndex;
            const hasAnswered = chosen !== undefined;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    Q{qIdx + 1} · {levelBadgeText(q.difficulty)}
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setShownHints((p) => ({...p, [q.id]: !p[q.id]}))}
                      className="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
                    >
                      <Lightbulb className="w-3.5 h-3.5" />
                      {shownHints[q.id]
                        ? language === 'hi'
                          ? 'संकेत छुपाएं'
                          : 'Hide Hint'
                        : language === 'hi'
                          ? 'संकेत देखें'
                          : 'Hint'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShownSolutions((p) => ({...p, [q.id]: !p[q.id]}))}
                      className="font-semibold text-teal-800 dark:text-teal-300 hover:underline cursor-pointer"
                    >
                      {shownSolutions[q.id]
                        ? language === 'hi'
                          ? 'हल छुपाएं'
                          : 'Hide Solution'
                        : language === 'hi'
                          ? 'पूरा हल देखें'
                          : 'Full Solution'}
                    </button>
                  </div>
                </div>

                <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white leading-relaxed">
                  <MathText text={tLoc(q.question, language)} />
                </p>

                {shownHints[q.id] && (
                  <p className="rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-100">
                    <MathText text={tLoc(q.hint, language)} />
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, idx) => {
                    const picked = chosen === idx;
                    const rightOpt = idx === q.correctIndex;
                    let cls =
                      'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 text-slate-800 dark:text-slate-100 hover:border-teal-600';
                    if (picked && rightOpt) {
                      cls = 'border-teal-600 bg-teal-50 dark:bg-teal-950/50 text-teal-950 dark:text-teal-100 font-semibold';
                    } else if (picked && !rightOpt) {
                      cls = 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleAnswerPractice(q.id, idx, q.correctIndex)}
                        className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer ${cls}`}
                      >
                        <span>
                          <span className="font-mono text-xs mr-2 opacity-60">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          <MathText text={tLoc(opt, language)} />
                        </span>
                        {picked && rightOpt && <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />}
                        {picked && !rightOpt && <XCircle className="w-4 h-4 text-amber-700 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {hasAnswered && !isCorrect && (
                  <p className="text-xs sm:text-sm font-medium text-amber-800 dark:text-amber-300">
                    {tLoc(UI_COPY.encouragements.wrongAttempt[0], language)}
                  </p>
                )}

                {hasAnswered && isCorrect && (
                  <p className="text-xs sm:text-sm font-semibold text-teal-800 dark:text-teal-300">
                    {tLoc(UI_COPY.encouragements.rightAttempt[0], language)}
                  </p>
                )}

                {shownSolutions[q.id] && (
                  <div className="rounded-lg border border-teal-200 dark:border-teal-800 bg-teal-50/60 dark:bg-teal-950/30 p-3.5 text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                    <strong className="text-teal-900 dark:text-teal-200">
                      {language === 'hi' ? 'पूरा हल: ' : 'Full Solution: '}
                    </strong>
                    <MathText text={tLoc(q.solution, language)} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 9: QUICK REVISION CARD (5-LINE SUMMARY) */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-3">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          09. {language === 'hi' ? 'त्वरित पुनरावृत्ति कार्ड (5-पंक्ति सारांश)' : 'Quick Revision Card (5-Line Summary)'}
        </h3>
        <ul className="space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-200">
          {topic.revisionLines.map((line, idx) => (
            <li key={idx} className="leading-relaxed">
              <MathText text={tLoc(line, language)} />
            </li>
          ))}
        </ul>
      </section>

      {/* SECTION 10: EXPLAIN LIKE I'M 7 + ASK AI TUTOR */}
      <section className="rounded-xl border border-teal-200 dark:border-teal-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          10. {language === 'hi' ? 'अभी भी कोई शंका है? AI गुरु साथ है' : 'Still Have a Doubt? Learn Even More Gently'}
        </h3>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={eli7Loading}
            onClick={handleExplainLike7}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-50 transition-colors cursor-pointer"
          >
            {eli7Loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {tLoc(UI_COPY.tutor.eli7, language)}
          </button>

          <button
            type="button"
            onClick={() =>
              onAskTutor(
                language === 'hi'
                  ? `मुझे "${tLoc(topic.title, language)}" के बारे में एक सवाल पूछना है। कृपया इसे आसान उदाहरण से समझाएं।`
                  : `I am reading "${tLoc(topic.title, language)}" (${tLoc(classMeta.shortLabel, language)}) in the Maths Library. Can you walk me through it gently with a fresh example?`
              )
            }
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100 hover:border-teal-600 transition-colors cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            {language === 'hi' ? 'इस विषय पर AI गुरु से पूछें' : 'Ask AI Tutor about this topic'}
          </button>
        </div>

        {eli7Error && (
          <p className="text-sm text-rose-700 dark:text-rose-300">{eli7Error}</p>
        )}

        {eli7Data && (
          <div className="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/60 dark:bg-teal-950/35 p-5 space-y-3">
            <p className="text-xs font-semibold text-teal-800 dark:text-teal-300">
              {tLoc(UI_COPY.tutor.eli7, language)}
            </p>
            <p className="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed">
              <MathText text={eli7Data.warmOpening} />
            </p>
            {eli7Data.steps?.length > 0 && (
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                {eli7Data.steps.map((s, i) => (
                  <li key={i}>
                    <strong>{i + 1}. {s.title}: </strong>
                    <MathText text={s.why} />
                  </li>
                ))}
              </ul>
            )}
            <p className="text-sm text-slate-700 dark:text-slate-200">
              <strong>{language === 'hi' ? 'कहानी उदाहरण: ' : 'Story Example: '}</strong>
              <MathText text={eli7Data.realLifeExample} />
            </p>
            <p className="text-xs font-semibold text-teal-800 dark:text-teal-300">
              <MathText text={eli7Data.memoryTrick} />
            </p>
          </div>
        )}
      </section>
    </article>
  );
};

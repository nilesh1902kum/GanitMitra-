import React, {useMemo, useState} from 'react';
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Compass,
  GitBranch,
  Lightbulb,
  MessageSquare,
  RefreshCw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {Chapter, Language, MathLevel, TopicStat, VisualToolId} from '../types';
import {CHAPTERS, getChapterById, getChaptersForLevel} from '../data/curriculum';
import {tLoc, UI_COPY} from '../data/i18n';
import {ALL_LEVELS} from '../utils/storage';
import {MathText} from './MathText';
import {speakText, stopSpeaking} from '../utils/speech';

interface LearningPathViewProps {
  language: Language;
  level: MathLevel;
  completedChapterIds: string[];
  savedOfflineChapterIds: string[];
  topicStats: Record<string, TopicStat>;
  onSelectLevel: (level: MathLevel) => void;
  onToggleCompleteChapter: (chapterId: string) => void;
  onToggleSaveOffline: (chapterId: string) => void;
  onOpenVisualTool: (tool: VisualToolId) => void;
  onAskTutorAbout: (prompt: string) => void;
  onPracticeChapter: (chapter: Chapter) => void;
}

export const LearningPathView: React.FC<LearningPathViewProps> = ({
  language,
  level,
  completedChapterIds,
  savedOfflineChapterIds,
  topicStats,
  onSelectLevel,
  onToggleCompleteChapter,
  onToggleSaveOffline,
  onOpenVisualTool,
  onAskTutorAbout,
  onPracticeChapter,
}) => {
  const chaptersForLevel = useMemo(() => getChaptersForLevel(level), [level]);
  const [selectedChapterId, setSelectedChapterId] = useState<string>(chaptersForLevel[0]?.id || CHAPTERS[0].id);
  const [activeStage, setActiveStage] = useState<number>(0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const activeChapter = useMemo(() => {
    const found = getChapterById(selectedChapterId);
    if (found && found.level === level) return found;
    return chaptersForLevel[0] || CHAPTERS[0];
  }, [selectedChapterId, level, chaptersForLevel]);

  const missingPrereqs = useMemo(() => {
    return activeChapter.prerequisites
      .filter((id) => !completedChapterIds.includes(id))
      .map((id) => getChapterById(id))
      .filter((c): c is Chapter => Boolean(c));
  }, [activeChapter, completedChapterIds]);

  const weakTopics = useMemo(() => {
    return Object.values(topicStats).filter((s) => s.needsRevision);
  }, [topicStats]);

  const isCompleted = completedChapterIds.includes(activeChapter.id);
  const isOfflineSaved = savedOfflineChapterIds.includes(activeChapter.id);

  const stages = [
    {
      id: 0,
      label: language === 'hi' ? '1. अवधारणा' : language === 'hinglish' ? '1. Concept' : '1. Concept',
    },
    {
      id: 1,
      label:
        language === 'hi'
          ? '2. सूत्र व ट्रिक'
          : language === 'hinglish'
            ? '2. Formulas & Trick'
            : '2. Formulas & Trick',
    },
    {
      id: 2,
      label: language === 'hi' ? '3. हल उदाहरण' : language === 'hinglish' ? '3. Examples' : '3. Examples',
    },
    {
      id: 3,
      label:
        language === 'hi'
          ? '4. ऑफ़लाइन नोट्स'
          : language === 'hinglish'
            ? '4. Offline Notes'
            : '4. Offline Notes',
    },
  ];

  const handleJumpToChapter = (chapter: Chapter) => {
    onSelectLevel(chapter.level);
    setSelectedChapterId(chapter.id);
    setActiveStage(0);
    stopSpeaking();
    setIsSpeaking(false);
  };

  const handleReadChapter = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const text = `${tLoc(activeChapter.title, language)}. ${tLoc(activeChapter.summary, language)}. ${tLoc(activeChapter.memoryTrick, language)}. ${tLoc(activeChapter.realLifeUse, language)}`;
    setIsSpeaking(true);
    speakText(text, language, () => setIsSpeaking(false));
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      {/* Header & Level Selector */}
      <div className="space-y-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            {language === 'hi'
              ? 'NCERT / CBSE पाठ्यक्रम · पूर्व-आवश्यकता मानचित्र'
              : language === 'hinglish'
                ? 'NCERT / CBSE Syllabus · Prerequisite Learning Path'
                : 'NCERT / CBSE Aligned · Guided Learning Path'}
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {tLoc(UI_COPY.nav.learn, language)}
          </h1>
        </div>

        {/* Scrollable Level Selector */}
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select class or exam level">
          {ALL_LEVELS.map((lvl) => {
            const active = lvl === level;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  onSelectLevel(lvl);
                  const first = getChaptersForLevel(lvl)[0];
                  if (first) setSelectedChapterId(first.id);
                  setActiveStage(0);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-teal-700 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-teal-600'
                }`}
              >
                {lvl}
              </button>
            );
          })}
        </div>
      </div>

      {/* Auto-scheduled Weak Topic Revision Strip */}
      {weakTopics.length > 0 && (
        <div className="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5" />
              {language === 'hi'
                ? 'स्वचालित पुनरावृत्ति अनुसूची (कमज़ोर विषय)'
                : language === 'hinglish'
                  ? 'Smart Revision Queue (Weak Topics)'
                  : 'Scheduled Gentle Revision'}
            </p>
            <p className="text-sm text-slate-700 dark:text-slate-200">
              {weakTopics.map((w) => `${w.topic} (${Math.round((w.correct / Math.max(w.attempts, 1)) * 100)}%)`).join(' · ')}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onAskTutorAbout(
                language === 'hi'
                  ? `मुझे ${weakTopics[0].topic} बिल्कुल शुरुआत से सरल उदाहरणों के साथ दोहराना है।`
                  : `Please help me revise ${weakTopics[0].topic} calmly from the basics with a real-life example.`
              )
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {language === 'hi' ? 'AI गुरु के साथ दोहराएं' : 'Revise with AI Tutor'}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Split: Chapter List + Guided Chapter Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Chapters for Selected Level */}
        <aside className="lg:col-span-4 space-y-3">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            {level} — {language === 'hi' ? 'अध्याय सूची' : 'Chapters'}
          </h2>
          <div className="space-y-2.5">
            {chaptersForLevel.map((ch) => {
              const selected = ch.id === activeChapter.id;
              const done = completedChapterIds.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    setSelectedChapterId(ch.id);
                    setActiveStage(0);
                  }}
                  className={`w-full text-left rounded-xl border p-4 transition-colors cursor-pointer ${
                    selected
                      ? 'border-teal-700 bg-teal-50/70 dark:bg-teal-950/40 dark:border-teal-500'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="tabular-nums">
                      {language === 'hi' ? `अध्याय ${ch.number}` : `Chapter 0${ch.number}`}
                    </span>
                    {done && (
                      <span className="inline-flex items-center gap-1 font-medium text-teal-700 dark:text-teal-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {language === 'hi' ? 'पूर्ण' : 'Done'}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                    {tLoc(ch.title, language)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                    {tLoc(ch.summary, language)}
                  </p>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right: Active Chapter Learning Path */}
        <div className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-6">
          {/* Chapter Title & Utilities */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {activeChapter.level} · {language === 'hi' ? `अध्याय ${activeChapter.number}` : `Chapter ${activeChapter.number}`}
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {tLoc(activeChapter.title, language)}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {tLoc(activeChapter.summary, language)}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleReadChapter}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                {isSpeaking ? <VolumeX className="w-3.5 h-3.5 text-teal-700" /> : <Volume2 className="w-3.5 h-3.5" />}
                {isSpeaking ? tLoc(UI_COPY.tutor.stopAudio, language) : tLoc(UI_COPY.tutor.listenAloud, language)}
              </button>
              <button
                type="button"
                onClick={() => onToggleSaveOffline(activeChapter.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  isOfflineSaved
                    ? 'border-teal-700/40 bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-200'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <BookMarked className="w-3.5 h-3.5" />
                {isOfflineSaved
                  ? tLoc(UI_COPY.accessibility.offlineReady, language)
                  : tLoc(UI_COPY.accessibility.saveOffline, language)}
              </button>
            </div>
          </div>

          {/* Prerequisite Map Check */}
          {missingPrereqs.length > 0 && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-100">
                <GitBranch className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                <span>
                  {language === 'hi'
                    ? 'पहले बुनियाद पक्की करें (Prerequisite Map)'
                    : language === 'hinglish'
                      ? 'Pehle Foundation Strong Karo (Prerequisite Map)'
                      : 'Recommended Foundation First (Prerequisite Map)'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {language === 'hi'
                  ? 'यह अध्याय और भी आसान लगेगा यदि आप पहले इन बुनियादी अध्यायों को एक बार देख लें:'
                  : 'This chapter feels effortless once these foundational chapters are comfortable:'}
              </p>
              <div className="flex flex-wrap gap-2">
                {missingPrereqs.map((pre) => (
                  <button
                    key={pre.id}
                    type="button"
                    onClick={() => handleJumpToChapter(pre)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-teal-700/30 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-teal-800 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/40 transition-colors cursor-pointer"
                  >
                    {pre.level}: {tLoc(pre.title, language)}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Stage Segmented Stepper */}
          <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
            {stages.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setActiveStage(st.id)}
                className={`flex-1 min-w-[110px] px-3 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeStage === st.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          {/* Stage Content */}
          {activeStage === 0 && (
            <div className="space-y-4">
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {language === 'hi' ? 'असली ज़िंदगी में उपयोग' : 'Where You See This in Real Life'}
                </p>
                <p className="mt-1.5 text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed">
                  <MathText text={tLoc(activeChapter.realLifeUse, language)} />
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenVisualTool(activeChapter.visualTool)}
                  className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-teal-800 transition-colors cursor-pointer"
                >
                  <Compass className="w-4 h-4" />
                  {language === 'hi'
                    ? 'इंटरैक्टिव विज़ुअल लैब में देखें'
                    : language === 'hinglish'
                      ? 'Visual Lab mein Dekho'
                      : 'Open Interactive Concept Visual'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onAskTutorAbout(
                      language === 'hi'
                        ? `${tLoc(activeChapter.title, language)} को बिल्कुल आसान शब्दों और रोज़मर्रा के उदाहरण से समझाएं।`
                        : `Explain ${tLoc(activeChapter.title, language)} (${activeChapter.level}) from scratch using an everyday example.`
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  {language === 'hi' ? 'AI गुरु से समझें' : 'Learn with AI Tutor'}
                </button>
              </div>
            </div>
          )}

          {activeStage === 1 && (
            <div className="space-y-4">
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {language === 'hi' ? 'सूत्र शीट (Formula Sheet)' : 'Chapter Formula Sheet'}
                </h3>
                {activeChapter.formulas.map((f, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/50 p-4"
                  >
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {tLoc(f.label, language)}
                    </p>
                    <div className="mt-2 text-base text-slate-900 dark:text-white">
                      <MathText text={f.latex} displayBlock />
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-lg border border-amber-200 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/30 p-4">
                <p className="text-xs font-semibold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4" />
                  {language === 'hi' ? 'याद रखने की ट्रिक (Memory Trick)' : 'Chapter Memory Trick'}
                </p>
                <p className="mt-1.5 text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed">
                  <MathText text={tLoc(activeChapter.memoryTrick, language)} />
                </p>
              </div>
            </div>
          )}

          {activeStage === 2 && (
            <div className="space-y-4">
              {activeChapter.examples.map((ex, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3"
                >
                  <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                    {language === 'hi' ? `उदाहरण ${i + 1}: ` : `Example ${i + 1}: `}
                    <MathText text={tLoc(ex.problem, language)} />
                  </p>
                  <ol className="space-y-2 list-decimal list-inside text-sm text-slate-700 dark:text-slate-200">
                    {ex.steps.map((s, si) => (
                      <li key={si} className="leading-relaxed">
                        <MathText text={tLoc(s, language)} />
                      </li>
                    ))}
                  </ol>
                  <p className="pt-2 border-t border-slate-100 dark:border-slate-800 text-sm font-semibold text-teal-800 dark:text-teal-300">
                    {language === 'hi' ? 'उत्तर: ' : 'Answer: '}
                    <MathText text={ex.answer} />
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeStage === 3 && (
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-5 space-y-3">
              <p className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                {language === 'hi'
                  ? 'कम इंटरनेट / ऑफ़लाइन त्वरित नोट्स'
                  : 'Lightweight Offline Quick Note'}
              </p>
              <p className="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed">
                <MathText text={tLoc(activeChapter.offlineNote, language)} />
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isOfflineSaved
                  ? language === 'hi'
                    ? 'यह अध्याय आपके डिवाइस में ऑफ़लाइन सहेजा गया है।'
                    : 'Saved on your device for offline review even without internet.'
                  : language === 'hi'
                    ? 'ऊपर "ऑफ़लाइन सहेजें" दबाकर इसे डिवाइस पर सुरक्षित करें।'
                    : 'Tap "Save Offline Note" above to pin this summary to your offline library.'}
              </p>
            </div>
          )}

          {/* Footer Actions: Practice + Mark Complete */}
          <div className="pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onPracticeChapter(activeChapter)}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 dark:bg-slate-100 px-4 py-2.5 text-xs font-semibold text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white transition-colors cursor-pointer"
            >
              {language === 'hi' ? 'इस अध्याय का अभ्यास करें' : 'Practice This Chapter'}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onToggleCompleteChapter(activeChapter.id)}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                isCompleted
                  ? 'border-teal-700 bg-teal-50 dark:bg-teal-950/60 text-teal-900 dark:text-teal-200'
                  : 'border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-teal-600'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted
                ? language === 'hi'
                  ? 'अध्याय पूर्ण चिह्नित'
                  : 'Chapter Completed'
                : language === 'hi'
                  ? 'अध्याय पूर्ण चिह्नित करें (+15 ★)'
                  : 'Mark Chapter Complete (+15 ★)'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

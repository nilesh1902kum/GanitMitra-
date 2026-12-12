import React, {useMemo, useState} from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Bookmark,
  CheckCircle2,
  FileSpreadsheet,
  MessageSquare,
  Printer,
  Search,
  X,
} from 'lucide-react';
import {Language} from '../types';
import {LibraryClassId} from '../data/library/types';
import {
  ALL_LIBRARY_FORMULAS,
  ALL_LIBRARY_GLOSSARY,
  ALL_LIBRARY_TOPICS,
  getLibraryChapters,
  getLibraryClassMeta,
  getLibraryTopicById,
  LIBRARY_CLASSES,
  searchLibrary,
} from '../data/library';
import {tLoc} from '../data/i18n';
import {MathText} from './MathText';
import {LibraryTopicReader} from './LibraryTopicReader';

interface MathsLibraryViewProps {
  language: Language;
  fearLevel: number;
  bookmarkedTopicIds: string[];
  completedTopicIds: string[];
  onToggleBookmark: (topicId: string) => void;
  onToggleComplete: (topicId: string) => void;
  onAskTutor: (prompt: string) => void;
  onRecordTopicAttempt: (topicName: string, isCorrect: boolean) => void;
  onOpenLearningPath: () => void;
}

type LibrarySubTab = 'textbook' | 'formulas' | 'glossary' | 'bookmarks';

export const MathsLibraryView: React.FC<MathsLibraryViewProps> = ({
  language,
  fearLevel,
  bookmarkedTopicIds,
  completedTopicIds,
  onToggleBookmark,
  onToggleComplete,
  onAskTutor,
  onRecordTopicAttempt,
  onOpenLearningPath,
}) => {
  const [subTab, setSubTab] = useState<LibrarySubTab>('textbook');
  const [selectedClassId, setSelectedClassId] = useState<LibraryClassId>('foundation');
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [globalQuery, setGlobalQuery] = useState('');

  // Formula sheet & glossary local filters
  const [formulaClassFilter, setFormulaClassFilter] = useState<LibraryClassId | 'all'>('all');
  const [formulaQuery, setFormulaQuery] = useState('');
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossaryClassFilter, setGlossaryClassFilter] = useState<LibraryClassId | 'all'>('all');

  const activeClassMeta = getLibraryClassMeta(selectedClassId);
  const chaptersForClass = useMemo(() => getLibraryChapters(selectedClassId), [selectedClassId]);
  const activeTopic = useMemo(
    () => (activeTopicId ? getLibraryTopicById(activeTopicId) : undefined),
    [activeTopicId]
  );

  const searchResults = useMemo(() => searchLibrary(globalQuery, language), [globalQuery, language]);

  const filteredFormulas = useMemo(() => {
    const q = formulaQuery.trim().toLowerCase();
    return ALL_LIBRARY_FORMULAS.filter((f) => {
      const clsOk = formulaClassFilter === 'all' || f.classId === formulaClassFilter;
      if (!clsOk) return false;
      if (!q) return true;
      return [f.title.en, f.title.hi, f.title.hinglish, f.meaning.en, f.meaning.hi, f.latex]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [formulaClassFilter, formulaQuery]);

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return ALL_LIBRARY_GLOSSARY.filter((g) => {
      const clsOk = glossaryClassFilter === 'all' || g.classId === glossaryClassFilter;
      if (!clsOk) return false;
      if (!q) return true;
      return [g.term.en, g.term.hi, g.term.hinglish, g.definition.en, g.definition.hi]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [glossaryClassFilter, glossaryQuery]);

  const bookmarkedTopics = useMemo(
    () => ALL_LIBRARY_TOPICS.filter((t) => bookmarkedTopicIds.includes(t.id)),
    [bookmarkedTopicIds]
  );

  const openTopic = (topicId: string) => {
    const found = getLibraryTopicById(topicId);
    if (!found) return;
    setSelectedClassId(found.classId);
    setActiveTopicId(found.id);
    setSubTab('textbook');
    setGlobalQuery('');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Header + Sub-Section Tabs (Hidden on print when printing formula sheet) */}
      <div className="print-hide space-y-5 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
              {language === 'hi'
                ? 'डिजिटल गणित पाठ्यपुस्तक · शून्य से JEE / ओलंपियाड तक'
                : language === 'hinglish'
                  ? 'Digital Maths Textbook · Zero se JEE / Olympiad tak'
                  : 'Complete Digital Maths Textbook · Start from Zero to JEE / Olympiad'}
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {language === 'hi' ? 'गणित पुस्तकालय (Maths Library)' : 'Maths Library'}
            </h1>
          </div>

          {/* Segmented Library Sub-Sections */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
              {(
                [
                  {id: 'textbook', label: language === 'hi' ? 'पाठ्यपुस्तक' : 'Textbook', icon: <BookOpen className="w-3.5 h-3.5" />},
                  {id: 'formulas', label: language === 'hi' ? 'सूत्र शीट' : 'Formula Sheet', icon: <FileSpreadsheet className="w-3.5 h-3.5" />},
                  {id: 'glossary', label: language === 'hi' ? 'शब्दकोश' : 'Glossary', icon: <BookMarked className="w-3.5 h-3.5" />},
                  {id: 'bookmarks', label: `${language === 'hi' ? 'बुकमार्क' : 'Saved'} (${bookmarkedTopicIds.length})`, icon: <Bookmark className="w-3.5 h-3.5" />},
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setSubTab(tab.id);
                    if (tab.id !== 'textbook') setActiveTopicId(null);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    subTab === tab.id
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenLearningPath}
              className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-teal-600 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {language === 'hi' ? 'त्वरित अध्याय पथ' : 'Quick Chapter Path'}
            </button>
          </div>
        </div>

        {/* Global Search Bar across Topics, Formulas & Glossary Terms */}
        <div className="relative">
          <div className="flex items-center gap-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 focus-within:ring-2 focus-within:ring-teal-600">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={globalQuery}
              onChange={(e) => setGlobalQuery(e.target.value)}
              placeholder={
                language === 'hi'
                  ? 'कोई भी विषय, सूत्र या शब्द खोजें (जैसे: भिन्न, परिमाप, शून्य, denominator)...'
                  : 'Search any topic, formula, or maths term (e.g. fractions, place value, perimeter, भिन्न)...'
              }
              className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
            />
            {globalQuery && (
              <button
                type="button"
                onClick={() => setGlobalQuery('')}
                className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Search Results Dropdown */}
          {globalQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 mt-2 z-20 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg max-h-96 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
              {searchResults.length === 0 ? (
                <p className="p-4 text-sm text-slate-500">
                  {language === 'hi'
                    ? 'कोई परिणाम नहीं मिला — आप इसे सीधे AI गुरु से पूछ सकते हैं।'
                    : 'No exact match in current chapters yet — try asking the AI Tutor directly!'}
                </p>
              ) : (
                searchResults.map((res) => (
                  <button
                    key={res.id}
                    type="button"
                    onClick={() => openTopic(res.topicId)}
                    className="w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="capitalize font-semibold text-teal-700 dark:text-teal-400">
                        {res.type} · {tLoc(getLibraryClassMeta(res.classId).shortLabel, language)}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                      <MathText text={res.title} />
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                      <MathText text={res.subtitle} />
                    </p>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* SUB-TAB 1: TEXTBOOK BROWSER + TOPIC READER */}
      {subTab === 'textbook' && (
        <div className="space-y-6">
          {/* Class Selector Ribbon (Foundation -> Class 1..12 -> JEE / Advanced) */}
          <div className="print-hide flex flex-wrap gap-1.5" role="group" aria-label="Select Textbook Class">
            {LIBRARY_CLASSES.map((cls) => {
              const active = cls.id === selectedClassId;
              return (
                <button
                  key={cls.id}
                  type="button"
                  onClick={() => {
                    setSelectedClassId(cls.id);
                    setActiveTopicId(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-teal-700 text-white shadow-xs'
                      : cls.hasFullContent
                        ? 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-teal-600'
                        : 'bg-slate-100/80 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:border-slate-400'
                  }`}
                >
                  {tLoc(cls.shortLabel, language)}
                </button>
              );
            })}
          </div>

          {activeTopic ? (
            <LibraryTopicReader
              topic={activeTopic}
              language={language}
              fearLevel={fearLevel}
              isBookmarked={bookmarkedTopicIds.includes(activeTopic.id)}
              isCompleted={completedTopicIds.includes(activeTopic.id)}
              onToggleBookmark={onToggleBookmark}
              onToggleComplete={onToggleComplete}
              onSelectTopic={openTopic}
              onBackToChapters={() => setActiveTopicId(null)}
              onAskTutor={onAskTutor}
              onRecordTopicAttempt={onRecordTopicAttempt}
            />
          ) : (
            <div className="space-y-6">
              {/* Class Banner */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {activeClassMeta.hasFullContent
                      ? language === 'hi'
                        ? 'पूर्ण पाठ्यपुस्तक उपलब्ध · सभी 10 अनुभाग सहित'
                        : 'Full Textbook Ready · Complete 10-Section Topics'
                      : language === 'hi'
                        ? 'पाठ्यक्रम रूपरेखा · अगला बैच तैयार हो रहा है'
                        : 'NCERT / Exam Syllabus Roadmap · Next Content Batch'}
                  </p>
                  <h2 className="mt-1 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    {tLoc(activeClassMeta.title, language)}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {tLoc(activeClassMeta.subtitle, language)}
                  </p>
                </div>
                {activeClassMeta.hasFullContent && (
                  <p className="text-xs font-mono font-semibold text-teal-800 dark:text-teal-300 tabular-nums whitespace-nowrap shrink-0">
                    {
                      chaptersForClass
                        .flatMap((c) => c.topics)
                        .filter((t) => completedTopicIds.includes(t.id)).length
                    }{' '}
                    / {chaptersForClass.flatMap((c) => c.topics).length}{' '}
                    {language === 'hi' ? 'विषय पूर्ण' : 'topics done'}
                  </p>
                )}
              </div>

              {/* Full Chapters & Topics (Foundation, Class 1–3 in Batch 1) */}
              {activeClassMeta.hasFullContent ? (
                <div className="space-y-6">
                  {chaptersForClass.map((ch) => (
                    <div
                      key={ch.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4"
                    >
                      <div>
                        <p className="text-xs font-mono text-teal-700 dark:text-teal-400 tabular-nums">
                          {language === 'hi' ? `अध्याय 0${ch.number}` : `Chapter 0${ch.number}`}
                        </p>
                        <h3 className="mt-0.5 text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                          {tLoc(ch.title, language)}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                          {tLoc(ch.summary, language)}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                        {ch.topics.map((topic) => {
                          const done = completedTopicIds.includes(topic.id);
                          const saved = bookmarkedTopicIds.includes(topic.id);
                          return (
                            <button
                              key={topic.id}
                              type="button"
                              onClick={() => openTopic(topic.id)}
                              className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-4 sm:p-5 hover:border-teal-600 hover:bg-teal-50/35 dark:hover:bg-teal-950/30 transition-colors flex flex-col justify-between gap-3 cursor-pointer"
                            >
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                                  <span className="tabular-nums">
                                    {language === 'hi' ? `विषय ${ch.number}.${topic.number}` : `Topic ${ch.number}.${topic.number}`}
                                  </span>
                                  <span className="flex items-center gap-2">
                                    {saved && <Bookmark className="w-3.5 h-3.5 text-amber-600 fill-current" />}
                                    {done && <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />}
                                  </span>
                                </div>
                                <p className="text-base font-bold text-slate-900 dark:text-white">
                                  {tLoc(topic.title, language)}
                                </p>
                                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                                  <MathText text={tLoc(topic.definition, language)} />
                                </p>
                              </div>

                              <div className="flex items-center justify-between text-xs font-semibold text-teal-800 dark:text-teal-300 pt-2 border-t border-slate-200/70 dark:border-slate-700/70">
                                <span>
                                  {topic.solvedExamples.length} examples · {topic.practiceQuestions.length} practice Qs
                                </span>
                                <span className="inline-flex items-center gap-1">
                                  {language === 'hi' ? 'पढ़ें' : 'Read Topic'}
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Structured NCERT / JEE Syllabus Catalog for Upcoming Batches (Classes 4–12 & JEE) */
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {language === 'hi'
                      ? 'बुनियाद और कक्षा 1–3 की पूरी पाठ्यपुस्तक अभी तैयार है। कक्षा 4–12 व JEE के पूर्ण अध्याय अगले बैच में जोड़े जाएंगे — तब तक आप इनमें से किसी भी अध्याय को सीधे AI गुरु से चरण-दर-चरण पढ़ सकते हैं!'
                      : 'Foundation and Classes 1–3 are fully written in Batch 1. Full textbook chapters for this class will arrive in the next batch — meanwhile, click any chapter below to learn it step-by-step with the AI Tutor right now.'}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {(activeClassMeta.plannedChapters || []).map((chTitle, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-4 flex flex-col justify-between gap-3"
                      >
                        <div>
                          <p className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                            {language === 'hi' ? `अध्याय 0${idx + 1}` : `Chapter 0${idx + 1}`}
                          </p>
                          <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                            {tLoc(chTitle, language)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onAskTutor(
                              language === 'hi'
                                ? `${tLoc(activeClassMeta.shortLabel, language)} का अध्याय "${tLoc(chTitle, language)}" बिल्कुल शुरुआत से, परिभाषा, सूत्र और 2 उदाहरणों के साथ समझाएं।`
                                : `Teach me ${tLoc(activeClassMeta.shortLabel, 'en')} chapter "${tLoc(chTitle, 'en')}" from scratch with definition, key formulas, and an everyday example.`
                            )
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 dark:text-teal-300 hover:underline cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          {language === 'hi' ? 'AI गुरु से अभी सीखें' : 'Learn Now with AI Tutor'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 2: SEARCHABLE, PRINTABLE FORMULA SHEET */}
      {subTab === 'formulas' && (
        <div className="space-y-5">
          <div className="print-hide flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="flex flex-wrap items-center gap-2.5 flex-1">
              <input
                type="text"
                value={formulaQuery}
                onChange={(e) => setFormulaQuery(e.target.value)}
                placeholder={language === 'hi' ? 'सूत्र खोजें...' : 'Filter formulas...'}
                className="flex-1 min-w-[180px] rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
              <select
                value={formulaClassFilter}
                onChange={(e) => setFormulaClassFilter(e.target.value as LibraryClassId | 'all')}
                aria-label="Filter formula sheet by class"
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-100"
              >
                <option value="all">{language === 'hi' ? 'सभी कक्षाएँ' : 'All Ready Classes'}</option>
                {LIBRARY_CLASSES.filter((c) => c.hasFullContent).map((c) => (
                  <option key={c.id} value={c.id}>
                    {tLoc(c.shortLabel, language)}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              {language === 'hi' ? 'सूत्र शीट प्रिंट करें' : 'Print Formula Sheet'}
            </button>
          </div>

          <div className="space-y-4">
            <div className="hidden print:block pb-3 border-b border-slate-300">
              <h2 className="text-xl font-bold">GanitMitra — Maths Formula Sheet</h2>
            </div>
            {filteredFormulas.map((f) => (
              <div
                key={f.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2.5 break-inside-avoid"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    {tLoc(getLibraryClassMeta(f.classId).shortLabel, language)} · {tLoc(f.chapterTitle, language)}
                  </span>
                  <button
                    type="button"
                    onClick={() => openTopic(f.topicId)}
                    className="print-hide font-semibold text-teal-800 dark:text-teal-300 hover:underline cursor-pointer"
                  >
                    {language === 'hi' ? 'अध्याय खोलें →' : 'Open Topic →'}
                  </button>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {tLoc(f.title, language)}
                </h3>
                <div className="rounded-lg bg-slate-50 dark:bg-slate-950 px-4 py-3 text-base text-slate-900 dark:text-white overflow-x-auto">
                  <MathText text={f.latex} displayBlock />
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-200">
                  <MathText text={tLoc(f.meaning, language)} />
                </p>
                <p className="text-xs text-amber-800 dark:text-amber-300">
                  <strong>{language === 'hi' ? 'ट्रिक: ' : 'Trick: '}</strong>
                  <MathText text={tLoc(f.rememberTrick, language)} />
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: BILINGUAL GLOSSARY / DICTIONARY */}
      {subTab === 'glossary' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <input
              type="text"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder={
                language === 'hi'
                  ? 'हिंदी या अंग्रेज़ी में गणित का शब्द खोजें (जैसे: अंश, Numerator, Even)...'
                  : 'Search any maths term in English or Hindi (e.g. Numerator, हर, Perimeter)...'
              }
              className="flex-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
            <select
              value={glossaryClassFilter}
              onChange={(e) => setGlossaryClassFilter(e.target.value as LibraryClassId | 'all')}
              aria-label="Filter glossary by class"
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs font-medium text-slate-800 dark:text-slate-100"
            >
              <option value="all">{language === 'hi' ? 'सभी कक्षाएँ' : 'All Ready Classes'}</option>
              {LIBRARY_CLASSES.filter((c) => c.hasFullContent).map((c) => (
                <option key={c.id} value={c.id}>
                  {tLoc(c.shortLabel, language)}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGlossary.map((g) => (
              <div
                key={g.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{tLoc(getLibraryClassMeta(g.classId).shortLabel, language)}</span>
                    <button
                      type="button"
                      onClick={() => openTopic(g.topicId)}
                      className="font-semibold text-teal-800 dark:text-teal-300 hover:underline cursor-pointer"
                    >
                      {language === 'hi' ? 'विषय पढ़ें →' : 'Read Topic →'}
                    </button>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    <MathText text={g.term.en} /> · <span className="text-teal-800 dark:text-teal-300">{g.term.hi}</span>
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    <MathText text={tLoc(g.definition, language)} />
                  </p>
                </div>
                {g.example && (
                  <p className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-300">
                    <MathText text={g.example} />
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: BOOKMARKS & COMPLETED TRACKER */}
      {subTab === 'bookmarks' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {language === 'hi' ? 'पुस्तकालय अध्ययन प्रगति' : 'Textbook Completion Progress'}
              </h2>
              <span className="font-mono text-sm font-bold text-teal-800 dark:text-teal-300 tabular-nums">
                {completedTopicIds.length} / {ALL_LIBRARY_TOPICS.length}
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-teal-600 transition-all"
                style={{
                  width: `${Math.round((completedTopicIds.length / Math.max(ALL_LIBRARY_TOPICS.length, 1)) * 100)}%`,
                }}
              />
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {language === 'hi' ? 'बुकमार्क किए गए विषय' : 'Bookmarked Topics'}
            </h2>
            {bookmarkedTopics.length === 0 ? (
              <p className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-sm text-slate-500">
                {language === 'hi'
                  ? 'अभी कोई विषय बुकमार्क नहीं है। किसी भी विषय को खोलकर Bookmark दबाएं।'
                  : 'No bookmarked topics yet. Open any topic in the Textbook and tap Bookmark to keep it handy.'}
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bookmarkedTopics.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => openTopic(topic.id)}
                    className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-teal-600 transition-colors cursor-pointer space-y-1.5"
                  >
                    <p className="text-xs text-teal-700 dark:text-teal-400">
                      {tLoc(getLibraryClassMeta(topic.classId).shortLabel, language)}
                    </p>
                    <p className="text-base font-bold text-slate-900 dark:text-white">
                      {tLoc(topic.title, language)}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                      <MathText text={tLoc(topic.definition, language)} />
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

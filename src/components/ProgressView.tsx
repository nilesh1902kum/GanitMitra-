import React, {useState} from 'react';
import {
  Award,
  BookMarked,
  CheckCircle2,
  Flame,
  Moon,
  Star,
  Sun,
  Type as TypeIcon,
  Users,
} from 'lucide-react';
import {UserState} from '../types';
import {CHAPTERS} from '../data/curriculum';
import {tLoc, UI_COPY} from '../data/i18n';
import {computeBadges, getLearnerRank} from '../utils/storage';
import {MathText} from './MathText';
import {PWAInstallButton} from './PWAControls';

interface ProgressViewProps {
  user: UserState;
  onUpdateName: (name: string) => void;
  onToggleDarkMode: () => void;
  onToggleLargeFont: () => void;
  onOpenTutorWithTopic: (topic: string) => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  user,
  onUpdateName,
  onToggleDarkMode,
  onToggleLargeFont,
  onOpenTutorWithTopic,
}) => {
  const [viewMode, setViewMode] = useState<'learner' | 'parent'>('learner');
  const [editingName, setEditingName] = useState(user.learnerName);

  const lang = user.language;
  const badges = computeBadges(user);
  const rank = getLearnerRank(user.stars, lang);
  const topicList = Object.values(user.topicStats);
  const weakTopics = topicList.filter((t) => t.needsRevision);
  const strongTopics = topicList.filter((t) => !t.needsRevision && t.attempts > 0);
  const savedChapters = CHAPTERS.filter((c) => user.savedOfflineChapterIds.includes(c.id));

  const overallAttempts = topicList.reduce((acc, t) => acc + t.attempts, 0);
  const overallCorrect = topicList.reduce((acc, t) => acc + t.correct, 0);
  const overallAccuracy = overallAttempts > 0 ? Math.round((overallCorrect / overallAttempts) * 100) : 0;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      {/* Header + Learner / Parent-Teacher Switch */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            {user.learnerName} · {user.level} · Level {rank.levelNum} ({rank.title})
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {viewMode === 'learner'
              ? tLoc(UI_COPY.nav.progress, languageOrFallback(lang))
              : lang === 'hi'
                ? 'अभिभावक / शिक्षक रिपोर्ट'
                : 'Parent & Teacher Summary'}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setViewMode('learner')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'learner'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {lang === 'hi' ? 'विद्यार्थी दृश्य' : 'Learner View'}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('parent')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'parent'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              {lang === 'hi' ? 'अभिभावक / शिक्षक' : 'Parent / Teacher'}
            </button>
          </div>
        </div>
      </div>

      {/* 4-Column Metric Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'hi' ? 'कुल सितारे' : 'Stars Earned'}
          </p>
          <p className="mt-1.5 text-2xl font-bold font-mono text-amber-600 dark:text-amber-400 tabular-nums flex items-center gap-1.5">
            <Star className="w-5 h-5 fill-current" />
            {user.stars}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Next level at {rank.nextThreshold} ★
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'hi' ? 'लगातार दिन' : 'Learning Streak'}
          </p>
          <p className="mt-1.5 text-2xl font-bold font-mono text-teal-700 dark:text-teal-400 tabular-nums flex items-center gap-1.5">
            <Flame className="w-5 h-5" />
            {user.streakDays} {lang === 'hi' ? 'दिन' : 'days'}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {user.completedChapterIds.length} chapters finished
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'hi' ? 'समग्र सटीकता' : 'Practice Accuracy'}
          </p>
          <p className="mt-1.5 text-2xl font-bold font-mono text-slate-900 dark:text-white tabular-nums">
            {overallAccuracy}%
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {overallCorrect} / {overallAttempts} questions solved
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'hi' ? 'डर मीटर स्तर' : 'Comfort / Fear Meter'}
          </p>
          <p className="mt-1.5 text-2xl font-bold font-mono text-slate-900 dark:text-white tabular-nums">
            {user.fearLevel} / 5
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {tLoc(UI_COPY.fearMeter.levels[user.fearLevel - 1]?.label, lang)}
          </p>
        </div>
      </div>

      {viewMode === 'parent' ? (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {lang === 'hi'
                ? `${user.learnerName} के लिए सहयोगात्मक प्रगति सारांश`
                : `Supportive Progress Brief for ${user.learnerName}`}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              {lang === 'hi'
                ? `विद्यार्थी वर्तमान में ${user.level} स्तर पर सीख रहा है। कुल ${user.tutorQuestionsAsked} प्रश्न AI गुरु से पूछे गए और ${overallAttempts} अभ्यास प्रश्न हल किए गए।`
                : `${user.learnerName} is currently studying at the ${user.level} level with a Fear Meter comfort rating of ${user.fearLevel}/5. They have asked ${user.tutorQuestionsAsked} AI Tutor questions and attempted ${overallAttempts} practice questions with ${overallAccuracy}% accuracy.`}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="rounded-lg border border-teal-200 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/30 p-4">
                <p className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                  {lang === 'hi' ? 'मज़बूत विषय (Strong Topics)' : 'Growing Strengths'}
                </p>
                {strongTopics.length > 0 ? (
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-800 dark:text-slate-200">
                    {strongTopics.map((s) => (
                      <li key={s.topic} className="flex justify-between tabular-nums">
                        <span>{s.topic}</span>
                        <span className="font-mono font-semibold text-teal-700 dark:text-teal-400">
                          {Math.round((s.correct / s.attempts) * 100)}%
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-xs text-slate-500">
                    Complete a few practice questions to highlight strengths here.
                  </p>
                )}
              </div>

              <div className="rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/30 p-4">
                <p className="text-xs font-semibold text-amber-900 dark:text-amber-300">
                  {lang === 'hi' ? 'स्नेहपूर्ण पुनरावृत्ति आवश्यक' : 'Topics Needing Gentle Support'}
                </p>
                {weakTopics.length > 0 ? (
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-800 dark:text-slate-200">
                    {weakTopics.map((w) => (
                      <li key={w.topic} className="flex justify-between tabular-nums">
                        <span>{w.topic}</span>
                        <span className="font-mono font-semibold text-amber-700 dark:text-amber-400">
                          {Math.round((w.correct / w.attempts) * 100)}%
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-xs text-slate-500">
                    No weak topics flagged right now — keep up the calm daily habit!
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-4 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              <strong className="text-slate-900 dark:text-white">
                {lang === 'hi' ? 'घर / कक्षा के लिए सुझाव: ' : 'Coaching Tip for Parents & Teachers: '}
              </strong>
              {user.fearLevel >= 4
                ? lang === 'hi'
                  ? 'बच्चे को अभी गणित से घबराहट महसूस हो रही है। गति या अंकों की जगह छोटे प्रयासों की प्रशंसा करें और 10 मिनट के Visual Lab खेल से शुरुआत करें।'
                  : 'The learner currently feels anxious about maths. Praise effort rather than speed, celebrate asking questions, and spend 10 calm minutes exploring the Fraction Pizza or Number Line together.'
                : lang === 'hi'
                  ? 'रोज़ 15 मिनट का नियमित अभ्यास और “क्यों” पर चर्चा आत्मविश्वास को स्थायी बनाती है।'
                  : 'Short 15-minute daily sessions and asking the learner to explain a solved step back in their own words builds lasting mathematical confidence.'}
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Strong vs Weak Topics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {lang === 'hi' ? 'विषयवार दक्षता (Strong vs Weak)' : 'Topic Mastery Breakdown'}
              </h2>
              <div className="space-y-3">
                {topicList.map((st) => {
                  const pct = Math.round((st.correct / Math.max(st.attempts, 1)) * 100);
                  return (
                    <div key={st.topic} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-800 dark:text-slate-200">{st.topic}</span>
                        <div className="flex items-center gap-3 tabular-nums">
                          <span className="text-slate-500 dark:text-slate-400">
                            {st.correct}/{st.attempts} ({pct}%)
                          </span>
                          {st.needsRevision && (
                            <button
                              type="button"
                              onClick={() => onOpenTutorWithTopic(st.topic)}
                              className="font-semibold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
                            >
                              {lang === 'hi' ? 'दोहराएं' : 'Revise'}
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            st.needsRevision ? 'bg-amber-500' : 'bg-teal-600'
                          }`}
                          style={{width: `${Math.max(8, pct)}%`}}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Badges & Milestones */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-600" />
                {lang === 'hi' ? 'बैज और उपलब्धियाँ' : 'Courage Badges'}
              </h2>
              <div className="space-y-3">
                {badges.map((b) => (
                  <div
                    key={b.id}
                    className={`rounded-lg border p-3.5 flex items-start justify-between gap-3 ${
                      b.unlocked
                        ? 'border-teal-200 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/30'
                        : 'border-slate-200 dark:border-slate-800 opacity-65'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {tLoc(b.title, lang)}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                        {tLoc(b.description, lang)}
                      </p>
                    </div>
                    <span className="text-xs font-semibold shrink-0 text-teal-700 dark:text-teal-400">
                      {b.unlocked ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <span className="text-slate-400">Locked</span>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Offline Study Notes Library */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BookMarked className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                {lang === 'hi'
                  ? 'ऑफ़लाइन सहेजे गए नोट्स (कम इंटरनेट के लिए)'
                  : 'Saved Offline Formula & Quick Notes'}
              </h2>
              <PWAInstallButton lang={lang} />
            </div>
            {savedChapters.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedChapters.map((ch) => (
                  <div
                    key={ch.id}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-4 space-y-2"
                  >
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {ch.level} · Chapter {ch.number}
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {tLoc(ch.title, lang)}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      <MathText text={tLoc(ch.offlineNote, lang)} />
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                Save chapters from the Chapters view to read them offline anytime.
              </p>
            )}
          </div>

          {/* Profile & Accessibility Settings */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {lang === 'hi' ? 'प्रोफ़ाइल और सुगम्यता (Accessibility)' : 'Learner Profile & Accessibility'}
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  onBlur={() => onUpdateName(editingName.trim() || 'Learner')}
                  aria-label="Learner name"
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => onUpdateName(editingName.trim() || 'Learner')}
                  className="rounded-lg bg-slate-900 dark:bg-slate-100 px-3.5 py-2 text-xs font-semibold text-white dark:text-slate-900 cursor-pointer"
                >
                  {lang === 'hi' ? 'सहेजें' : 'Save Name'}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onToggleLargeFont}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    user.largeFont
                      ? 'border-teal-700 bg-teal-50 dark:bg-teal-950/60 text-teal-900 dark:text-teal-200'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <TypeIcon className="w-3.5 h-3.5" />
                  {tLoc(UI_COPY.accessibility.largeText, lang)}: {user.largeFont ? 'On' : 'Off'}
                </button>

                <button
                  type="button"
                  onClick={onToggleDarkMode}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {user.darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  {user.darkMode
                    ? tLoc(UI_COPY.accessibility.lightMode, lang)
                    : tLoc(UI_COPY.accessibility.darkMode, lang)}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
};

function languageOrFallback(l: UserState['language']) {
  return l || 'en';
}

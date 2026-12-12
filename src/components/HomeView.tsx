import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Flame,
  Gamepad2,
  HeartHandshake,
  MessageSquare,
  Star,
} from 'lucide-react';
import {ActiveView, MathLevel, UserState} from '../types';
import {HERO_IMAGE_URL, STORIES} from '../data/curriculum';
import {ALL_LIBRARY_FORMULAS, ALL_LIBRARY_GLOSSARY, ALL_LIBRARY_TOPICS} from '../data/library';
import {tLoc, UI_COPY} from '../data/i18n';
import {ALL_LEVELS, getLearnerRank, getTodayISO} from '../utils/storage';
import {MathText} from './MathText';
import {PWAInstallButton} from './PWAControls';

interface HomeViewProps {
  user: UserState;
  onNavigate: (view: ActiveView) => void;
  onSetFearLevel: (level: number) => void;
  onSelectLevel: (level: MathLevel) => void;
  onOpenPlacement: () => void;
  onEnterKidsMode: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  user,
  onNavigate,
  onSetFearLevel,
  onSelectLevel,
  onOpenPlacement,
  onEnterKidsMode,
}) => {
  const lang = user.language;
  const rank = getLearnerRank(user.stars, lang);
  const activeFear = UI_COPY.fearMeter.levels[Math.min(Math.max(user.fearLevel - 1, 0), 4)];
  const dailyDone = user.dailyChallengeDoneDate === getTodayISO();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-14">
      {/* HERO 2-Column Balanced Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
          <p className="text-xs sm:text-sm font-medium text-teal-700 dark:text-teal-400">
            {tLoc(UI_COPY.tagline, lang)} · Class 1–12 · JEE · NEET · Olympiad · Adult Beginner
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            {tLoc(UI_COPY.hero.title, lang)}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
            {tLoc(UI_COPY.hero.subtitle, lang)}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('tutor')}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              {tLoc(UI_COPY.hero.ctaTutor, lang)}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('library')}
              className="inline-flex items-center gap-2 rounded-lg border border-teal-700 dark:border-teal-500 bg-white dark:bg-slate-900 px-5 py-3 text-sm font-semibold text-teal-800 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              {lang === 'hi'
                ? 'गणित पुस्तकालय खोलें'
                : lang === 'hinglish'
                  ? 'Maths Library Kholein'
                  : 'Open Maths Library'}
            </button>

            <button
              type="button"
              onClick={onEnterKidsMode}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-400 border border-amber-500 px-5 py-3 text-sm font-bold text-amber-950 hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Gamepad2 className="w-4 h-4" />
              {lang === 'hi'
                ? 'मैं बच्चा हूँ (कक्षा 1–5)'
                : lang === 'hinglish'
                  ? 'Main Baccha Hoon (Class 1–5)'
                  : 'I am a Child (Class 1–5)'}
            </button>

            <button
              type="button"
              onClick={onOpenPlacement}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-teal-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {tLoc(UI_COPY.hero.ctaPlacement, lang)}
              <ArrowRight className="w-4 h-4" />
            </button>

            <PWAInstallButton lang={lang} />
          </div>
        </div>

        {/* Hero Visual Anchor */}
        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[260px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-teal-950/10">
            <img
              src={HERO_IMAGE_URL}
              alt="Calm sunlit study desk with an open geometry notebook and warm cup of tea"
              referrerPolicy="no-referrer"
              className="w-full h-full lg:h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-5 text-white">
              <p className="text-xs font-medium text-teal-200">
                {user.level} · {rank.title}
              </p>
              <p className="mt-0.5 text-sm font-medium">
                {lang === 'hi'
                  ? 'पहले संकेत, फिर समझ, और कभी कोई जल्दबाज़ी नहीं।'
                  : lang === 'hinglish'
                    ? 'Pehle hint, phir clear steps, aur kabhi koi jaldi nahi.'
                    : 'Hints first, clear “why” steps, and zero pressure.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Quick Status Strip below Hero Split */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
          <label
            htmlFor="home-level-select"
            className="block text-xs text-slate-500 dark:text-slate-400"
          >
            {lang === 'hi' ? 'आपका कक्षा / स्तर' : 'Current Class / Goal'}
          </label>
          <select
            id="home-level-select"
            value={user.level}
            onChange={(e) => onSelectLevel(e.target.value as MathLevel)}
            className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 text-sm font-semibold text-slate-900 dark:text-white"
          >
            {ALL_LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('practice')}
          className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 hover:border-teal-600 transition-colors cursor-pointer"
        >
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'hi' ? 'दैनिक चुनौती व स्ट्रीक' : 'Daily Streak & Challenge'}
          </p>
          <p className="mt-1.5 text-xl font-bold font-mono text-slate-900 dark:text-white tabular-nums flex items-center gap-1.5">
            <Flame className="w-5 h-5 text-amber-600" />
            {user.streakDays}d · {dailyDone ? 'Done' : 'Ready'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('visuals')}
          className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 hover:border-teal-600 transition-colors cursor-pointer"
        >
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'hi' ? 'इंटरैक्टिव विज़ुअल लैब' : 'Interactive Visual Lab'}
          </p>
          <p className="mt-1.5 text-sm font-semibold text-teal-800 dark:text-teal-300 flex items-center gap-1.5">
            <Compass className="w-4 h-4 shrink-0" />
            {lang === 'hi' ? 'पिज़्ज़ा, ग्राफ व ज्यामिति' : 'Pizza, Graphs & Angles'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('progress')}
          className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 hover:border-teal-600 transition-colors cursor-pointer"
        >
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'hi' ? 'सितारे व स्तर' : 'Stars & Confidence Level'}
          </p>
          <p className="mt-1.5 text-xl font-bold font-mono text-amber-600 dark:text-amber-400 tabular-nums flex items-center gap-1.5">
            <Star className="w-5 h-5 fill-current" />
            {user.stars} ★
          </p>
        </button>
      </section>

      {/* DIGITAL MATHS LIBRARY (TEXTBOOK) FEATURE SECTION */}
      <section className="rounded-2xl border border-teal-200/80 dark:border-teal-900/70 bg-white dark:bg-slate-900 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4" />
            {lang === 'hi'
              ? 'डिजिटल गणित पाठ्यपुस्तक · शून्य से JEE तक'
              : lang === 'hinglish'
                ? 'Digital Maths Textbook · Zero se JEE tak'
                : 'Digital Maths Textbook · Start from Zero to JEE'}
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {lang === 'hi'
              ? 'गणित पुस्तकालय — हर टॉपिक बिल्कुल शुरू से, आसान उदाहरणों के साथ'
              : lang === 'hinglish'
                ? 'Maths Library — Har topic bilkul zero se, roz ke examples ke saath'
                : 'Maths Library — Every Topic Taught Gently From Scratch'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {lang === 'hi'
              ? 'परिभाषा, रोज़मर्रा के उदाहरण, सूत्र व याद रखने की ट्रिक, 3 हल किए गए सवाल, आम गलतियाँ, अभ्यास प्रश्न, प्रिंट करने योग्य फॉर्मूला शीट और द्विभाषी शब्दकोश।'
              : lang === 'hinglish'
                ? 'Definition, roz ke examples (chapati, paise, cricket), formulas + yaad rakhne ki trick, 3 solved examples, common mistakes, printable Formula Sheet aur bilingual Glossary.'
                : 'Definitions, everyday examples (chapatis, sweets, money, cricket), formulas with memory tricks, 3 step-by-step solved examples, common mistakes, printable Formula Sheet, and bilingual Glossary.'}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1 text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
            <span>
              {user.completedLibraryTopicIds.length} / {ALL_LIBRARY_TOPICS.length}{' '}
              {lang === 'hi' ? 'टॉपिक पूर्ण' : 'topics done'}
            </span>
            <span>
              {ALL_LIBRARY_FORMULAS.length} {lang === 'hi' ? 'सूत्र' : 'formulas'}
            </span>
            <span>
              {ALL_LIBRARY_GLOSSARY.length} {lang === 'hi' ? 'शब्दकोश शब्द' : 'glossary terms'}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('library')}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800 transition-colors whitespace-nowrap cursor-pointer"
          >
            {lang === 'hi'
              ? 'पुस्तकालय में पढ़ें'
              : lang === 'hinglish'
                ? 'Library Mein Padhein'
                : 'Browse Maths Library'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* FEAR METER SECTION */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 flex items-center gap-1.5">
              <HeartHandshake className="w-4 h-4" />
              {lang === 'hi' ? 'डर मीटर (Fear Meter)' : 'Fear Meter — Adaptive Pacing'}
            </p>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {tLoc(UI_COPY.fearMeter.title, lang)}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {tLoc(UI_COPY.fearMeter.subtitle, lang)}
            </p>
          </div>
          <span className="font-mono text-sm font-bold text-teal-800 dark:text-teal-300 tabular-nums whitespace-nowrap shrink-0">
            {user.fearLevel} / 5 · {tLoc(activeFear.label, lang)}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {UI_COPY.fearMeter.levels.map((item) => {
            const active = user.fearLevel === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => onSetFearLevel(item.value)}
                className={`rounded-xl border px-3 py-3 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-teal-700 bg-teal-50 dark:bg-teal-950/50 text-teal-950 dark:text-teal-100'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:border-teal-500'
                }`}
              >
                <p className="text-xs font-mono font-semibold opacity-70 tabular-nums">
                  0{item.value}
                </p>
                <p className="mt-0.5 text-xs sm:text-sm font-semibold">
                  {tLoc(item.label, lang)}
                </p>
              </button>
            );
          })}
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300 pt-1">
          <strong className="text-slate-900 dark:text-white">
            {lang === 'hi' ? 'अभी का शिक्षण अंदाज: ' : 'Active Tutor Pace: '}
          </strong>
          {tLoc(activeFear.note, lang)}
        </p>
      </section>

      {/* MOTIVATIONAL STORIES & REAL-LIFE MATHS */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
              {lang === 'hi' ? 'प्रेरणा और दैनिक जीवन' : 'Stories & Everyday Wonder'}
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {lang === 'hi'
                ? 'गणित डरने की नहीं, महसूस करने की चीज़ है'
                : 'Why Maths Belongs to Everyone'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('learn')}
            className="text-sm font-semibold text-teal-800 dark:text-teal-300 hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            {tLoc(UI_COPY.hero.ctaLearn, lang)}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STORIES.map((story) => (
            <article
              key={story.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={story.image}
                  alt={tLoc(story.title, lang)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {story.category === 'inspiration'
                      ? lang === 'hi'
                        ? 'प्रेरणादायक कहानी'
                        : 'Inspirational Story'
                      : lang === 'hi'
                        ? 'दैनिक जीवन में गणित'
                        : 'Real-Life Maths'}
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {tLoc(story.title, lang)}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    <MathText text={tLoc(story.body, lang)} />
                  </p>
                </div>
                <p className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-sm font-semibold text-teal-800 dark:text-teal-300">
                  {tLoc(story.takeaway, lang)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

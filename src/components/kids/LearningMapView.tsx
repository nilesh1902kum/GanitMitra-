import React from 'react';
import {CheckCircle2, Lock, Play, Sparkles} from 'lucide-react';
import {KidsClassLevel, KidsCostumeId, Language} from '../../types';
import {IslandTheme, KIDS_LEARNING_MAP, KidsStation} from '../../data/kidsCurriculum';
import {tLoc} from '../../data/i18n';
import {GanuMascot, GanuSpeechCard} from './GanuMascot';

const KIDS_LEVELS: KidsClassLevel[] = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'];

const IslandIconSvg: React.FC<{theme: IslandTheme}> = ({theme}) => {
  switch (theme) {
    case 'number_island':
      return (
        <svg width="64" height="64" viewBox="0 0 72 72" aria-hidden="true">
          <ellipse cx="36" cy="54" rx="28" ry="11" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
          <path d="M36 48 Q33 32 39 20" stroke="#92400E" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M39 20 Q24 14 19 24 Q30 24 39 20 Z" fill="#16A34A" />
          <path d="M39 20 Q53 12 58 23 Q47 24 39 20 Z" fill="#22C55E" />
          <path d="M39 20 Q41 7 49 12 Q45 19 39 20 Z" fill="#15803D" />
          <circle cx="24" cy="48" r="5" fill="#F97316" />
          <circle cx="48" cy="49" r="5" fill="#EF4444" />
        </svg>
      );
    case 'addition_jungle':
      return (
        <svg width="64" height="64" viewBox="0 0 72 72" aria-hidden="true">
          <ellipse cx="36" cy="54" rx="28" ry="10" fill="#86EFAC" stroke="#16A34A" strokeWidth="2.5" />
          <circle cx="25" cy="33" r="14" fill="#22C55E" />
          <circle cx="47" cy="34" r="13" fill="#16A34A" />
          <circle cx="36" cy="24" r="14" fill="#4ADE80" />
          <circle cx="28" cy="34" r="4" fill="#FACC15" />
          <circle cx="44" cy="30" r="4" fill="#F97316" />
        </svg>
      );
    case 'frog_river':
      return (
        <svg width="64" height="64" viewBox="0 0 72 72" aria-hidden="true">
          <ellipse cx="36" cy="50" rx="29" ry="13" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
          <ellipse cx="36" cy="48" rx="16" ry="7" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
          <ellipse cx="36" cy="38" rx="10" ry="7" fill="#16A34A" />
          <circle cx="31" cy="31" r="3.5" fill="#22C55E" />
          <circle cx="41" cy="31" r="3.5" fill="#22C55E" />
        </svg>
      );
    case 'shapes_park':
      return (
        <svg width="64" height="64" viewBox="0 0 72 72" aria-hidden="true">
          <polygon points="36,12 56,46 16,46" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="22" cy="50" r="10" fill="#EC4899" stroke="#9D174D" strokeWidth="2.2" />
          <rect x="40" y="38" width="20" height="20" rx="3" fill="#6366F1" stroke="#3730A3" strokeWidth="2.2" />
        </svg>
      );
    case 'time_town':
      return (
        <svg width="64" height="64" viewBox="0 0 72 72" aria-hidden="true">
          <circle cx="36" cy="36" r="24" fill="#FFFBEB" stroke="#0EA5E9" strokeWidth="4" />
          <line x1="36" y1="36" x2="36" y2="20" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="36" y1="36" x2="48" y2="36" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
          <circle cx="36" cy="36" r="3" fill="#0F172A" />
        </svg>
      );
    case 'coin_bazaar':
      return (
        <svg width="64" height="64" viewBox="0 0 72 72" aria-hidden="true">
          <circle cx="30" cy="40" r="18" fill="#FBBF24" stroke="#B45309" strokeWidth="3" />
          <circle cx="44" cy="32" r="16" fill="#FDE047" stroke="#A16207" strokeWidth="3" />
          <text x="44" y="38" textAnchor="middle" fontSize="18" fontWeight="800" fill="#78350F">₹</text>
        </svg>
      );
    case 'sweets_villa':
      return (
        <svg width="64" height="64" viewBox="0 0 72 72" aria-hidden="true">
          <ellipse cx="36" cy="50" rx="26" ry="9" fill="#FFFFFF" stroke="#F43F5E" strokeWidth="3" />
          <circle cx="26" cy="42" r="9" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
          <circle cx="46" cy="42" r="9" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
          <circle cx="36" cy="31" r="9" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
        </svg>
      );
    case 'pattern_castle':
      return (
        <svg width="64" height="64" viewBox="0 0 72 72" aria-hidden="true">
          <rect x="16" y="28" width="40" height="30" rx="4" fill="#A78BFA" stroke="#5B21B6" strokeWidth="2.5" />
          <polygon points="16,28 24,14 32,28" fill="#EC4899" />
          <polygon points="40,28 48,14 56,28" fill="#F59E0B" />
          <rect x="30" y="42" width="12" height="16" rx="6" fill="#FEF08A" />
        </svg>
      );
    case 'blocks_tower':
      return (
        <svg width="64" height="64" viewBox="0 0 72 72" aria-hidden="true">
          <rect x="12" y="26" width="22" height="32" rx="4" fill="#14B8A6" stroke="#0F766E" strokeWidth="2.5" />
          <rect x="38" y="34" width="12" height="24" rx="3" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
          <circle cx="58" cy="52" r="6" fill="#EC4899" stroke="#9D174D" strokeWidth="2" />
        </svg>
      );
    case 'rocket_hill':
      return (
        <svg width="64" height="64" viewBox="0 0 72 72" aria-hidden="true">
          <path d="M36 10 C48 22, 48 40, 44 50 L28 50 C24 40, 24 22, 36 10 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          <circle cx="36" cy="30" r="6" fill="#38BDF8" />
          <path d="M31 50 L36 63 L41 50 Z" fill="#F59E0B" />
        </svg>
      );
  }
};

interface LearningMapViewProps {
  language: Language;
  classLevel: KidsClassLevel;
  nickname: string;
  costume: KidsCostumeId;
  reduceMotion: boolean;
  completedStationIds: string[];
  onChangeClass: (cls: KidsClassLevel) => void;
  onSelectStation: (station: KidsStation) => void;
}

export const LearningMapView: React.FC<LearningMapViewProps> = ({
  language,
  classLevel,
  nickname,
  costume,
  reduceMotion,
  completedStationIds,
  onChangeClass,
  onSelectStation,
}) => {
  const stations = KIDS_LEARNING_MAP[classLevel];

  // Determine highest unlocked index: Station 0 is always unlocked; completing i unlocks i+1
  let unlockedUpTo = 0;
  for (let i = 0; i < stations.length; i++) {
    if (completedStationIds.includes(stations[i].id)) {
      unlockedUpTo = Math.min(stations.length - 1, i + 1);
    }
  }

  const greeting =
    language === 'hi'
      ? `नमस्ते ${nickname}! आओ आज के द्वीप पर खेल-खेल में गणित सीखें!`
      : language === 'hinglish'
        ? `Hello ${nickname}! Aao aaj ke island par khel-khel mein maths seekhein!`
        : `Hi ${nickname}! Tap the glowing island to start your maths adventure!`;

  return (
    <div className="max-w-4xl mx-auto px-4 py-5 space-y-6">
      {/* Class 1–5 Colourful Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          {language === 'hi'
            ? 'गणित एडवेंचर मैप'
            : language === 'hinglish'
              ? 'Maths Adventure Map'
              : 'Maths Adventure Map'}
        </h1>

        <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-2xl border-2 border-amber-200">
          {KIDS_LEVELS.map((cls) => (
            <button
              key={cls}
              type="button"
              onClick={() => onChangeClass(cls)}
              className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                classLevel === cls
                  ? 'bg-amber-400 text-amber-950 shadow-sm'
                  : 'text-slate-600 hover:bg-amber-50'
              }`}
            >
              {cls}
            </button>
          ))}
        </div>
      </div>

      {/* Ganu Welcome Speech */}
      <GanuSpeechCard
        message={greeting}
        language={language}
        mood="waving"
        costume={costume}
        reduceMotion={reduceMotion}
      />

      {/* Winding Colourful Adventure Trail */}
      <div className="relative rounded-3xl border-2 border-emerald-200 bg-gradient-to-b from-sky-100/70 via-emerald-50/70 to-amber-50/80 p-5 sm:p-8 space-y-6 overflow-hidden">
        <div className="space-y-5">
          {stations.map((station, idx) => {
            const isCompleted = completedStationIds.includes(station.id);
            const isUnlocked = idx <= unlockedUpTo;
            const isCurrent = idx === unlockedUpTo && !isCompleted;
            const alignRight = idx % 2 === 1;

            return (
              <div
                key={station.id}
                className={`relative flex flex-col ${
                  alignRight ? 'sm:items-end' : 'sm:items-start'
                }`}
              >
                {/* Winding Path Connector */}
                {idx < stations.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute left-1/2 -bottom-5 -translate-x-1/2 w-1.5 h-6 border-l-4 border-dashed border-amber-400"
                  />
                )}

                <button
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => isUnlocked && onSelectStation(station)}
                  className={`w-full sm:w-[82%] text-left rounded-3xl border-3 p-5 flex items-center gap-4 transition-transform ${
                    isUnlocked
                      ? `${station.accentBg} ${station.accentBorder} hover:scale-[1.015] active:scale-[0.99] shadow-sm cursor-pointer`
                      : 'bg-slate-100/90 border-slate-200 opacity-70 cursor-not-allowed'
                  }`}
                >
                  {/* Island Art */}
                  <div className="w-18 h-18 rounded-2xl bg-white/90 border-2 border-white flex items-center justify-center shrink-0">
                    {isUnlocked ? (
                      <IslandIconSvg theme={station.theme} />
                    ) : (
                      <Lock className="w-8 h-8 text-slate-400" />
                    )}
                  </div>

                  {/* Station Text */}
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-slate-600">
                      <span>
                        {language === 'hi' ? `स्टेशन ${station.order}` : `Stop ${station.order}`}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{tLoc(station.placeName, language)}</span>
                      {station.hasFullLesson && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-700 inline-flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5" />
                            {language === 'hi' ? '5-चरण कहानी पाठ' : 'Full 5-Step Story Lesson'}
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                      {tLoc(station.topicTitle, language)}
                    </h2>
                    <p className="text-sm font-medium text-slate-700">
                      {tLoc(station.storyBlurb, language)}
                    </p>
                  </div>

                  {/* Right Action / Mascot / Done State */}
                  <div className="shrink-0 flex flex-col items-center gap-1">
                    {isCurrent && (
                      <GanuMascot mood="happy" costume={costume} size="sm" animate={!reduceMotion} />
                    )}
                    {isCompleted ? (
                      <span className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center">
                        <CheckCircle2 className="w-7 h-7" />
                      </span>
                    ) : isUnlocked ? (
                      <span className="inline-flex items-center gap-1.5 rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 px-4 py-2.5 text-sm font-extrabold text-white whitespace-nowrap">
                        <Play className="w-4 h-4 fill-current" />
                        {language === 'hi' ? 'चलो!' : 'Go!'}
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-slate-500">
                        {language === 'hi' ? 'पिछला पूरा करें' : 'Unlock next'}
                      </span>
                    )}
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

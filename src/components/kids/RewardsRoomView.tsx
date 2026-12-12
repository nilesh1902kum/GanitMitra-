import React from 'react';
import {Check, Flame, Lock, Star} from 'lucide-react';
import {KidsCostumeId, Language} from '../../types';
import {KIDS_COSTUMES, KIDS_STICKERS, KidsSticker} from '../../data/kidsCurriculum';
import {tLoc} from '../../data/i18n';
import {GanuMascot, GanuSpeechCard} from './GanuMascot';
import {KidsObjectIcon} from './KidsVisuals';

interface RewardsRoomViewProps {
  language: Language;
  stars: number;
  streakDays: number;
  activeCostume: KidsCostumeId;
  earnedStickers: string[];
  reduceMotion: boolean;
  onSelectCostume: (costume: KidsCostumeId) => void;
}

const StickerVisual: React.FC<{sticker: KidsSticker; unlocked: boolean}> = ({sticker, unlocked}) => {
  if (!unlocked) {
    return <Lock className="w-8 h-8 text-slate-400" />;
  }
  switch (sticker.kind) {
    case 'mango':
    case 'banana':
    case 'balloon':
    case 'laddoo':
    case 'star':
    case 'coin':
      return <KidsObjectIcon kind={sticker.kind} size={46} />;
    case 'owl':
      return <GanuMascot mood="cheering" size="sm" animate={false} />;
    case 'frog':
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
          <ellipse cx="24" cy="29" rx="16" ry="12" fill="#22C55E" stroke="#14532D" strokeWidth="2.2" />
          <circle cx="16" cy="17" r="6" fill="#4ADE80" stroke="#14532D" strokeWidth="2" />
          <circle cx="32" cy="17" r="6" fill="#4ADE80" stroke="#14532D" strokeWidth="2" />
          <circle cx="16" cy="17" r="2.5" fill="#0F172A" />
          <circle cx="32" cy="17" r="2.5" fill="#0F172A" />
          <path d="M17 30 Q24 35 31 30" fill="none" stroke="#14532D" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'shape':
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
          <polygon points="24,6 42,40 6,40" fill="#6366F1" stroke="#312E81" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );
    case 'clock':
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
          <line x1="24" y1="24" x2="24" y2="12" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <line x1="24" y1="24" x2="34" y2="24" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'rocket':
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M24 5 C32 14, 33 27, 30 35 L18 35 C15 27, 16 14, 24 5 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <circle cx="24" cy="21" r="4.5" fill="#BAE6FD" />
          <path d="M20 35 L24 44 L28 35 Z" fill="#FACC15" />
        </svg>
      );
    case 'crown':
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M8 35 L12 14 L20 24 L24 10 L28 24 L36 14 L40 35 Z" fill="#FACC15" stroke="#B45309" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );
  }
};

export const RewardsRoomView: React.FC<RewardsRoomViewProps> = ({
  language,
  stars,
  streakDays,
  activeCostume,
  earnedStickers,
  reduceMotion,
  onSelectCostume,
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-5 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          {language === 'hi'
            ? 'मेरे स्टिकर और गणु की पोशाकें'
            : language === 'hinglish'
              ? 'Mere Stickers aur Ganu ke Costumes'
              : 'My Stickers & Ganu’s Closet'}
        </h1>

        <div className="flex items-center gap-3 text-base font-extrabold tabular-nums">
          <span className="inline-flex items-center gap-1.5 rounded-2xl bg-amber-100 border-2 border-amber-300 px-4 py-2 text-amber-950">
            <Star className="w-5 h-5 fill-amber-400 text-amber-600" />
            {stars}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-2xl bg-orange-100 border-2 border-orange-300 px-4 py-2 text-orange-950">
            <Flame className="w-5 h-5 text-orange-600" />
            {streakDays}d
          </span>
        </div>
      </div>

      <GanuSpeechCard
        message={
          language === 'hi'
            ? 'जितने ज़्यादा सितारे जीतोगे, मेरी नई-नई मज़ेदार पोशाकें खुलेंगी!'
            : language === 'hinglish'
              ? 'Jitne zyada stars jeetoge, mere naye costumes aur stickers khulenge!'
              : 'Earn more stars to unlock cool new costumes for me and fill your sticker book!'
        }
        language={language}
        mood="cheering"
        costume={activeCostume}
        reduceMotion={reduceMotion}
      />

      {/* Ganu's Costume Closet */}
      <section className="rounded-3xl border-2 border-amber-200 bg-white p-5 sm:p-6 space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900">
          {language === 'hi' ? 'गणु को सजाओ (Costumes)' : 'Dress Up Ganu'}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {KIDS_COSTUMES.map((c) => {
            const unlocked = stars >= c.starsNeeded;
            const selected = activeCostume === c.id;
            return (
              <button
                key={c.id}
                type="button"
                disabled={!unlocked}
                onClick={() => unlocked && onSelectCostume(c.id)}
                className={`rounded-3xl border-2 p-4 flex flex-col items-center text-center gap-2 transition-transform ${
                  selected
                    ? 'bg-amber-100 border-amber-500 scale-[1.02]'
                    : unlocked
                      ? 'bg-amber-50/50 border-amber-200 hover:bg-amber-50 cursor-pointer'
                      : 'bg-slate-50 border-slate-200 opacity-70 cursor-not-allowed'
                }`}
              >
                <GanuMascot mood={selected ? 'cheering' : 'happy'} costume={c.id} size="sm" animate={false} />
                <p className="text-sm font-extrabold text-slate-900">{tLoc(c.title, language)}</p>
                <p className="text-xs font-bold text-slate-600">
                  {selected ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700">
                      <Check className="w-3.5 h-3.5" />
                      {language === 'hi' ? 'पहना हुआ है' : 'Wearing'}
                    </span>
                  ) : unlocked ? (
                    language === 'hi' ? 'पहनने के लिए छुओ' : 'Tap to wear'
                  ) : (
                    tLoc(c.desc, language)
                  )}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Sticker Book */}
      <section className="rounded-3xl border-2 border-pink-200 bg-white p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-slate-900">
            {language === 'hi' ? 'स्टिकर एल्बम' : 'Sticker Album'}
          </h2>
          <span className="text-sm font-extrabold text-pink-700 tabular-nums">
            {earnedStickers.length} / {KIDS_STICKERS.length}
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {KIDS_STICKERS.map((sticker) => {
            const unlocked = earnedStickers.includes(sticker.id);
            return (
              <div
                key={sticker.id}
                className={`rounded-3xl border-2 p-4 flex flex-col items-center justify-center text-center gap-2 ${
                  unlocked ? 'bg-amber-50/70 border-amber-300' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="h-14 flex items-center justify-center">
                  <StickerVisual sticker={sticker} unlocked={unlocked} />
                </div>
                <p className="text-xs font-extrabold text-slate-800">
                  {unlocked ? tLoc(sticker.title, language) : '???'}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

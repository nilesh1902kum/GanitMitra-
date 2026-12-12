import React from 'react';
import {Volume2} from 'lucide-react';
import {KidsCostumeId, Language} from '../../types';
import {speakText} from '../../utils/speech';

export type GanuMood = 'happy' | 'cheering' | 'thinking' | 'gentle' | 'waving';

interface GanuMascotProps {
  mood?: GanuMood;
  costume?: KidsCostumeId;
  size?: 'sm' | 'md' | 'lg';
  animate?: boolean;
}

export const GanuMascot: React.FC<GanuMascotProps> = ({
  mood = 'happy',
  costume = 'starter',
  size = 'md',
  animate = true,
}) => {
  const dim = size === 'sm' ? 'w-16 h-16' : size === 'lg' ? 'w-28 h-28 sm:w-32 sm:h-32' : 'w-22 h-22';

  return (
    <div className={`${dim} shrink-0 select-none ${animate ? 'kids-float' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
        {/* Optional Super Cape behind Ganu */}
        {costume === 'super_cape' && (
          <path
            d="M28 60 L12 104 Q60 98 108 104 L92 60 Z"
            fill="#EF4444"
            stroke="#B91C1C"
            strokeWidth="2.5"
          />
        )}

        {/* Owl body */}
        <ellipse cx="60" cy="70" rx="34" ry="37" fill="#7C3AED" />
        <ellipse cx="60" cy="78" rx="23" ry="24" fill="#FEF3C7" />

        {/* Belly feather arcs */}
        <path d="M47 74 Q51 79 55 74" fill="none" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M57 74 Q61 79 65 74" fill="none" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M67 74 Q71 79 75 74" fill="none" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M51 84 Q55 89 59 84" fill="none" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M63 84 Q67 89 71 84" fill="none" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />

        {/* Ear tufts */}
        <path d="M32 42 L26 24 L45 34 Z" fill="#6D28D9" />
        <path d="M88 42 L94 24 L75 34 Z" fill="#6D28D9" />

        {/* Wings (lifted when cheering or waving) */}
        <ellipse
          cx={mood === 'cheering' || mood === 'waving' ? '22' : '25'}
          cy={mood === 'cheering' || mood === 'waving' ? '56' : '72'}
          rx="11"
          ry="19"
          transform={
            mood === 'cheering' || mood === 'waving' ? 'rotate(-36 22 56)' : 'rotate(10 25 72)'
          }
          fill="#6D28D9"
        />
        <ellipse
          cx={mood === 'cheering' ? '98' : '95'}
          cy={mood === 'cheering' ? '56' : '72'}
          rx="11"
          ry="19"
          transform={mood === 'cheering' ? 'rotate(36 98 56)' : 'rotate(-10 95 72)'}
          fill="#6D28D9"
        />

        {/* Eyes */}
        <circle cx="46" cy="52" r="13" fill="#FFFFFF" stroke="#4C1D95" strokeWidth="2" />
        <circle cx="74" cy="52" r="13" fill="#FFFFFF" stroke="#4C1D95" strokeWidth="2" />

        {mood === 'cheering' ? (
          <>
            <path d="M40 53 Q46 46 52 53" fill="none" stroke="#1E1B4B" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M68 53 Q74 46 80 53" fill="none" stroke="#1E1B4B" strokeWidth="3.2" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx={mood === 'thinking' ? '49' : '47'} cy={mood === 'thinking' ? '49' : '52'} r="6" fill="#1E1B4B" />
            <circle cx={mood === 'thinking' ? '77' : '75'} cy={mood === 'thinking' ? '49' : '52'} r="6" fill="#1E1B4B" />
            <circle cx="44.5" cy="49.5" r="2.2" fill="#FFFFFF" />
            <circle cx="72.5" cy="49.5" r="2.2" fill="#FFFFFF" />
          </>
        )}

        {/* Rosy cheeks */}
        <circle cx="33" cy="60" r="4.5" fill="#FB7185" opacity="0.55" />
        <circle cx="87" cy="60" r="4.5" fill="#FB7185" opacity="0.55" />

        {/* Beak */}
        <path d="M54 58 L66 58 L60 67 Z" fill="#F59E0B" stroke="#D97706" strokeWidth="1.5" strokeLinejoin="round" />

        {/* Feet */}
        <path d="M46 105 L42 112 M48 105 L48 113 M50 105 L54 112" stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M70 105 L66 112 M72 105 L72 113 M74 105 L78 112" stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round" />

        {/* Costumes on top */}
        {costume === 'explorer_hat' && (
          <g>
            <ellipse cx="60" cy="33" rx="34" ry="7" fill="#D97706" stroke="#92400E" strokeWidth="2" />
            <path d="M38 33 Q42 13 60 14 Q78 13 82 33 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
            <rect x="40" y="27" width="40" height="5" rx="2" fill="#059669" />
          </g>
        )}

        {costume === 'wizard_hat' && (
          <g>
            <ellipse cx="60" cy="34" rx="32" ry="7" fill="#1D4ED8" />
            <path d="M36 33 L62 4 L84 33 Z" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" />
            <circle cx="60" cy="20" r="3.5" fill="#FDE047" />
            <circle cx="51" cy="28" r="2.2" fill="#FDE047" />
          </g>
        )}

        {costume === 'crown' && (
          <g>
            <path
              d="M38 33 L42 15 L52 25 L60 11 L68 25 L78 15 L82 33 Z"
              fill="#FACC15"
              stroke="#B45309"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <circle cx="60" cy="26" r="2.8" fill="#EF4444" />
            <circle cx="48" cy="28" r="2.2" fill="#0EA5E9" />
            <circle cx="72" cy="28" r="2.2" fill="#10B981" />
          </g>
        )}

        {costume === 'astronaut' && (
          <g>
            <circle cx="60" cy="54" r="36" fill="none" stroke="#38BDF8" strokeWidth="4" opacity="0.85" />
            <path d="M33 34 Q42 26 52 25" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          </g>
        )}
      </svg>
    </div>
  );
};

interface GanuSpeechCardProps {
  message: string;
  language: Language;
  mood?: GanuMood;
  costume?: KidsCostumeId;
  reduceMotion?: boolean;
  tone?: 'sunny' | 'mint' | 'peach';
}

export const GanuSpeechCard: React.FC<GanuSpeechCardProps> = ({
  message,
  language,
  mood = 'happy',
  costume = 'starter',
  reduceMotion = false,
  tone = 'sunny',
}) => {
  const bg =
    tone === 'mint'
      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
      : tone === 'peach'
        ? 'bg-orange-50 border-orange-300 text-orange-950'
        : 'bg-amber-50 border-amber-300 text-slate-900';

  return (
    <div className={`rounded-3xl border-2 ${bg} p-4 sm:p-5 flex items-center gap-4 shadow-sm`}>
      <GanuMascot mood={mood} costume={costume} size="sm" animate={!reduceMotion} />
      <div className="flex-1 min-w-0">
        <p className="text-base sm:text-lg font-bold leading-snug">{message}</p>
      </div>
      <button
        type="button"
        onClick={() => speakText(message, language)}
        aria-label={language === 'hi' ? 'सुनें' : 'Read aloud'}
        className="w-12 h-12 rounded-2xl bg-white border-2 border-amber-300 text-amber-700 hover:bg-amber-100 active:scale-95 transition-transform flex items-center justify-center shrink-0 cursor-pointer"
      >
        <Volume2 className="w-6 h-6" />
      </button>
    </div>
  );
};

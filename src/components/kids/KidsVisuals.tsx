import React, {useState} from 'react';
import {Mic, MicOff, Volume2} from 'lucide-react';
import {Language} from '../../types';
import {speakText, startVoiceRecognition} from '../../utils/speech';

export type KidsObjectKind =
  | 'mango'
  | 'apple'
  | 'banana'
  | 'balloon'
  | 'laddoo'
  | 'star'
  | 'flower'
  | 'coin';

interface KidsObjectIconProps {
  kind: KidsObjectKind;
  size?: number;
  color?: string;
  className?: string;
}

export const KidsObjectIcon: React.FC<KidsObjectIconProps> = ({
  kind,
  size = 34,
  color,
  className = '',
}) => {
  if (kind === 'mango') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
        <path d="M24 8 C35 9, 40 20, 36 32 C32 42, 18 44, 14 35 C9 25, 14 10, 24 8 Z" fill={color || '#F59E0B'} stroke="#B45309" strokeWidth="2.2" />
        <path d="M24 9 Q28 3 34 5 Q30 11 24 9 Z" fill="#16A34A" />
        <ellipse cx="20" cy="20" rx="3" ry="6" fill="#FEF08A" opacity="0.65" transform="rotate(-15 20 20)" />
      </svg>
    );
  }
  if (kind === 'apple') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
        <path d="M24 14 C16 11, 8 17, 10 28 C12 38, 19 42, 24 39 C29 42, 36 38, 38 28 C40 17, 32 11, 24 14 Z" fill={color || '#EF4444'} stroke="#B91C1C" strokeWidth="2.2" />
        <path d="M24 14 L25 7" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M25 9 Q32 5 35 10 Q30 14 25 11 Z" fill="#22C55E" />
        <ellipse cx="17" cy="22" rx="2.8" ry="5" fill="#FECACA" opacity="0.65" />
      </svg>
    );
  }
  if (kind === 'banana') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
        <path
          d="M11 32 C17 38, 33 36, 39 20 C40 16, 37 11, 34 11 C34 21, 23 29, 12 27 C9 27, 8 30, 11 32 Z"
          fill={color || '#FACC15'}
          stroke="#A16207"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M35 11 L37 7" stroke="#713F12" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 'balloon') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
        <ellipse cx="24" cy="20" rx="14" ry="16" fill={color || '#EC4899'} stroke="#9D174D" strokeWidth="2" />
        <path d="M21 36 L27 36 L24 39 Z" fill={color || '#EC4899'} />
        <path d="M24 39 Q21 43 25 46" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="19" cy="14" rx="3" ry="5" fill="#FFFFFF" opacity="0.45" transform="rotate(-18 19 14)" />
      </svg>
    );
  }
  if (kind === 'laddoo') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
        <circle cx="24" cy="24" r="16" fill={color || '#F59E0B'} stroke="#B45309" strokeWidth="2.2" />
        <circle cx="18" cy="19" r="2.2" fill="#FDE68A" />
        <circle cx="28" cy="17" r="2" fill="#D97706" />
        <circle cx="24" cy="26" r="2.4" fill="#FEF08A" />
        <circle cx="30" cy="29" r="2" fill="#B45309" />
        <circle cx="17" cy="29" r="2" fill="#D97706" />
      </svg>
    );
  }
  if (kind === 'flower') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
        <circle cx="24" cy="13" r="7" fill={color || '#F472B6'} />
        <circle cx="35" cy="21" r="7" fill={color || '#F472B6'} />
        <circle cx="31" cy="34" r="7" fill={color || '#F472B6'} />
        <circle cx="17" cy="34" r="7" fill={color || '#F472B6'} />
        <circle cx="13" cy="21" r="7" fill={color || '#F472B6'} />
        <circle cx="24" cy="24" r="7" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.8" />
      </svg>
    );
  }
  if (kind === 'coin') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
        <circle cx="24" cy="24" r="17" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />
        <circle cx="24" cy="24" r="12" fill="none" stroke="#D97706" strokeWidth="1.8" strokeDasharray="3 2" />
        <text x="24" y="30" textAnchor="middle" fontSize="17" fontWeight="800" fill="#78350F">
          ₹
        </text>
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M24 6 L29 18 L42 19 L32 28 L35 41 L24 34 L13 41 L16 28 L6 19 L19 18 Z"
        fill={color || '#FACC15'}
        stroke="#B45309"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * Displays a bold kid-friendly digit alongside matching countable objects (up to 10 shown directly,
 * or tens+ones bundles for larger numbers) so children always connect symbols to real quantity.
 */
interface NumberWithObjectsProps {
  value: number;
  objectKind?: KidsObjectKind;
  compact?: boolean;
}

export const NumberWithObjects: React.FC<NumberWithObjectsProps> = ({
  value,
  objectKind = 'apple',
  compact = false,
}) => {
  const safeVal = Math.max(0, Math.min(value, 20));
  return (
    <div className="inline-flex flex-col items-center gap-1">
      <span className={`${compact ? 'text-2xl' : 'text-3xl sm:text-4xl'} font-extrabold tabular-nums text-slate-900`}>
        {value}
      </span>
      {safeVal > 0 && safeVal <= 12 && (
        <div className="flex flex-wrap items-center justify-center gap-0.5 max-w-[116px]">
          {Array.from({length: safeVal}).map((_, idx) => (
            <KidsObjectIcon key={idx} kind={objectKind} size={compact ? 16 : 20} />
          ))}
        </div>
      )}
      {safeVal > 12 && (
        <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
          <span className="inline-flex items-center gap-0.5 rounded-lg bg-amber-100 px-1.5 py-0.5">
            10×<KidsObjectIcon kind={objectKind} size={14} />
          </span>
          <span>+</span>
          <span className="inline-flex items-center gap-0.5">
            {Array.from({length: safeVal - 10}).map((_, i) => (
              <KidsObjectIcon key={i} kind={objectKind} size={13} />
            ))}
          </span>
        </div>
      )}
    </div>
  );
};

export const ChintuMonkeySvg: React.FC<{size?: number; smiling?: boolean}> = ({
  size = 96,
  smiling = true,
}) => (
  <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true" className="shrink-0">
    {/* Ears */}
    <circle cx="24" cy="48" r="14" fill="#92400E" />
    <circle cx="24" cy="48" r="8" fill="#FDE68A" />
    <circle cx="96" cy="48" r="14" fill="#92400E" />
    <circle cx="96" cy="48" r="8" fill="#FDE68A" />
    {/* Body */}
    <ellipse cx="60" cy="92" rx="26" ry="22" fill="#92400E" />
    <ellipse cx="60" cy="94" rx="16" ry="15" fill="#FDE68A" />
    {/* Head */}
    <circle cx="60" cy="50" r="32" fill="#92400E" />
    {/* Face mask */}
    <circle cx="48" cy="47" r="14" fill="#FDE68A" />
    <circle cx="72" cy="47" r="14" fill="#FDE68A" />
    <ellipse cx="60" cy="61" rx="22" ry="16" fill="#FDE68A" />
    {/* Hair tuft */}
    <path d="M54 20 Q60 8 66 20" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
    {/* Eyes */}
    <circle cx="49" cy="46" r="4.5" fill="#1E1B4B" />
    <circle cx="71" cy="46" r="4.5" fill="#1E1B4B" />
    <circle cx="47.5" cy="44.5" r="1.6" fill="#FFFFFF" />
    <circle cx="69.5" cy="44.5" r="1.6" fill="#FFFFFF" />
    {/* Cheeks */}
    <circle cx="38" cy="58" r="4.5" fill="#FB7185" opacity="0.5" />
    <circle cx="82" cy="58" r="4.5" fill="#FB7185" opacity="0.5" />
    {/* Smile */}
    {smiling ? (
      <path d="M48 61 Q60 72 72 61" fill="none" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
    ) : (
      <circle cx="60" cy="64" r="4" fill="#78350F" />
    )}
  </svg>
);

const CONFETTI_COLORS = ['#F59E0B', '#EC4899', '#10B981', '#3B82F6', '#8B5CF6', '#EF4444'];

export const ConfettiBurst: React.FC<{active: boolean; reduceMotion?: boolean}> = ({
  active,
  reduceMotion = false,
}) => {
  if (!active || reduceMotion) return null;
  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-12 z-50 h-72 overflow-hidden flex justify-center"
      aria-hidden="true"
    >
      <div className="relative w-full max-w-2xl h-full">
        {Array.from({length: 22}).map((_, idx) => {
          const left = `${4 + ((idx * 17) % 92)}%`;
          const delay = `${(idx % 6) * 0.08}s`;
          const color = CONFETTI_COLORS[idx % CONFETTI_COLORS.length];
          return (
            <span
              key={idx}
              className="kids-confetti-piece absolute top-0 block w-3.5 h-3.5 rounded-sm"
              style={{left, animationDelay: delay, backgroundColor: color}}
            />
          );
        })}
      </div>
    </div>
  );
};

export const ReadAloudButton: React.FC<{
  text: string;
  language: Language;
  label?: string;
}> = ({text, language, label}) => (
  <button
    type="button"
    onClick={() => speakText(text, language)}
    className="inline-flex items-center gap-2 rounded-2xl bg-amber-100 border-2 border-amber-300 px-4 py-2.5 text-sm font-bold text-amber-950 hover:bg-amber-200 active:scale-95 transition-transform whitespace-nowrap shrink-0 cursor-pointer"
  >
    <Volume2 className="w-5 h-5" />
    <span>{label || (language === 'hi' ? 'सुनें' : language === 'hinglish' ? 'Suno' : 'Listen')}</span>
  </button>
);

export const VoiceAnswerButton: React.FC<{
  language: Language;
  onResult: (transcript: string) => void;
}> = ({language, onResult}) => {
  const [listening, setListening] = useState(false);
  const [stopFn, setStopFn] = useState<(() => void) | null>(null);
  const [note, setNote] = useState('');

  const handleToggle = () => {
    if (listening && stopFn) {
      stopFn();
      setListening(false);
      return;
    }
    setNote('');
    setListening(true);
    const stopper = startVoiceRecognition(
      language,
      (text) => {
        onResult(text);
        setListening(false);
      },
      () => setListening(false),
      (msg) => {
        setNote(msg);
        setListening(false);
      }
    );
    if (!stopper) {
      setListening(false);
    } else {
      setStopFn(() => stopper);
    }
  };

  return (
    <div className="inline-flex flex-col items-center gap-1">
      <button
        type="button"
        onClick={handleToggle}
        className={`inline-flex items-center gap-2 rounded-2xl border-2 px-4 py-2.5 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          listening
            ? 'bg-pink-500 border-pink-600 text-white'
            : 'bg-sky-100 border-sky-300 text-sky-950 hover:bg-sky-200'
        }`}
      >
        {listening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        <span>
          {listening
            ? language === 'hi'
              ? 'सुन रहा हूँ...'
              : 'Listening...'
            : language === 'hi'
              ? 'बोलकर उत्तर दें'
              : language === 'hinglish'
                ? 'Bolkar Answer Do'
                : 'Say Answer'}
        </span>
      </button>
      {note && <span className="text-xs text-slate-600">{note}</span>}
    </div>
  );
};

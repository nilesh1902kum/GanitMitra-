import React, {useMemo, useState} from 'react';
import {KidsMiniGameId} from '../../../types';
import {playKidsSound} from '../../../utils/kidsSound';
import {
  advanceRoundOrFinish,
  applyCorrectStep,
  applyMistakeStep,
  createInitialGameState,
  KidsGameCommonProps,
  MiniGameFrame,
} from './gameTypes';
import {
  BalloonPopGame,
  CatchFruitsGame,
  CountAndTapGame,
  FrogJumpGame,
} from './CountingAddGames';
import {
  ObjectTablesGame,
  PlaceValueDragGame,
  ShareSweetsGame,
  TrueFalseRocketGame,
} from './OperationsGames';

/* ============================================================================
 * 9. MATCH THE SHAPE
 * ========================================================================== */
type ShapeId = 'circle' | 'square' | 'triangle' | 'rectangle' | 'star' | 'pentagon';

const SHAPES: Array<{
  id: ShapeId;
  en: string;
  hi: string;
  clueEn: string;
  clueHi: string;
  color: string;
}> = [
  {id: 'circle', en: 'Circle', hi: 'गोला (Circle)', clueEn: 'Round like a chapati or moon', clueHi: 'रोटी या चाँद जैसा गोल', color: '#EC4899'},
  {id: 'triangle', en: 'Triangle', hi: 'त्रिकोण (Triangle)', clueEn: '3 sides like a samosa', clueHi: 'समोसे जैसा 3 कोनों वाला', color: '#F59E0B'},
  {id: 'square', en: 'Square', hi: 'वर्ग (Square)', clueEn: '4 equal sides like a carrom board', clueHi: 'कैरम बोर्ड जैसी 4 बराबर भुजाएँ', color: '#10B981'},
  {id: 'rectangle', en: 'Rectangle', hi: 'आयत (Rectangle)', clueEn: '4 sides like a school notebook', clueHi: 'किताब जैसा लंबा चौकोर', color: '#3B82F6'},
  {id: 'star', en: 'Star', hi: 'तारा (Star)', clueEn: 'Shines in the night sky', clueHi: 'रात के आसमान में चमकता है', color: '#8B5CF6'},
  {id: 'pentagon', en: 'Pentagon', hi: 'पंचभुज (Pentagon)', clueEn: 'Has 5 neat sides like a little house', clueHi: 'घर जैसा 5 भुजाओं वाला', color: '#06B6D4'},
];

const ShapeSvg: React.FC<{id: ShapeId; color: string; size?: number}> = ({id, color, size = 64}) => (
  <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
    {id === 'circle' && <circle cx="40" cy="40" r="30" fill={color} stroke="#0F172A" strokeWidth="2.5" />}
    {id === 'square' && <rect x="14" y="14" width="52" height="52" rx="4" fill={color} stroke="#0F172A" strokeWidth="2.5" />}
    {id === 'rectangle' && <rect x="8" y="20" width="64" height="40" rx="4" fill={color} stroke="#0F172A" strokeWidth="2.5" />}
    {id === 'triangle' && <polygon points="40,10 70,66 10,66" fill={color} stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />}
    {id === 'star' && (
      <polygon
        points="40,8 49,29 72,31 54,46 60,68 40,56 20,68 26,46 8,31 31,29"
        fill={color}
        stroke="#0F172A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    )}
    {id === 'pentagon' && (
      <polygon points="40,10 70,32 58,68 22,68 10,32" fill={color} stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
    )}
  </svg>
);

export const MatchShapeGame: React.FC<KidsGameCommonProps> = ({
  language,
  costume,
  soundEnabled,
  reduceMotion,
  initialDifficulty = 1,
  topicTag,
  onRecordAttempt,
  onComplete,
  onBack,
}) => {
  const [state, setState] = useState(() => createInitialGameState(initialDifficulty));
  const [seed, setSeed] = useState(1);

  const roundData = useMemo(() => {
    const pool = state.difficulty === 1 ? SHAPES.slice(0, 4) : SHAPES;
    const target = pool[(state.round + seed) % pool.length];
    const choices = [target];
    for (const s of pool) {
      if (choices.length < 4 && s.id !== target.id) choices.push(s);
    }
    const ordered = [...choices].sort((a, b) => a.id.localeCompare(b.id));
    return {target, choices: ordered};
  }, [state.round, state.difficulty, seed]);

  const handlePick = (id: ShapeId) => {
    if (state.feedback === 'correct') return;
    if (id === roundData.target.id) {
      playKidsSound('correct', soundEnabled);
      onRecordAttempt(topicTag, true);
      setState((prev) => applyCorrectStep(prev));
      setTimeout(() => setState((prev) => advanceRoundOrFinish(prev)), 900);
    } else {
      playKidsSound('gentle_try', soundEnabled);
      onRecordAttempt(topicTag, false);
      const hint = language === 'hi' ? roundData.target.clueHi : roundData.target.clueEn;
      setState((prev) => applyMistakeStep(prev, hint));
    }
  };

  const prompt =
    state.difficulty >= 2
      ? language === 'hi'
        ? `आकार पहचानो: "${roundData.target.clueHi}"`
        : `Find the shape: "${roundData.target.clueEn}"!`
      : language === 'hi'
        ? `${roundData.target.hi} पर टैप करो!`
        : `Tap the ${roundData.target.en}!`;

  return (
    <MiniGameFrame
      title={language === 'hi' ? 'आकार मिलाओ' : 'Match the Shape'}
      prompt={prompt}
      language={language}
      costume={costume}
      reduceMotion={reduceMotion}
      state={state}
      onBack={onBack}
      onReplay={() => {
        setSeed((s) => s + 1);
        setState(createInitialGameState(initialDifficulty));
      }}
      onFinishClaim={() => onComplete(state.starsEarned + 10)}
    >
      <div className="grid grid-cols-2 gap-4">
        {roundData.choices.map((shape) => (
          <button
            key={shape.id}
            type="button"
            onClick={() => handlePick(shape.id)}
            className="rounded-3xl border-2 border-indigo-200 bg-indigo-50/50 hover:bg-indigo-100/70 p-5 flex flex-col items-center gap-3 active:scale-95 transition-transform cursor-pointer"
          >
            <ShapeSvg id={shape.id} color={shape.color} size={74} />
            <span className="text-base font-extrabold text-slate-800">
              {language === 'hi' ? shape.hi : shape.en}
            </span>
          </button>
        ))}
      </div>
    </MiniGameFrame>
  );
};

/* ============================================================================
 * 10. BUILD THE CLOCK
 * ========================================================================== */
export const BuildClockGame: React.FC<KidsGameCommonProps> = ({
  language,
  costume,
  soundEnabled,
  reduceMotion,
  initialDifficulty = 1,
  topicTag,
  onRecordAttempt,
  onComplete,
  onBack,
}) => {
  const [state, setState] = useState(() => createInitialGameState(initialDifficulty));
  const [seed, setSeed] = useState(1);

  const roundData = useMemo(() => {
    const hour = 1 + ((state.round * 2 + seed) % 12);
    const minute =
      state.difficulty === 1
        ? 0
        : state.difficulty === 2
          ? state.round % 2 === 0
            ? 30
            : 0
          : [0, 15, 30, 45][(state.round + seed) % 4];
    return {hour, minute};
  }, [state.round, state.difficulty, seed]);

  const [setHour, setSetHour] = useState(12);
  const [setMin, setSetMin] = useState(0);

  React.useEffect(() => {
    setSetHour(12);
    setSetMin(0);
  }, [state.round, seed]);

  const handleCheck = () => {
    if (state.feedback === 'correct') return;
    if (setHour === roundData.hour && setMin === roundData.minute) {
      playKidsSound('correct', soundEnabled);
      onRecordAttempt(topicTag, true);
      setState((prev) => applyCorrectStep(prev));
      setTimeout(() => setState((prev) => advanceRoundOrFinish(prev)), 950);
    } else {
      playKidsSound('gentle_try', soundEnabled);
      onRecordAttempt(topicTag, false);
      const hint =
        language === 'hi'
          ? `छोटी सुई ${roundData.hour} पर और बड़ी सुई ${roundData.minute === 0 ? '12' : roundData.minute / 5} पर होनी चाहिए!`
          : `Short hand points near ${roundData.hour}, long hand points to ${roundData.minute === 0 ? 12 : roundData.minute / 5}!`;
      setState((prev) => applyMistakeStep(prev, hint));
    }
  };

  const formattedTarget = `${roundData.hour}:${String(roundData.minute).padStart(2, '0')}`;
  const formattedCurrent = `${setHour}:${String(setMin).padStart(2, '0')}`;
  const hourAngle = ((setHour % 12) + setMin / 60) * 30;
  const minAngle = setMin * 6;

  return (
    <MiniGameFrame
      title={language === 'hi' ? 'घड़ी बनाओ' : 'Build the Clock'}
      prompt={
        language === 'hi'
          ? `घड़ी में ${formattedTarget} बजाओ!`
          : language === 'hinglish'
            ? `Clock mein ${formattedTarget} bajao!`
            : `Set the clock hands to ${formattedTarget}!`
      }
      language={language}
      costume={costume}
      reduceMotion={reduceMotion}
      state={state}
      onBack={onBack}
      onReplay={() => {
        setSeed((s) => s + 1);
        setState(createInitialGameState(initialDifficulty));
      }}
      onFinishClaim={() => onComplete(state.starsEarned + 10)}
    >
      <div className="flex flex-col items-center space-y-5">
        <p className="text-3xl sm:text-4xl font-extrabold text-sky-900 tabular-nums">
          {language === 'hi' ? 'लक्ष्य समय:' : 'Target Time:'}{' '}
          <span className="text-amber-600">{formattedTarget}</span>
        </p>

        {/* Interactive SVG Analog Clock */}
        <svg width="210" height="210" viewBox="0 0 200 200" aria-label={`Clock showing ${formattedCurrent}`}>
          <circle cx="100" cy="100" r="92" fill="#FFFBEB" stroke="#0EA5E9" strokeWidth="8" />
          {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num, idx) => {
            const rad = ((idx * 30 - 90) * Math.PI) / 180;
            const x = 100 + Math.cos(rad) * 70;
            const y = 100 + Math.sin(rad) * 70 + 6;
            return (
              <text key={num} x={x} y={y} textAnchor="middle" fontSize="16" fontWeight="800" fill="#0F172A">
                {num}
              </text>
            );
          })}
          {/* Minute hand */}
          <line
            x1="100"
            y1="100"
            x2={100 + Math.sin((minAngle * Math.PI) / 180) * 60}
            y2={100 - Math.cos((minAngle * Math.PI) / 180) * 60}
            stroke="#0284C7"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Hour hand */}
          <line
            x1="100"
            y1="100"
            x2={100 + Math.sin((hourAngle * Math.PI) / 180) * 42}
            y2={100 - Math.cos((hourAngle * Math.PI) / 180) * 42}
            stroke="#EA580C"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="100" cy="100" r="6" fill="#0F172A" />
        </svg>

        <p className="text-lg font-extrabold text-slate-700 tabular-nums">
          {language === 'hi' ? 'तुम्हारी घड़ी:' : 'Your Clock:'} {formattedCurrent}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              playKidsSound('tap', soundEnabled);
              setSetHour((h) => (h === 12 ? 1 : h + 1));
            }}
            className="rounded-2xl border-2 border-orange-300 bg-orange-50 hover:bg-orange-100 px-5 py-3 text-base font-extrabold text-orange-950 cursor-pointer"
          >
            +1 {language === 'hi' ? 'घंटा' : 'Hour'}
          </button>
          <button
            type="button"
            onClick={() => {
              playKidsSound('tap', soundEnabled);
              setSetMin((m) => (m + 15) % 60);
            }}
            className="rounded-2xl border-2 border-sky-300 bg-sky-50 hover:bg-sky-100 px-5 py-3 text-base font-extrabold text-sky-950 cursor-pointer"
          >
            +15 {language === 'hi' ? 'मिनट' : 'Min'}
          </button>
          <button
            type="button"
            onClick={handleCheck}
            className="rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 px-7 py-3 text-base font-extrabold text-white hover:bg-emerald-600 cursor-pointer"
          >
            {language === 'hi' ? 'जाँचें!' : 'Check Time!'}
          </button>
        </div>
      </div>
    </MiniGameFrame>
  );
};

/* ============================================================================
 * 11. COIN SHOP (Buy toys & give change with ₹1, ₹2, ₹5, ₹10)
 * ========================================================================== */
const SHOP_ITEMS = [
  {en: 'Paper Kite', hi: 'रंगीन पतंग'},
  {en: 'Sweet Mango', hi: 'मीठा आम'},
  {en: 'Toy Car', hi: 'खिलौना कार'},
  {en: 'Colour Pencils', hi: 'रंगीन पेंसिल'},
  {en: 'Laddoo Box', hi: 'लड्डू का डिब्बा'},
];

export const CoinShopGame: React.FC<KidsGameCommonProps> = ({
  language,
  costume,
  soundEnabled,
  reduceMotion,
  initialDifficulty = 1,
  topicTag,
  onRecordAttempt,
  onComplete,
  onBack,
}) => {
  const [state, setState] = useState(() => createInitialGameState(initialDifficulty));
  const [seed, setSeed] = useState(1);
  const [coins, setCoins] = useState<number[]>([]);

  const roundData = useMemo(() => {
    const item = SHOP_ITEMS[(state.round + seed) % SHOP_ITEMS.length];
    const isChangeMode = state.difficulty === 3;
    const price =
      state.difficulty === 1
        ? [3, 4, 6, 7, 8][(state.round + seed) % 5]
        : state.difficulty === 2
          ? [12, 14, 16, 17, 19][(state.round + seed) % 5]
          : [12, 13, 15, 16, 14][(state.round + seed) % 5];
    const paid = 20;
    const targetAmount = isChangeMode ? paid - price : price;
    return {item, price, paid, isChangeMode, targetAmount};
  }, [state.round, state.difficulty, seed]);

  React.useEffect(() => {
    setCoins([]);
  }, [state.round, seed]);

  const traySum = coins.reduce((a, b) => a + b, 0);

  const handleAddCoin = (val: number) => {
    if (traySum + val > 40) return;
    playKidsSound('pop', soundEnabled);
    setCoins((prev) => [...prev, val]);
  };

  const handlePay = () => {
    if (state.feedback === 'correct') return;
    if (traySum === roundData.targetAmount) {
      playKidsSound('correct', soundEnabled);
      onRecordAttempt(topicTag, true);
      setState((prev) => applyCorrectStep(prev));
      setTimeout(() => setState((prev) => advanceRoundOrFinish(prev)), 950);
    } else {
      playKidsSound('gentle_try', soundEnabled);
      onRecordAttempt(topicTag, false);
      const diff = roundData.targetAmount - traySum;
      const hint =
        diff > 0
          ? language === 'hi'
            ? `अभी ₹${diff} और चाहिए! एक और सिक्का रखो।`
            : `You need ₹${diff} more! Tap another coin.`
          : language === 'hi'
            ? `₹${Math.abs(diff)} ज़्यादा हो गए! ट्रे खाली करके फिर से गिनो।`
            : `That is ₹${Math.abs(diff)} extra! Clear tray and try again.`;
      setState((prev) => applyMistakeStep(prev, hint));
    }
  };

  const itemName = language === 'hi' ? roundData.item.hi : roundData.item.en;
  const prompt = roundData.isChangeMode
    ? language === 'hi'
      ? `${itemName} की कीमत ₹${roundData.price} है। ग्राहक ने ₹${roundData.paid} दिए। कितने रुपये वापस (Change) दोगे?`
      : `The ${itemName} costs ₹${roundData.price}. Customer gave ₹${roundData.paid}. Put the exact change on the tray!`
    : language === 'hi'
      ? `${itemName} खरीदने के लिए ठीक ₹${roundData.price} के सिक्के रखो!`
      : `Tap ₹ coins to pay exactly ₹${roundData.price} for the ${itemName}!`;

  return (
    <MiniGameFrame
      title={language === 'hi' ? 'सिक्कों की दुकान' : 'Coin Bazaar'}
      prompt={prompt}
      language={language}
      costume={costume}
      reduceMotion={reduceMotion}
      state={state}
      onBack={onBack}
      onReplay={() => {
        setSeed((s) => s + 1);
        setState(createInitialGameState(initialDifficulty));
      }}
      onFinishClaim={() => onComplete(state.starsEarned + 10)}
    >
      <div className="space-y-5">
        <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-4 flex items-center justify-between flex-wrap gap-3">
          <div>
            <p className="text-xs font-bold text-amber-800">
              {roundData.isChangeMode
                ? language === 'hi'
                  ? `कीमत ₹${roundData.price} · मिले ₹${roundData.paid}`
                  : `Price ₹${roundData.price} · Paid ₹${roundData.paid}`
                : itemName}
            </p>
            <p className="text-3xl font-extrabold text-amber-950 tabular-nums">
              {roundData.isChangeMode ? 'Change = ?' : `₹${roundData.price}`}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-slate-500">
              {language === 'hi' ? 'तुम्हारी ट्रे में:' : 'In your tray:'}
            </p>
            <p className="text-3xl font-extrabold text-emerald-700 tabular-nums">₹{traySum}</p>
          </div>
        </div>

        {/* Selected Coins */}
        <div className="min-h-[60px] rounded-2xl bg-slate-50 border-2 border-dashed border-slate-300 p-3 flex flex-wrap items-center justify-center gap-2">
          {coins.length === 0 ? (
            <span className="text-sm font-bold text-slate-400">
              {language === 'hi' ? 'नीचे से सिक्के चुनें' : 'Tap coins below to add them here'}
            </span>
          ) : (
            coins.map((c, i) => (
              <span
                key={i}
                className="w-11 h-11 rounded-full bg-amber-300 border-2 border-amber-600 text-amber-950 text-sm font-extrabold flex items-center justify-center tabular-nums"
              >
                ₹{c}
              </span>
            ))
          )}
        </div>

        {/* Coin Buttons */}
        <div className="grid grid-cols-4 gap-3">
          {[1, 2, 5, 10].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => handleAddCoin(val)}
              className="rounded-full aspect-square max-w-[84px] mx-auto w-full bg-amber-400 border-4 border-amber-600 text-amber-950 text-2xl font-extrabold shadow-sm hover:bg-amber-300 active:scale-95 transition-transform tabular-nums cursor-pointer"
            >
              ₹{val}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setCoins([])}
            className="rounded-2xl border-2 border-slate-300 bg-white px-5 py-3 text-sm font-extrabold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {language === 'hi' ? 'साफ़ करें' : 'Clear Tray'}
          </button>
          <button
            type="button"
            onClick={handlePay}
            className="rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 px-8 py-3 text-base font-extrabold text-white hover:bg-emerald-600 cursor-pointer"
          >
            {language === 'hi' ? 'पैसे दें!' : 'Pay Now!'}
          </button>
        </div>
      </div>
    </MiniGameFrame>
  );
};

/* ============================================================================
 * 12. FIX THE PATTERN
 * ========================================================================== */
export const FixPatternGame: React.FC<KidsGameCommonProps> = ({
  language,
  costume,
  soundEnabled,
  reduceMotion,
  initialDifficulty = 1,
  topicTag,
  onRecordAttempt,
  onComplete,
  onBack,
}) => {
  const [state, setState] = useState(() => createInitialGameState(initialDifficulty));
  const [seed, setSeed] = useState(1);

  const roundData = useMemo(() => {
    if (state.difficulty === 1) {
      const pairs: Array<[ShapeId, ShapeId]> = [
        ['circle', 'square'],
        ['triangle', 'star'],
        ['circle', 'triangle'],
        ['square', 'pentagon'],
      ];
      const [a, b] = pairs[(state.round + seed) % pairs.length];
      return {
        kind: 'shape' as const,
        seq: [a, b, a, b, a],
        answer: b,
        options: ['circle', 'square', 'triangle', 'star', 'pentagon'].slice(0, 4).includes(b)
          ? (['circle', 'square', 'triangle', 'star'] as ShapeId[])
          : (['circle', 'square', 'triangle', b] as ShapeId[]),
      };
    }
    const step = state.difficulty === 2 ? [2, 3, 5][(state.round + seed) % 3] : [4, 6, 10][(state.round + seed) % 3];
    const start = state.difficulty === 2 ? step : 2 + ((state.round + seed) % 5);
    const seq = [start, start + step, start + step * 2, start + step * 3];
    const answer = start + step * 4;
    const opts = Array.from(new Set([answer, answer + step, answer - 1, answer + 2])).sort(
      (x, y) => x - y
    );
    return {kind: 'number' as const, seq, step, answer, options: opts};
  }, [state.round, state.difficulty, seed]);

  const handleChoose = (val: string | number) => {
    if (state.feedback === 'correct') return;
    if (val === roundData.answer) {
      playKidsSound('correct', soundEnabled);
      onRecordAttempt(topicTag, true);
      setState((prev) => applyCorrectStep(prev));
      setTimeout(() => setState((prev) => advanceRoundOrFinish(prev)), 900);
    } else {
      playKidsSound('gentle_try', soundEnabled);
      onRecordAttempt(topicTag, false);
      const hint =
        roundData.kind === 'shape'
          ? language === 'hi'
            ? 'पैटर्न को ज़ोर से पढ़ो: एक के बाद दूसरा फिर पहला...'
            : 'Say the pattern out loud in rhythm — what comes right next?'
          : language === 'hi'
            ? `हर बार ${roundData.step} जुड़ रहा है! आखिरी संख्या में ${roundData.step} जोड़ो।`
            : `It jumps by +${roundData.step} each time! Add ${roundData.step} to the last number.`;
      setState((prev) => applyMistakeStep(prev, hint));
    }
  };

  return (
    <MiniGameFrame
      title={language === 'hi' ? 'पैटर्न पूरा करो' : 'Fix the Pattern'}
      prompt={
        language === 'hi'
          ? 'ट्रेन के आखिरी डिब्बे में क्या आएगा? चुनकर पैटर्न पूरा करो!'
          : language === 'hinglish'
            ? 'Train ke last dabbe mein kya aayega? Pattern poora karo!'
            : 'What comes next in the pattern train? Tap the missing piece!'
      }
      language={language}
      costume={costume}
      reduceMotion={reduceMotion}
      state={state}
      onBack={onBack}
      onReplay={() => {
        setSeed((s) => s + 1);
        setState(createInitialGameState(initialDifficulty));
      }}
      onFinishClaim={() => onComplete(state.starsEarned + 10)}
    >
      <div className="space-y-6">
        {/* Pattern Train */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 bg-violet-50 border-2 border-violet-200 rounded-3xl p-4">
          {roundData.kind === 'shape'
            ? roundData.seq.map((sId, idx) => {
                const shape = SHAPES.find((s) => s.id === sId) || SHAPES[0];
                return (
                  <div
                    key={idx}
                    className="w-16 h-16 rounded-2xl bg-white border-2 border-violet-300 flex items-center justify-center"
                  >
                    <ShapeSvg id={shape.id} color={shape.color} size={44} />
                  </div>
                );
              })
            : roundData.seq.map((num, idx) => (
                <div
                  key={idx}
                  className="w-16 h-16 rounded-2xl bg-white border-2 border-violet-300 flex items-center justify-center text-2xl font-extrabold text-violet-950 tabular-nums"
                >
                  {num}
                </div>
              ))}

          <div className="w-16 h-16 rounded-2xl bg-amber-100 border-3 border-dashed border-amber-500 flex items-center justify-center text-3xl font-extrabold text-amber-700">
            ?
          </div>
        </div>

        {/* Options */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {roundData.kind === 'shape'
            ? roundData.options.map((sId) => {
                const shape = SHAPES.find((s) => s.id === sId) || SHAPES[0];
                return (
                  <button
                    key={sId}
                    type="button"
                    onClick={() => handleChoose(sId)}
                    className="rounded-2xl border-2 border-violet-300 bg-white hover:bg-violet-50 py-4 flex items-center justify-center active:scale-95 cursor-pointer"
                  >
                    <ShapeSvg id={shape.id} color={shape.color} size={48} />
                  </button>
                );
              })
            : roundData.options.map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => handleChoose(num)}
                  className="rounded-2xl border-2 border-violet-300 bg-violet-50 hover:bg-violet-100 py-4 text-3xl font-extrabold text-slate-900 tabular-nums active:scale-95 cursor-pointer"
                >
                  {num}
                </button>
              ))}
        </div>
      </div>
    </MiniGameFrame>
  );
};

/* ============================================================================
 * UNIFIED MINI-GAME ROUTER (renders any of the 12 reusable mini-games)
 * ========================================================================== */
interface KidsMiniGameRouterProps extends KidsGameCommonProps {
  gameId: KidsMiniGameId;
}

export const KidsMiniGameRouter: React.FC<KidsMiniGameRouterProps> = ({gameId, ...rest}) => {
  switch (gameId) {
    case 'count_tap':
      return <CountAndTapGame {...rest} />;
    case 'balloon_pop':
      return <BalloonPopGame {...rest} />;
    case 'catch_fruits':
      return <CatchFruitsGame {...rest} />;
    case 'frog_jump':
      return <FrogJumpGame {...rest} />;
    case 'object_tables':
      return <ObjectTablesGame {...rest} />;
    case 'share_sweets':
      return <ShareSweetsGame {...rest} />;
    case 'match_shape':
      return <MatchShapeGame {...rest} />;
    case 'build_clock':
      return <BuildClockGame {...rest} />;
    case 'coin_shop':
      return <CoinShopGame {...rest} />;
    case 'fix_pattern':
      return <FixPatternGame {...rest} />;
    case 'true_false_rocket':
      return <TrueFalseRocketGame {...rest} />;
    case 'place_value_drag':
      return <PlaceValueDragGame {...rest} />;
  }
};

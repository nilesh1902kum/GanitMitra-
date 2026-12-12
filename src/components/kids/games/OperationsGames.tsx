import React, {useMemo, useState} from 'react';
import {KidsObjectIcon, KidsObjectKind, VoiceAnswerButton} from '../KidsVisuals';
import {parseSpokenNumber, playKidsSound} from '../../../utils/kidsSound';
import {
  advanceRoundOrFinish,
  applyCorrectStep,
  applyMistakeStep,
  createInitialGameState,
  KidsGameCommonProps,
  MiniGameFrame,
} from './gameTypes';

function makeOptions(answer: number, minVal = 1): number[] {
  const set = new Set<number>([answer]);
  const deltas = [-4, -2, -1, 1, 2, 3, 4, 5];
  let i = 0;
  while (set.size < 4 && i < 20) {
    const val = answer + deltas[(i + answer) % deltas.length];
    if (val >= minVal) set.add(val);
    i++;
  }
  return Array.from(set).sort((a, b) => a - b);
}

/* ============================================================================
 * 5. TABLES AS ROWS OF OBJECTS (Multiplication)
 * ========================================================================== */
export const ObjectTablesGame: React.FC<KidsGameCommonProps> = ({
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
    const tables =
      state.difficulty === 1 ? [2, 3, 5] : state.difficulty === 2 ? [3, 4, 5, 10] : [4, 6, 7, 8, 9];
    const perRow = tables[(state.round + seed) % tables.length];
    const rows = state.difficulty === 1 ? 2 + ((state.round + seed) % 3) : 2 + ((state.round * 2 + seed) % 4);
    const total = rows * perRow;
    const kind: KidsObjectKind = state.round % 2 === 0 ? 'laddoo' : 'mango';
    return {rows, perRow, total, kind, options: makeOptions(total, 2)};
  }, [state.round, state.difficulty, seed]);

  const handleChoose = (val: number) => {
    if (state.feedback === 'correct') return;
    if (val === roundData.total) {
      playKidsSound('correct', soundEnabled);
      onRecordAttempt(topicTag, true);
      setState((prev) => applyCorrectStep(prev));
      setTimeout(() => setState((prev) => advanceRoundOrFinish(prev)), 950);
    } else {
      playKidsSound('gentle_try', soundEnabled);
      onRecordAttempt(topicTag, false);
      const hint =
        language === 'hi'
          ? `हर कतार में ${roundData.perRow} हैं, और ${roundData.rows} कतारें हैं। एक-एक कतार जोड़कर गिनो!`
          : `Each row has ${roundData.perRow}, and there are ${roundData.rows} rows. Skip-count by ${roundData.perRow}!`;
      setState((prev) => applyMistakeStep(prev, hint));
    }
  };

  const prompt =
    language === 'hi'
      ? `${roundData.rows} कतारें, हर कतार में ${roundData.perRow} लड्डू! कुल कितने हुए? (${roundData.rows} × ${roundData.perRow})`
      : language === 'hinglish'
        ? `${roundData.rows} rows, har row mein ${roundData.perRow}! Total kitne hain? (${roundData.rows} × ${roundData.perRow})`
        : `${roundData.rows} rows of ${roundData.perRow}! How many in all? (${roundData.rows} × ${roundData.perRow})`;

  return (
    <MiniGameFrame
      title={language === 'hi' ? 'पहाड़े की कतार (गुणा)' : 'Fruit Rows (Tables)'}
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
        <div className="text-center text-2xl sm:text-3xl font-extrabold text-amber-900 tabular-nums">
          {roundData.rows} × {roundData.perRow} = ?
        </div>

        {/* Neat Visual Rows */}
        <div className="space-y-2.5 bg-amber-50/70 border-2 border-amber-200 rounded-2xl p-4">
          {Array.from({length: roundData.rows}).map((_, rIdx) => (
            <div
              key={rIdx}
              className="flex items-center justify-center gap-2 bg-white rounded-xl py-2 px-3 border border-amber-200"
            >
              <span className="text-xs font-extrabold text-amber-700 w-10 tabular-nums">
                #{rIdx + 1}
              </span>
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {Array.from({length: roundData.perRow}).map((_, cIdx) => (
                  <KidsObjectIcon key={cIdx} kind={roundData.kind} size={30} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end">
          <VoiceAnswerButton
            language={language}
            onResult={(txt) => {
              const n = parseSpokenNumber(txt);
              if (n !== null) handleChoose(n);
            }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {roundData.options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => handleChoose(opt)}
              className="rounded-2xl border-2 border-yellow-300 bg-yellow-50 hover:bg-yellow-100 py-4 text-3xl font-extrabold text-slate-900 tabular-nums active:scale-95 cursor-pointer"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </MiniGameFrame>
  );
};

/* ============================================================================
 * 6. SHARING SWEETS INTO PLATES (Division)
 * ========================================================================== */
export const ShareSweetsGame: React.FC<KidsGameCommonProps> = ({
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
    const plates = state.difficulty === 1 ? 2 : state.difficulty === 2 ? 3 : 4;
    const each =
      state.difficulty === 1
        ? 2 + ((state.round + seed) % 3)
        : state.difficulty === 2
          ? 2 + ((state.round + seed) % 4)
          : 3 + ((state.round + seed) % 4);
    const total = plates * each;
    return {plates, each, total};
  }, [state.round, state.difficulty, seed]);

  const [plateCounts, setPlateCounts] = useState<number[]>(() => Array(roundData.plates).fill(0));

  React.useEffect(() => {
    setPlateCounts(Array(roundData.plates).fill(0));
  }, [roundData.plates, state.round, seed]);

  const distributed = plateCounts.reduce((a, b) => a + b, 0);
  const remaining = roundData.total - distributed;

  const handleDealToPlate = (idx: number) => {
    if (remaining <= 0 || state.feedback === 'correct') return;
    playKidsSound('pop', soundEnabled);
    setPlateCounts((prev) => prev.map((c, i) => (i === idx ? c + 1 : c)));
  };

  const handleRemoveFromPlate = (idx: number) => {
    if (plateCounts[idx] <= 0 || state.feedback === 'correct') return;
    playKidsSound('tap', soundEnabled);
    setPlateCounts((prev) => prev.map((c, i) => (i === idx ? c - 1 : c)));
  };

  const handleCheck = () => {
    if (state.feedback === 'correct') return;
    const isFair =
      remaining === 0 && plateCounts.every((c) => c === roundData.each);
    if (isFair) {
      playKidsSound('correct', soundEnabled);
      onRecordAttempt(topicTag, true);
      setState((prev) => applyCorrectStep(prev));
      setTimeout(() => setState((prev) => advanceRoundOrFinish(prev)), 1000);
    } else {
      playKidsSound('gentle_try', soundEnabled);
      onRecordAttempt(topicTag, false);
      const hint =
        remaining > 0
          ? language === 'hi'
            ? `अभी ${remaining} लड्डू बचे हैं! हर प्लेट में एक-एक करके बाँटो।`
            : `${remaining} laddoos left! Give 1 to each plate in turns.`
          : language === 'hi'
            ? 'हर प्लेट में बराबर लड्डू होने चाहिए! किसी बड़ी प्लेट से 1 कम करके छोटी में रखो।'
            : 'Every plate must have the exact same number of laddoos!';
      setState((prev) => applyMistakeStep(prev, hint));
    }
  };

  const prompt =
    language === 'hi'
      ? `मीना के पास ${roundData.total} लड्डू हैं। इन्हें ${roundData.plates} प्लेटों में बराबर बाँटो! (${roundData.total} ÷ ${roundData.plates})`
      : language === 'hinglish'
        ? `Meena ke paas ${roundData.total} laddoo hain. ${roundData.plates} plates mein equal baanto! (${roundData.total} ÷ ${roundData.plates})`
        : `Meena has ${roundData.total} laddoos. Tap each plate to share them equally! (${roundData.total} ÷ ${roundData.plates})`;

  return (
    <MiniGameFrame
      title={language === 'hi' ? 'लड्डू बाँटो (भाग)' : 'Share Laddoos (÷)'}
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
        {/* Sweet Box Remaining */}
        <div className="rounded-2xl bg-rose-50 border-2 border-rose-200 p-4 text-center space-y-2">
          <p className="text-sm font-extrabold text-rose-900 tabular-nums">
            {language === 'hi'
              ? `डिब्बे में बचे लड्डू: ${remaining}`
              : `Laddoos left in box: ${remaining}`}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-1.5 min-h-[36px]">
            {Array.from({length: remaining}).map((_, i) => (
              <KidsObjectIcon key={i} kind="laddoo" size={30} />
            ))}
          </div>
        </div>

        {/* Interactive Plates */}
        <div className={`grid gap-4 ${roundData.plates === 2 ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4'}`}>
          {plateCounts.map((count, idx) => (
            <div
              key={idx}
              className="rounded-3xl border-3 border-amber-300 bg-amber-50/70 p-4 flex flex-col items-center gap-3"
            >
              <button
                type="button"
                onClick={() => handleDealToPlate(idx)}
                className="w-full min-h-[96px] rounded-full bg-white border-4 border-amber-200 flex flex-wrap items-center justify-center gap-1 p-3 hover:border-amber-400 active:scale-95 transition-transform cursor-pointer"
              >
                {count === 0 ? (
                  <span className="text-xs font-bold text-slate-400">
                    {language === 'hi' ? '+ यहाँ रखो' : '+ Tap to add'}
                  </span>
                ) : (
                  Array.from({length: count}).map((_, i) => (
                    <KidsObjectIcon key={i} kind="laddoo" size={26} />
                  ))
                )}
              </button>
              <div className="flex items-center gap-3">
                <span className="text-xl font-extrabold text-slate-900 tabular-nums">{count}</span>
                {count > 0 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveFromPlate(idx)}
                    className="rounded-xl bg-white border border-slate-300 px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                  >
                    −1
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleCheck}
            className="rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 px-8 py-3.5 text-lg font-extrabold text-white hover:bg-emerald-600 cursor-pointer"
          >
            {language === 'hi' ? 'बराबर बँट गया? जाँचें!' : 'Check Fair Sharing!'}
          </button>
        </div>
      </div>
    </MiniGameFrame>
  );
};

/* ============================================================================
 * 7. TRUE / FALSE ROCKET
 * ========================================================================== */
export const TrueFalseRocketGame: React.FC<KidsGameCommonProps> = ({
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
    const isTrue = (state.round + seed) % 2 === 1;
    const a =
      state.difficulty === 1
        ? 2 + ((state.round * 2 + seed) % 6)
        : state.difficulty === 2
          ? 6 + ((state.round * 3 + seed) % 10)
          : 12 + ((state.round * 4 + seed) % 15);
    const b =
      state.difficulty === 1
        ? 1 + ((state.round + seed) % 5)
        : state.difficulty === 2
          ? 3 + ((state.round * 2 + seed) % 8)
          : 4 + ((state.round * 3 + seed) % 10);
    const realSum = a + b;
    const shownSum = isTrue ? realSum : realSum + (state.round % 2 === 0 ? 2 : -1);
    return {a, b, realSum, shownSum, isTrue};
  }, [state.round, state.difficulty, seed]);

  const handlePick = (ans: boolean) => {
    if (state.feedback === 'correct') return;
    if (ans === roundData.isTrue) {
      playKidsSound('correct', soundEnabled);
      onRecordAttempt(topicTag, true);
      setState((prev) => applyCorrectStep(prev));
      setTimeout(() => setState((prev) => advanceRoundOrFinish(prev)), 950);
    } else {
      playKidsSound('gentle_try', soundEnabled);
      onRecordAttempt(topicTag, false);
      const hint =
        language === 'hi'
          ? `${roundData.a} + ${roundData.b} को फिर से आराम से जोड़कर देखो!`
          : `Add ${roundData.a} + ${roundData.b} slowly! Does it really equal ${roundData.shownSum}?`;
      setState((prev) => applyMistakeStep(prev, hint));
    }
  };

  const fuelPercent = Math.min(100, (state.round - 1) * 20 + (state.feedback === 'correct' ? 20 : 0));

  return (
    <MiniGameFrame
      title={language === 'hi' ? 'सच या झूठ रॉकेट' : 'True / False Rocket'}
      prompt={
        language === 'hi'
          ? 'क्या यह सवाल सही है? रॉकेट में ईंधन भरो!'
          : language === 'hinglish'
            ? 'Kya yeh maths fact sahi hai? Rocket fuel bharo!'
            : 'Is this maths sentence TRUE or FALSE? Fuel the rocket!'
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
      <div className="space-y-6 text-center">
        {/* Rocket & Fuel Bar */}
        <div className="flex flex-col items-center gap-3 bg-indigo-950 text-white rounded-3xl p-6">
          <div className={`${state.feedback === 'correct' && !reduceMotion ? 'kids-hop' : ''}`}>
            <svg width="72" height="72" viewBox="0 0 80 80" aria-hidden="true">
              <path d="M40 8 C54 22, 56 42, 52 56 L28 56 C24 42, 26 22, 40 8 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
              <circle cx="40" cy="34" r="8" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
              <path d="M28 46 L16 58 L28 56 Z" fill="#EF4444" />
              <path d="M52 46 L64 58 L52 56 Z" fill="#EF4444" />
              <path d="M34 56 L40 72 L46 56 Z" fill="#F59E0B" />
            </svg>
          </div>
          <p className="text-4xl sm:text-5xl font-extrabold tracking-wide tabular-nums text-amber-300">
            {roundData.a} + {roundData.b} = {roundData.shownSum}
          </p>
          <div className="w-full max-w-xs h-3 rounded-full bg-indigo-800 overflow-hidden">
            <div
              className="h-full bg-emerald-400 transition-all duration-300"
              style={{width: `${fuelPercent}%`}}
            />
          </div>
          <p className="text-xs font-bold text-indigo-200 tabular-nums">
            {language === 'hi' ? `ईंधन: ${fuelPercent}%` : `Rocket Fuel: ${fuelPercent}%`}
          </p>
        </div>

        {/* Big True / False Buttons (non-hue-only: explicit thumbs + text) */}
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => handlePick(true)}
            className="rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 py-5 text-2xl font-extrabold text-white hover:bg-emerald-600 active:translate-y-0.5 cursor-pointer"
          >
            ✓ {language === 'hi' ? 'सही (TRUE)' : 'TRUE'}
          </button>
          <button
            type="button"
            onClick={() => handlePick(false)}
            className="rounded-2xl bg-amber-500 border-b-4 border-amber-700 py-5 text-2xl font-extrabold text-white hover:bg-amber-600 active:translate-y-0.5 cursor-pointer"
          >
            ✗ {language === 'hi' ? 'गलत (FALSE)' : 'FALSE'}
          </button>
        </div>
      </div>
    </MiniGameFrame>
  );
};

/* ============================================================================
 * 8. DRAG / PLACE DIGITS INTO HUNDREDS - TENS - ONES HOUSE
 * ========================================================================== */
export const PlaceValueDragGame: React.FC<KidsGameCommonProps> = ({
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
    const h = state.difficulty === 1 ? 0 : 1 + ((state.round + seed) % 4);
    const t = 1 + ((state.round * 2 + seed) % 8);
    const o = 1 + ((state.round * 3 + seed) % 8);
    const number = h * 100 + t * 10 + o;
    const digitPool = Array.from(new Set([h, t, o, (t + 2) % 9 + 1, (o + 3) % 9])).sort(
      (a, b) => a - b
    );
    return {h, t, o, number, digitPool};
  }, [state.round, state.difficulty, seed]);

  const [selectedDigit, setSelectedDigit] = useState<number | null>(null);
  const [slots, setSlots] = useState<{h: number | null; t: number | null; o: number | null}>({
    h: null,
    t: null,
    o: null,
  });

  React.useEffect(() => {
    setSelectedDigit(null);
    setSlots({h: roundData.h === 0 ? 0 : null, t: null, o: null});
  }, [roundData.number, roundData.h]);

  const placeInSlot = (slotKey: 'h' | 't' | 'o') => {
    if (selectedDigit === null) return;
    playKidsSound('tap', soundEnabled);
    setSlots((prev) => ({...prev, [slotKey]: selectedDigit}));
    setSelectedDigit(null);
  };

  const handleCheck = () => {
    if (state.feedback === 'correct') return;
    const hOk = roundData.h === 0 ? true : slots.h === roundData.h;
    const tOk = slots.t === roundData.t;
    const oOk = slots.o === roundData.o;
    if (hOk && tOk && oOk) {
      playKidsSound('correct', soundEnabled);
      onRecordAttempt(topicTag, true);
      setState((prev) => applyCorrectStep(prev));
      setTimeout(() => setState((prev) => advanceRoundOrFinish(prev)), 950);
    } else {
      playKidsSound('gentle_try', soundEnabled);
      onRecordAttempt(topicTag, false);
      const hint =
        roundData.h > 0
          ? language === 'hi'
            ? `${roundData.number} में ${roundData.h} सैकड़ा, ${roundData.t} दहाई और ${roundData.o} इकाई है।`
            : `${roundData.number} has ${roundData.h} Hundreds, ${roundData.t} Tens, and ${roundData.o} Ones!`
          : language === 'hi'
            ? `${roundData.number} में ${roundData.t} दहाई (Tens) और ${roundData.o} इकाई (Ones) हैं।`
            : `${roundData.number} has ${roundData.t} Tens and ${roundData.o} Ones!`;
      setState((prev) => applyMistakeStep(prev, hint));
    }
  };

  return (
    <MiniGameFrame
      title={language === 'hi' ? 'सैकड़ा - दहाई - इकाई घर' : 'Hundreds · Tens · Ones House'}
      prompt={
        language === 'hi'
          ? `संख्या ${roundData.number} के हर अंक को उसके सही कमरे में रखो! पहले अंक चुनो, फिर कमरा छुओ।`
          : language === 'hinglish'
            ? `Number ${roundData.number} ke digits ko sahi room mein rakho! Pehle digit tap karo, phir room.`
            : `Put the digits of ${roundData.number} into the right rooms! Tap a digit, then tap a room.`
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
        <div className="text-center">
          <p className="text-xs font-bold text-slate-500">
            {language === 'hi' ? 'इस संख्या को बनाओ:' : 'Build this number:'}
          </p>
          <p className="text-5xl font-extrabold text-teal-900 tabular-nums">{roundData.number}</p>
        </div>

        {/* H - T - O House Rooms */}
        <div className={`grid gap-3 ${roundData.h > 0 ? 'grid-cols-3' : 'grid-cols-2 max-w-md mx-auto'}`}>
          {roundData.h > 0 && (
            <button
              type="button"
              onClick={() => placeInSlot('h')}
              className="rounded-3xl border-3 border-teal-400 bg-teal-50 p-4 flex flex-col items-center gap-2 hover:bg-teal-100 cursor-pointer"
            >
              <span className="text-xs font-extrabold text-teal-800">
                {language === 'hi' ? 'सैकड़ा (H)' : 'Hundreds (H)'}
              </span>
              <span className="w-16 h-16 rounded-2xl bg-white border-2 border-teal-300 flex items-center justify-center text-3xl font-extrabold text-slate-900 tabular-nums">
                {slots.h ?? '?'}
              </span>
              <div className="flex flex-wrap justify-center gap-1">
                {Array.from({length: slots.h || 0}).map((_, i) => (
                  <span key={i} className="w-5 h-5 rounded bg-teal-500 inline-block" />
                ))}
              </div>
            </button>
          )}

          <button
            type="button"
            onClick={() => placeInSlot('t')}
            className="rounded-3xl border-3 border-amber-400 bg-amber-50 p-4 flex flex-col items-center gap-2 hover:bg-amber-100 cursor-pointer"
          >
            <span className="text-xs font-extrabold text-amber-800">
              {language === 'hi' ? 'दहाई (T)' : 'Tens (T)'}
            </span>
            <span className="w-16 h-16 rounded-2xl bg-white border-2 border-amber-300 flex items-center justify-center text-3xl font-extrabold text-slate-900 tabular-nums">
              {slots.t ?? '?'}
            </span>
            <div className="flex flex-wrap justify-center gap-1">
              {Array.from({length: slots.t || 0}).map((_, i) => (
                <span key={i} className="w-2 h-5 rounded-sm bg-amber-500 inline-block" />
              ))}
            </div>
          </button>

          <button
            type="button"
            onClick={() => placeInSlot('o')}
            className="rounded-3xl border-3 border-pink-400 bg-pink-50 p-4 flex flex-col items-center gap-2 hover:bg-pink-100 cursor-pointer"
          >
            <span className="text-xs font-extrabold text-pink-800">
              {language === 'hi' ? 'इकाई (O)' : 'Ones (O)'}
            </span>
            <span className="w-16 h-16 rounded-2xl bg-white border-2 border-pink-300 flex items-center justify-center text-3xl font-extrabold text-slate-900 tabular-nums">
              {slots.o ?? '?'}
            </span>
            <div className="flex flex-wrap justify-center gap-1">
              {Array.from({length: slots.o || 0}).map((_, i) => (
                <span key={i} className="w-2.5 h-2.5 rounded-full bg-pink-500 inline-block" />
              ))}
            </div>
          </button>
        </div>

        {/* Selectable Digit Tiles */}
        <div className="space-y-2">
          <p className="text-center text-xs font-bold text-slate-500">
            {language === 'hi' ? 'अंक चुनें:' : 'Tap a digit tile:'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {roundData.digitPool.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  playKidsSound('tap', soundEnabled);
                  setSelectedDigit(d);
                }}
                className={`w-14 h-14 rounded-2xl border-2 text-2xl font-extrabold tabular-nums transition-transform cursor-pointer ${
                  selectedDigit === d
                    ? 'bg-teal-600 border-teal-800 text-white scale-110'
                    : 'bg-white border-slate-300 text-slate-900 hover:border-teal-500'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleCheck}
            className="rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 px-8 py-3.5 text-lg font-extrabold text-white hover:bg-emerald-600 cursor-pointer"
          >
            {language === 'hi' ? 'कमरे जाँचें!' : 'Check House!'}
          </button>
        </div>
      </div>
    </MiniGameFrame>
  );
};

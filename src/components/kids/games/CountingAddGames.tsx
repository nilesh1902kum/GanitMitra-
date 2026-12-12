import React, {useMemo, useState} from 'react';
import {KidsObjectIcon, KidsObjectKind, NumberWithObjects, VoiceAnswerButton} from '../KidsVisuals';
import {parseSpokenNumber, playKidsSound} from '../../../utils/kidsSound';
import {speakText} from '../../../utils/speech';
import {
  AdaptiveLevel,
  advanceRoundOrFinish,
  applyCorrectStep,
  applyMistakeStep,
  createInitialGameState,
  KidsGameCommonProps,
  MiniGameFrame,
} from './gameTypes';

function makeOptions(answer: number, minVal: number, maxVal: number): number[] {
  const set = new Set<number>([answer]);
  const offsets = [-3, -2, -1, 1, 2, 3, 4, -4];
  let idx = 0;
  while (set.size < 4 && idx < 20) {
    const candidate = answer + offsets[(idx + answer) % offsets.length];
    if (candidate >= minVal && candidate <= maxVal) {
      set.add(candidate);
    }
    idx++;
  }
  let fallback = minVal;
  while (set.size < 4) {
    set.add(fallback++);
  }
  return Array.from(set).sort((a, b) => a - b);
}

/* ============================================================================
 * 1. COUNT & TAP GAME
 * ========================================================================== */
const COUNT_KINDS: KidsObjectKind[] = ['apple', 'mango', 'banana', 'flower', 'star'];

export const CountAndTapGame: React.FC<KidsGameCommonProps> = ({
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
  const [tappedIndices, setTappedIndices] = useState<number[]>([]);

  const roundData = useMemo(() => {
    const min = state.difficulty === 1 ? 3 : state.difficulty === 2 ? 7 : 11;
    const max = state.difficulty === 1 ? 8 : state.difficulty === 2 ? 14 : 20;
    const target = min + ((state.round * 3 + seed * 5) % (max - min + 1));
    const kind = COUNT_KINDS[(state.round + seed) % COUNT_KINDS.length];
    const options = makeOptions(target, 1, 20);
    return {target, kind, options};
  }, [state.round, state.difficulty, seed]);

  const handleTapItem = (idx: number) => {
    if (tappedIndices.includes(idx) || state.feedback === 'correct') return;
    playKidsSound('tap', soundEnabled);
    const next = [...tappedIndices, idx];
    setTappedIndices(next);
    if (soundEnabled) {
      speakText(String(next.length), language);
    }
  };

  const handleAnswer = (chosen: number) => {
    if (state.feedback === 'correct') return;
    if (chosen === roundData.target) {
      playKidsSound('correct', soundEnabled);
      onRecordAttempt(topicTag, true);
      setState((prev) => applyCorrectStep(prev));
      setTimeout(() => {
        setTappedIndices([]);
        setState((prev) => advanceRoundOrFinish(prev));
      }, 950);
    } else {
      playKidsSound('gentle_try', soundEnabled);
      onRecordAttempt(topicTag, false);
      const hint =
        language === 'hi'
          ? 'हर फल को एक-एक बार छूकर गिनो!'
          : language === 'hinglish'
            ? 'Har fruit ko 1-1 baar tap karke gino!'
            : 'Tap each fruit one by one to count them all!';
      setState((prev) => applyMistakeStep(prev, hint));
    }
  };

  const title = language === 'hi' ? 'गिनो और छुओ' : 'Count & Tap';
  const prompt =
    language === 'hi'
      ? 'हर चीज़ को छूकर गिनो! कुल कितने हैं?'
      : language === 'hinglish'
        ? 'Har fruit ko tap karke gino! Total kitne hain?'
        : 'Tap each fruit to count! How many are there?';

  return (
    <MiniGameFrame
      title={title}
      prompt={prompt}
      language={language}
      costume={costume}
      reduceMotion={reduceMotion}
      state={state}
      onBack={onBack}
      onReplay={() => {
        setTappedIndices([]);
        setSeed((s) => s + 1);
        setState(createInitialGameState(initialDifficulty));
      }}
      onFinishClaim={() => onComplete(state.starsEarned + 10)}
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between text-sm font-bold text-slate-600">
          <span>
            {language === 'hi' ? 'तुमने गिना:' : 'Counted so far:'}{' '}
            <span className="text-xl text-amber-700 font-extrabold tabular-nums">
              {tappedIndices.length}
            </span>
          </span>
          <VoiceAnswerButton
            language={language}
            onResult={(txt) => {
              const num = parseSpokenNumber(txt);
              if (num !== null) handleAnswer(num);
            }}
          />
        </div>

        {/* Touchable Object Grid */}
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 justify-items-center bg-amber-50/70 rounded-2xl p-4 border-2 border-amber-100">
          {Array.from({length: roundData.target}).map((_, idx) => {
            const countNum = tappedIndices.indexOf(idx) + 1;
            const tapped = countNum > 0;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleTapItem(idx)}
                className={`relative w-16 h-16 rounded-2xl border-2 flex items-center justify-center transition-transform cursor-pointer active:scale-95 ${
                  tapped
                    ? 'bg-emerald-100 border-emerald-400 scale-105'
                    : 'bg-white border-amber-200 hover:border-amber-400'
                }`}
              >
                <KidsObjectIcon kind={roundData.kind} size={40} />
                {tapped && (
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-extrabold flex items-center justify-center tabular-nums">
                    {countNum}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Big Answer Choices */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {roundData.options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => handleAnswer(opt)}
              className="rounded-2xl border-2 border-amber-300 bg-amber-50 hover:bg-amber-100 py-4 text-3xl font-extrabold text-slate-900 tabular-nums active:scale-95 transition-transform cursor-pointer"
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
 * 2. BALLOON POP GAME (Number Recognition, Before/After, Comparing)
 * ========================================================================== */
const BALLOON_COLORS = ['#EC4899', '#3B82F6', '#10B981', '#F59E0B', '#8B5CF6'];

export const BalloonPopGame: React.FC<KidsGameCommonProps> = ({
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
  const [popped, setPopped] = useState<number | null>(null);

  const roundData = useMemo(() => {
    const base =
      state.difficulty === 1
        ? 3 + ((state.round * 3 + seed * 2) % 10)
        : state.difficulty === 2
          ? 12 + ((state.round * 5 + seed * 3) % 25)
          : 25 + ((state.round * 7 + seed * 4) % 60);

    if (state.difficulty === 1) {
      return {
        mode: 'count' as const,
        target: base,
        showObjects: base,
        options: makeOptions(base, 1, 15),
        prompt:
          language === 'hi'
            ? `${base} नंबर वाला गुब्बारा फोड़ो!`
            : language === 'hinglish'
              ? `Number ${base} wala balloon pop karo!`
              : `Pop the balloon with number ${base}!`,
        hint:
          language === 'hi'
            ? `ऊपर दिख रहे सेब गिनो और ${base} वाला गुब्बारा ढूँढो।`
            : `Count the apples above and find balloon ${base}.`,
      };
    }

    const askAfter = (state.round + seed) % 2 === 0;
    const answer = askAfter ? base + 1 : base - 1;
    return {
      mode: askAfter ? ('after' as const) : ('before' as const),
      target: answer,
      showObjects: 0,
      options: makeOptions(answer, 1, 99),
      prompt: askAfter
        ? language === 'hi'
          ? `${base} के ठीक बाद कौन-सी संख्या आती है? गुब्बारा फोड़ो!`
          : language === 'hinglish'
            ? `${base} ke theek baad kya aata hai? Balloon pop karo!`
            : `What comes right AFTER ${base}? Pop that balloon!`
        : language === 'hi'
          ? `${base} से ठीक पहले कौन-सी संख्या आती है? गुब्बारा फोड़ो!`
          : language === 'hinglish'
            ? `${base} se theek pehle kya aata hai? Balloon pop karo!`
            : `What comes right BEFORE ${base}? Pop that balloon!`,
      hint: askAfter
        ? language === 'hi'
          ? `${base} से 1 कदम आगे गिनो।`
          : `Count 1 step forward from ${base}.`
        : language === 'hi'
          ? `${base} से 1 कदम पीछे गिनो।`
          : `Count 1 step back from ${base}.`,
    };
  }, [state.round, state.difficulty, seed, language]);

  const handlePop = (val: number) => {
    if (state.feedback === 'correct') return;
    if (val === roundData.target) {
      setPopped(val);
      playKidsSound('pop', soundEnabled);
      onRecordAttempt(topicTag, true);
      setState((prev) => applyCorrectStep(prev));
      setTimeout(() => {
        setPopped(null);
        setState((prev) => advanceRoundOrFinish(prev));
      }, 950);
    } else {
      playKidsSound('gentle_try', soundEnabled);
      onRecordAttempt(topicTag, false);
      setState((prev) => applyMistakeStep(prev, roundData.hint));
    }
  };

  return (
    <MiniGameFrame
      title={language === 'hi' ? 'गुब्बारा फोड़ो' : 'Balloon Pop'}
      prompt={roundData.prompt}
      language={language}
      costume={costume}
      reduceMotion={reduceMotion}
      state={state}
      onBack={onBack}
      onReplay={() => {
        setPopped(null);
        setSeed((s) => s + 1);
        setState(createInitialGameState(initialDifficulty));
      }}
      onFinishClaim={() => onComplete(state.starsEarned + 10)}
    >
      <div className="space-y-6">
        {roundData.showObjects > 0 && (
          <div className="flex justify-center bg-pink-50 rounded-2xl p-4 border border-pink-200">
            <NumberWithObjects value={roundData.showObjects} objectKind="apple" />
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-2">
          {roundData.options.map((opt, idx) => {
            const isPopped = popped === opt;
            const color = BALLOON_COLORS[(idx + state.round) % BALLOON_COLORS.length];
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handlePop(opt)}
                className={`group flex flex-col items-center justify-center p-2 cursor-pointer transition-transform ${
                  !reduceMotion ? 'kids-float' : ''
                } ${isPopped ? 'scale-125 opacity-25' : 'hover:scale-105 active:scale-95'}`}
              >
                <div
                  className="w-24 h-28 rounded-full flex items-center justify-center text-white text-3xl font-extrabold shadow-md tabular-nums border-4 border-white"
                  style={{backgroundColor: color}}
                >
                  {opt}
                </div>
                <div className="w-0.5 h-8 bg-slate-400" />
              </button>
            );
          })}
        </div>
      </div>
    </MiniGameFrame>
  );
};

/* ============================================================================
 * 3. CATCH THE FALLING FRUITS (Addition: putting together)
 * ========================================================================== */
export const CatchFruitsGame: React.FC<KidsGameCommonProps> = ({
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
  const [caughtCount, setCaughtCount] = useState(0);

  const roundData = useMemo(() => {
    const a =
      state.difficulty === 1
        ? 1 + ((state.round + seed) % 5)
        : state.difficulty === 2
          ? 4 + ((state.round * 2 + seed) % 6)
          : 7 + ((state.round * 2 + seed) % 7);
    const b =
      state.difficulty === 1
        ? 1 + ((state.round * 2 + seed) % 4)
        : state.difficulty === 2
          ? 2 + ((state.round + seed * 2) % 6)
          : 4 + ((state.round + seed) % 7);
    const sum = a + b;
    const fruitKind: KidsObjectKind = state.round % 2 === 0 ? 'mango' : 'banana';
    return {a, b, sum, fruitKind, options: makeOptions(sum, 2, 24)};
  }, [state.round, state.difficulty, seed]);

  const handleCatchOne = () => {
    if (caughtCount >= roundData.b) return;
    playKidsSound('pop', soundEnabled);
    setCaughtCount((c) => c + 1);
  };

  const handleChooseSum = (val: number) => {
    if (state.feedback === 'correct') return;
    if (val === roundData.sum) {
      playKidsSound('correct', soundEnabled);
      onRecordAttempt(topicTag, true);
      setState((prev) => applyCorrectStep(prev));
      setTimeout(() => {
        setCaughtCount(0);
        setState((prev) => advanceRoundOrFinish(prev));
      }, 950);
    } else {
      playKidsSound('gentle_try', soundEnabled);
      onRecordAttempt(topicTag, false);
      const hint =
        language === 'hi'
          ? `टोकरी में पहले ${roundData.a} थे और ${roundData.b} और मिले। सबको साथ गिनो!`
          : `There were ${roundData.a} in the basket and ${roundData.b} more fell in. Count all of them together!`;
      setState((prev) => applyMistakeStep(prev, hint));
    }
  };

  const allCaught = caughtCount >= roundData.b;

  const prompt = !allCaught
    ? language === 'hi'
      ? `पेड़ से गिरते ${roundData.b} फल छूकर चिंटू की टोकरी में पकड़ो!`
      : language === 'hinglish'
        ? `Tree se girte ${roundData.b} fruits tap karke basket mein pakdo!`
        : `Tap the ${roundData.b} falling fruits to catch them in Chintu’s basket!`
    : language === 'hi'
      ? `अब टोकरी में कुल कितने फल हैं? (${roundData.a} + ${roundData.b})`
      : language === 'hinglish'
        ? `Ab basket mein total kitne fruits hain? (${roundData.a} + ${roundData.b})`
        : `How many fruits are in the basket now? (${roundData.a} + ${roundData.b})`;

  return (
    <MiniGameFrame
      title={language === 'hi' ? 'फल पकड़ो (जोड़)' : 'Catch the Fruits (+)'}
      prompt={prompt}
      language={language}
      costume={costume}
      reduceMotion={reduceMotion}
      state={state}
      onBack={onBack}
      onReplay={() => {
        setCaughtCount(0);
        setSeed((s) => s + 1);
        setState(createInitialGameState(initialDifficulty));
      }}
      onFinishClaim={() => onComplete(state.starsEarned + 10)}
    >
      <div className="space-y-5">
        {/* Falling Tree Zone */}
        <div className="rounded-2xl bg-sky-50 border-2 border-sky-200 p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-3 min-h-[72px]">
            {Array.from({length: roundData.b - caughtCount}).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={handleCatchOne}
                className={`w-16 h-16 rounded-2xl bg-white border-2 border-amber-300 shadow-sm flex items-center justify-center hover:scale-110 active:scale-90 transition-transform cursor-pointer ${
                  !reduceMotion ? 'kids-float' : ''
                }`}
                aria-label="Catch fruit"
              >
                <KidsObjectIcon kind={roundData.fruitKind} size={42} />
              </button>
            ))}
            {allCaught && (
              <p className="text-sm font-extrabold text-emerald-700">
                {language === 'hi'
                  ? 'सब फल टोकरी में आ गए! अब कुल गिनो!'
                  : 'All fruits caught! Now pick the total!'}
              </p>
            )}
          </div>

          {/* Chintu's Basket */}
          <div className="rounded-2xl bg-amber-100 border-4 border-amber-400 p-4 text-center space-y-2">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {Array.from({length: roundData.a}).map((_, i) => (
                <KidsObjectIcon key={`base-${i}`} kind={roundData.fruitKind} size={34} />
              ))}
              {caughtCount > 0 && (
                <span className="text-xl font-extrabold text-amber-800 px-1">+</span>
              )}
              {Array.from({length: caughtCount}).map((_, i) => (
                <KidsObjectIcon key={`caught-${i}`} kind={roundData.fruitKind} size={34} />
              ))}
            </div>
            <p className="text-lg font-extrabold text-amber-950 tabular-nums">
              {roundData.a} + {caughtCount} = ?
            </p>
          </div>
        </div>

        {/* Choices appear once fruits are caught (or always clickable if child already knows) */}
        <div className="space-y-3">
          <div className="flex justify-end">
            <VoiceAnswerButton
              language={language}
              onResult={(txt) => {
                const n = parseSpokenNumber(txt);
                if (n !== null) handleChooseSum(n);
              }}
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {roundData.options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleChooseSum(opt)}
                className="rounded-2xl border-2 border-orange-300 bg-orange-50 hover:bg-orange-100 py-4 text-3xl font-extrabold text-slate-900 tabular-nums active:scale-95 transition-transform cursor-pointer"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>
    </MiniGameFrame>
  );
};

/* ============================================================================
 * 4. NUMBER LINE FROG JUMP (+ and -)
 * ========================================================================== */
export const FrogJumpGame: React.FC<KidsGameCommonProps> = ({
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
    const isSub = state.difficulty === 1 ? state.round % 2 === 0 : (state.round + seed) % 2 === 1;
    const maxLine = state.difficulty === 1 ? 10 : state.difficulty === 2 ? 15 : 20;
    const jump = 2 + ((state.round + seed) % (state.difficulty === 1 ? 3 : 5));
    const start = isSub
      ? jump + 1 + ((state.round * 2 + seed) % Math.max(2, maxLine - jump - 1))
      : 1 + ((state.round * 2 + seed) % Math.max(2, maxLine - jump - 1));
    const answer = isSub ? start - jump : start + jump;
    return {start, jump, isSub, answer, maxLine};
  }, [state.round, state.difficulty, seed]);

  const [frogPos, setFrogPos] = useState<number>(roundData.start);

  // Sync frog position when round changes
  React.useEffect(() => {
    setFrogPos(roundData.start);
  }, [roundData.start, state.round, seed]);

  const handleHop = (dir: -1 | 1) => {
    const next = Math.max(0, Math.min(roundData.maxLine, frogPos + dir));
    setFrogPos(next);
    playKidsSound('jump', soundEnabled);
  };

  const handleCheck = () => {
    if (state.feedback === 'correct') return;
    if (frogPos === roundData.answer) {
      playKidsSound('correct', soundEnabled);
      onRecordAttempt(topicTag, true);
      setState((prev) => applyCorrectStep(prev));
      setTimeout(() => {
        setState((prev) => advanceRoundOrFinish(prev));
      }, 950);
    } else {
      playKidsSound('gentle_try', soundEnabled);
      onRecordAttempt(topicTag, false);
      const hint = roundData.isSub
        ? language === 'hi'
          ? `${roundData.start} से ${roundData.jump} कदम पीछे कूदो!`
          : `Start at ${roundData.start} and hop BACK ${roundData.jump} lily pads!`
        : language === 'hi'
          ? `${roundData.start} से ${roundData.jump} कदम आगे कूदो!`
          : `Start at ${roundData.start} and hop FORWARD ${roundData.jump} lily pads!`;
      setState((prev) => applyMistakeStep(prev, hint));
    }
  };

  const opSign = roundData.isSub ? '−' : '+';
  const prompt = roundData.isSub
    ? language === 'hi'
      ? `मेंढक ${roundData.start} पर है। ${roundData.jump} कदम पीछे कूदो! (${roundData.start} − ${roundData.jump})`
      : language === 'hinglish'
        ? `Frog ${roundData.start} par hai. ${roundData.jump} steps peeche hop karo! (${roundData.start} − ${roundData.jump})`
        : `Frog starts at ${roundData.start}. Hop BACK ${roundData.jump} times! (${roundData.start} − ${roundData.jump})`
    : language === 'hi'
      ? `मेंढक ${roundData.start} पर है। ${roundData.jump} कदम आगे कूदो! (${roundData.start} + ${roundData.jump})`
      : language === 'hinglish'
        ? `Frog ${roundData.start} par hai. ${roundData.jump} steps aage hop karo! (${roundData.start} + ${roundData.jump})`
        : `Frog starts at ${roundData.start}. Hop FORWARD ${roundData.jump} times! (${roundData.start} + ${roundData.jump})`;

  const pads = Array.from({length: roundData.maxLine + 1}, (_, i) => i);

  return (
    <MiniGameFrame
      title={language === 'hi' ? 'मेंढक कूद (संख्या रेखा)' : 'Frog Jump (+ and −)'}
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
      <div className="space-y-6">
        <div className="text-center text-3xl sm:text-4xl font-extrabold text-emerald-900 tabular-nums">
          {roundData.start} {opSign} {roundData.jump} = <span className="text-amber-600">{frogPos}</span>
        </div>

        {/* Lily Pad Number Line */}
        <div className="overflow-x-auto pb-2">
          <div className="flex items-end gap-2 min-w-max px-2 pt-10 pb-2 bg-sky-50 rounded-2xl border-2 border-sky-200">
            {pads.map((n) => {
              const isHere = frogPos === n;
              const isStart = roundData.start === n;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    setFrogPos(n);
                    playKidsSound('jump', soundEnabled);
                  }}
                  className="relative flex flex-col items-center cursor-pointer"
                >
                  {isHere && (
                    <div className={`absolute -top-10 ${!reduceMotion ? 'kids-hop' : ''}`}>
                      <svg width="38" height="34" viewBox="0 0 40 36" aria-hidden="true">
                        <ellipse cx="20" cy="22" rx="14" ry="10" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
                        <circle cx="13" cy="11" r="5" fill="#22C55E" stroke="#14532D" strokeWidth="1.8" />
                        <circle cx="27" cy="11" r="5" fill="#22C55E" stroke="#14532D" strokeWidth="1.8" />
                        <circle cx="13" cy="11" r="2.2" fill="#0F172A" />
                        <circle cx="27" cy="11" r="2.2" fill="#0F172A" />
                        <path d="M14 23 Q20 27 26 23" fill="none" stroke="#14532D" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </div>
                  )}
                  <div
                    className={`w-11 h-11 rounded-full border-2 flex items-center justify-center text-base font-extrabold tabular-nums transition-colors ${
                      isHere
                        ? 'bg-emerald-500 border-emerald-700 text-white scale-110'
                        : isStart
                          ? 'bg-amber-200 border-amber-500 text-amber-950'
                          : 'bg-emerald-100 border-emerald-300 text-emerald-900 hover:bg-emerald-200'
                    }`}
                  >
                    {n}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Big Hop Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => handleHop(-1)}
            className="rounded-2xl border-2 border-sky-300 bg-sky-50 hover:bg-sky-100 px-6 py-3.5 text-lg font-extrabold text-sky-950 active:scale-95 cursor-pointer"
          >
            ← {language === 'hi' ? 'पीछे कूदो (−1)' : 'Hop Back (−1)'}
          </button>
          <button
            type="button"
            onClick={() => handleHop(1)}
            className="rounded-2xl border-2 border-emerald-400 bg-emerald-50 hover:bg-emerald-100 px-6 py-3.5 text-lg font-extrabold text-emerald-950 active:scale-95 cursor-pointer"
          >
            {language === 'hi' ? 'आगे कूदो (+1)' : 'Hop Forward (+1)'} →
          </button>
          <button
            type="button"
            onClick={handleCheck}
            className="rounded-2xl bg-amber-500 border-b-4 border-amber-700 px-8 py-3.5 text-lg font-extrabold text-white hover:bg-amber-600 active:translate-y-0.5 cursor-pointer"
          >
            {language === 'hi' ? 'जाँचें!' : language === 'hinglish' ? 'Check Karo!' : 'Check Landing!'}
          </button>
        </div>
      </div>
    </MiniGameFrame>
  );
};

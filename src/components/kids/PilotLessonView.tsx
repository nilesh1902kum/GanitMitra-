import React, {useEffect, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  Gamepad2,
  Hand,
  MessageCircle,
  Pencil,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import {KidsCostumeId, Language} from '../../types';
import {GanuSpeechCard} from './GanuMascot';
import {
  ChintuMonkeySvg,
  ConfettiBurst,
  KidsObjectIcon,
  NumberWithObjects,
  ReadAloudButton,
  VoiceAnswerButton,
} from './KidsVisuals';
import {CatchFruitsGame, CountAndTapGame} from './games/CountingAddGames';
import {parseSpokenNumber, playKidsSound} from '../../utils/kidsSound';
import {speakText} from '../../utils/speech';

type LessonStage = 0 | 1 | 2 | 3 | 4; // 0: WATCH, 1: TOUCH, 2: SAY, 3: WRITE, 4: PLAY

interface PilotLessonViewProps {
  language: Language;
  costume: KidsCostumeId;
  soundEnabled: boolean;
  reduceMotion: boolean;
  onRecordAttempt: (topic: string, isCorrect: boolean) => void;
  onCompleteStation: (starsEarned: number) => void;
  onBack: () => void;
}

const STAGE_META = [
  {key: 'watch', en: '1. Watch', hi: '1. देखो', hinglish: '1. Dekho', icon: Eye},
  {key: 'touch', en: '2. Touch', hi: '2. छुओ', hinglish: '2. Chhuo', icon: Hand},
  {key: 'say', en: '3. Say', hi: '3. बोलो', hinglish: '3. Bolo', icon: MessageCircle},
  {key: 'write', en: '4. Write', hi: '4. लिखो', hinglish: '4. Likho', icon: Pencil},
  {key: 'play', en: '5. Play', hi: '5. खेलो', hinglish: '5. Khelo', icon: Gamepad2},
] as const;

const WRITE_EXAMPLES = [
  {a: 3, b: 2, kind: 'banana' as const},
  {a: 4, b: 3, kind: 'mango' as const},
  {a: 8, b: 4, kind: 'apple' as const},
];

export const PilotLessonView: React.FC<PilotLessonViewProps> = ({
  language,
  costume,
  soundEnabled,
  reduceMotion,
  onRecordAttempt,
  onCompleteStation,
  onBack,
}) => {
  const [stage, setStage] = useState<LessonStage>(0);

  // Stage 0: WATCH animation step (0: morning 3, 1: afternoon 2, 2: put together = 5)
  const [watchFrame, setWatchFrame] = useState<0 | 1 | 2>(0);

  // Stage 1: TOUCH interactive baskets
  const [leftBananas, setLeftBananas] = useState(3);
  const [rightBananas, setRightBananas] = useState(2);
  const [merged, setMerged] = useState(false);
  const [tappedMerged, setTappedMerged] = useState<number[]>([]);

  // Stage 2: SAY voice practice
  const [heardSay, setHeardSay] = useState('');

  // Stage 3: WRITE symbol connection
  const [writeIdx, setWriteIdx] = useState(0);
  const [writeSolved, setWriteSolved] = useState(false);
  const [writeGentleHint, setWriteGentleHint] = useState(false);

  // Stage 4: PLAY game choice
  const [playChoice, setPlayChoice] = useState<'catch' | 'count'>('catch');

  useEffect(() => {
    if (stage !== 0) return;
    setWatchFrame(0);
    const t1 = window.setTimeout(() => setWatchFrame(1), 1600);
    const t2 = window.setTimeout(() => setWatchFrame(2), 3400);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [stage]);

  const replayWatch = () => {
    playKidsSound('tap', soundEnabled);
    setWatchFrame(0);
    window.setTimeout(() => setWatchFrame(1), 1400);
    window.setTimeout(() => setWatchFrame(2), 3000);
  };

  if (stage === 4) {
    return (
      <div className="space-y-3">
        <div className="max-w-3xl mx-auto px-4 pt-3 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setStage(3)}
            className="text-sm font-extrabold text-amber-900 hover:underline cursor-pointer"
          >
            ← {language === 'hi' ? 'पाठ के चरणों पर वापस जाएँ' : 'Back to Lesson Steps'}
          </button>
          <div className="inline-flex rounded-2xl bg-amber-100 p-1 gap-1">
            <button
              type="button"
              onClick={() => setPlayChoice('catch')}
              className={`rounded-xl px-3 py-1.5 text-xs font-extrabold cursor-pointer ${
                playChoice === 'catch' ? 'bg-white text-amber-950 shadow-sm' : 'text-amber-800'
              }`}
            >
              {language === 'hi' ? 'फल पकड़ो (+)' : 'Catch Fruits (+)'}
            </button>
            <button
              type="button"
              onClick={() => setPlayChoice('count')}
              className={`rounded-xl px-3 py-1.5 text-xs font-extrabold cursor-pointer ${
                playChoice === 'count' ? 'bg-white text-amber-950 shadow-sm' : 'text-amber-800'
              }`}
            >
              {language === 'hi' ? 'गिनो और छुओ' : 'Count & Tap'}
            </button>
          </div>
        </div>

        {playChoice === 'catch' ? (
          <CatchFruitsGame
            language={language}
            costume={costume}
            soundEnabled={soundEnabled}
            reduceMotion={reduceMotion}
            initialDifficulty={1}
            topicTag="Numbers 1-20 & Addition"
            onRecordAttempt={onRecordAttempt}
            onComplete={(stars) => onCompleteStation(stars + 15)}
            onBack={onBack}
          />
        ) : (
          <CountAndTapGame
            language={language}
            costume={costume}
            soundEnabled={soundEnabled}
            reduceMotion={reduceMotion}
            initialDifficulty={1}
            topicTag="Numbers 1-20 & Addition"
            onRecordAttempt={onRecordAttempt}
            onComplete={(stars) => onCompleteStation(stars + 15)}
            onBack={onBack}
          />
        )}
      </div>
    );
  }

  const totalTouch = leftBananas + rightBananas;
  const activeWrite = WRITE_EXAMPLES[writeIdx];
  const activeWriteSum = activeWrite.a + activeWrite.b;

  const saySentence =
    language === 'hi'
      ? 'दो समूहों को एक साथ मिलाना ही जोड़ (Adding) है!'
      : language === 'hinglish'
        ? 'Do groups ko ek saath mila dena hi ADDING (jodna) hota hai!'
        : 'Putting two groups together is called ADDING!';

  const watchNarration =
    language === 'hi'
      ? 'चिंटू बंदर को सुबह केले मिले, फिर दोपहर में और केले मिले। सबको एक टोकरी में रखने पर केले ज़्यादा हो गए!'
      : language === 'hinglish'
        ? 'Chintu monkey ko subah bananas mile, phir aur bananas mile. Ek basket mein saath rakhne par sab jud gaye!'
        : 'Chintu the monkey found some bananas in the morning, and some more in the afternoon. Putting them in one big basket brings them all together!';

  return (
    <div className="max-w-3xl mx-auto px-4 py-5 space-y-5">
      <ConfettiBurst active={writeSolved} reduceMotion={reduceMotion} />

      {/* Top Header */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-2xl bg-white border-2 border-amber-200 px-4 py-2.5 text-sm font-extrabold text-slate-800 hover:bg-amber-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {language === 'hi' ? 'मैप पर वापस' : 'Back to Map'}
        </button>

        <div className="text-right">
          <p className="text-xs font-bold text-amber-700">
            {language === 'hi' ? 'कक्षा 1 · कहानी पाठ (5 मिनट)' : 'Class 1 · Story Lesson (5 min)'}
          </p>
          <h1 className="text-base sm:text-lg font-extrabold text-slate-900">
            {language === 'hi'
              ? '1 से 20 गिनती और जोड़ (साथ मिलाना)'
              : 'Numbers 1 to 20 & Addition'}
          </h1>
        </div>
      </div>

      {/* 5-Step Progress Strip: WATCH → TOUCH → SAY → WRITE → PLAY */}
      <div className="grid grid-cols-5 gap-2">
        {STAGE_META.map((s, idx) => {
          const Icon = s.icon;
          const active = stage === idx;
          const done = stage > idx;
          return (
            <button
              key={s.key}
              type="button"
              onClick={() => {
                playKidsSound('tap', soundEnabled);
                setStage(idx as LessonStage);
              }}
              className={`rounded-2xl border-2 py-2.5 px-1.5 flex flex-col items-center gap-1 text-xs font-extrabold transition-all cursor-pointer ${
                active
                  ? 'bg-amber-400 border-amber-600 text-amber-950 scale-[1.03]'
                  : done
                    ? 'bg-emerald-100 border-emerald-400 text-emerald-900'
                    : 'bg-white border-amber-200 text-slate-600 hover:bg-amber-50'
              }`}
            >
              {done ? <CheckCircle2 className="w-4 h-4 text-emerald-700" /> : <Icon className="w-4 h-4" />}
              <span className="truncate max-w-full">
                {language === 'hi' ? s.hi : language === 'hinglish' ? s.hinglish : s.en}
              </span>
            </button>
          );
        })}
      </div>

      {/* ====================================================================
       * STAGE 0: WATCH (Animated story — NO math symbols yet!)
       * ================================================================== */}
      {stage === 0 && (
        <div className="space-y-4">
          <GanuSpeechCard
            message={watchNarration}
            language={language}
            mood="happy"
            costume={costume}
            reduceMotion={reduceMotion}
          />

          <div className="rounded-3xl border-2 border-amber-200 bg-gradient-to-b from-sky-50 to-emerald-50 p-6 space-y-6">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-extrabold text-emerald-900">
                {language === 'hi'
                  ? 'चिंटू बंदर की कहानी देखो!'
                  : language === 'hinglish'
                    ? 'Chintu Monkey ki kahani dekho!'
                    : 'Watch Chintu the Monkey’s Story!'}
              </p>
              <button
                type="button"
                onClick={replayWatch}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white border-2 border-amber-300 px-3 py-1.5 text-xs font-extrabold text-amber-900 hover:bg-amber-50 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {language === 'hi' ? 'फिर देखो' : 'Replay'}
              </button>
            </div>

            {/* Pure visual story — ZERO digits or +/= symbols */}
            <div className="flex flex-col items-center gap-5">
              <ChintuMonkeySvg size={94} smiling />

              {watchFrame < 2 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                  <div className="rounded-3xl bg-white border-2 border-amber-300 p-4 text-center space-y-2">
                    <p className="text-sm font-extrabold text-amber-900">
                      {language === 'hi' ? 'सुबह मिले केले' : 'Morning Bananas'}
                    </p>
                    <div className="flex items-center justify-center gap-2 py-2">
                      {[0, 1, 2].map((i) => (
                        <KidsObjectIcon key={i} kind="banana" size={44} />
                      ))}
                    </div>
                  </div>

                  <div
                    className={`rounded-3xl bg-white border-2 border-emerald-300 p-4 text-center space-y-2 transition-opacity duration-500 ${
                      watchFrame >= 1 ? 'opacity-100' : 'opacity-25'
                    }`}
                  >
                    <p className="text-sm font-extrabold text-emerald-900">
                      {language === 'hi' ? 'दोपहर में और मिले' : 'More Found Later'}
                    </p>
                    <div className="flex items-center justify-center gap-2 py-2">
                      {[0, 1].map((i) => (
                        <KidsObjectIcon key={i} kind="banana" size={44} />
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  className={`w-full rounded-3xl bg-amber-100 border-4 border-amber-400 p-5 text-center space-y-3 ${
                    !reduceMotion ? 'kids-hop' : ''
                  }`}
                >
                  <p className="text-base font-extrabold text-amber-950">
                    {language === 'hi'
                      ? 'सब केले एक बड़ी टोकरी में साथ आ गए!'
                      : language === 'hinglish'
                        ? 'Sab bananas ek badi basket mein saath aa gaye!'
                        : 'All the bananas came together in ONE big basket!'}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2 py-2">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <KidsObjectIcon key={i} kind="banana" size={48} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                playKidsSound('pop', soundEnabled);
                setStage(1);
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 px-7 py-3.5 text-lg font-extrabold text-white hover:bg-emerald-600 cursor-pointer"
            >
              {language === 'hi' ? 'आगे: खुद छुओ!' : 'Next: Touch & Try!'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
       * STAGE 1: TOUCH (Child taps to add fruits, merges baskets & counts!)
       * ================================================================== */}
      {stage === 1 && (
        <div className="space-y-4">
          <GanuSpeechCard
            message={
              merged
                ? language === 'hi'
                  ? 'बढ़िया! अब हर केले को एक-एक बार छूकर गिनो!'
                  : language === 'hinglish'
                    ? 'Super! Ab har banana ko tap karke gino!'
                    : 'Awesome! Now tap each banana one by one to count them all!'
                : language === 'hi'
                  ? 'दोनों टोकरियों में केले रखो, फिर "साथ मिलाओ!" बटन दबाओ!'
                  : language === 'hinglish'
                    ? 'Dono baskets mein bananas rakho, phir "Saath Milao!" dabao!'
                    : 'Add bananas to both baskets, then tap "Put Together!"'
            }
            language={language}
            mood={merged ? 'cheering' : 'happy'}
            costume={costume}
            reduceMotion={reduceMotion}
          />

          <div className="rounded-3xl border-2 border-amber-200 bg-white p-5 space-y-5">
            {!merged ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Basket A */}
                  <div className="rounded-3xl bg-amber-50 border-2 border-amber-300 p-4 text-center space-y-3">
                    <p className="text-sm font-extrabold text-amber-950">
                      {language === 'hi' ? 'टोकरी 1' : 'Basket 1'}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-1.5 min-h-[76px]">
                      {Array.from({length: leftBananas}).map((_, i) => (
                        <KidsObjectIcon key={i} kind="banana" size={34} />
                      ))}
                    </div>
                    <div className="flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          playKidsSound('tap', soundEnabled);
                          setLeftBananas((n) => Math.max(1, n - 1));
                        }}
                        className="w-11 h-11 rounded-2xl bg-white border-2 border-amber-300 text-xl font-extrabold cursor-pointer"
                      >
                        −
                      </button>
                      <span className="text-2xl font-extrabold text-amber-950 w-8 tabular-nums">
                        {leftBananas}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          playKidsSound('pop', soundEnabled);
                          setLeftBananas((n) => Math.min(10, n + 1));
                        }}
                        className="w-11 h-11 rounded-2xl bg-amber-400 border-2 border-amber-600 text-xl font-extrabold text-amber-950 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Basket B */}
                  <div className="rounded-3xl bg-emerald-50 border-2 border-emerald-300 p-4 text-center space-y-3">
                    <p className="text-sm font-extrabold text-emerald-950">
                      {language === 'hi' ? 'टोकरी 2' : 'Basket 2'}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-1.5 min-h-[76px]">
                      {Array.from({length: rightBananas}).map((_, i) => (
                        <KidsObjectIcon key={i} kind="banana" size={34} />
                      ))}
                    </div>
                    <div className="flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          playKidsSound('tap', soundEnabled);
                          setRightBananas((n) => Math.max(1, n - 1));
                        }}
                        className="w-11 h-11 rounded-2xl bg-white border-2 border-emerald-300 text-xl font-extrabold cursor-pointer"
                      >
                        −
                      </button>
                      <span className="text-2xl font-extrabold text-emerald-950 w-8 tabular-nums">
                        {rightBananas}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          playKidsSound('pop', soundEnabled);
                          setRightBananas((n) => Math.min(10, n + 1));
                        }}
                        className="w-11 h-11 rounded-2xl bg-emerald-400 border-2 border-emerald-600 text-xl font-extrabold text-emerald-950 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      playKidsSound('correct', soundEnabled);
                      setTappedMerged([]);
                      setMerged(true);
                    }}
                    className="rounded-2xl bg-amber-500 border-b-4 border-amber-700 px-8 py-4 text-lg font-extrabold text-white hover:bg-amber-600 cursor-pointer"
                  >
                    {language === 'hi'
                      ? 'दोनों को साथ मिलाओ!'
                      : language === 'hinglish'
                        ? 'Dono ko Saath Milao!'
                        : 'Put Them Together!'}
                  </button>
                </div>
              </>
            ) : (
              <div className="space-y-4 text-center">
                <p className="text-base font-extrabold text-amber-950 tabular-nums">
                  {language === 'hi'
                    ? `तुमने गिने: ${tappedMerged.length} / ${totalTouch}`
                    : `Counted: ${tappedMerged.length} / ${totalTouch}`}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5 bg-amber-50 rounded-3xl p-4 border-2 border-amber-200">
                  {Array.from({length: totalTouch}).map((_, i) => {
                    const num = tappedMerged.indexOf(i) + 1;
                    const isCounted = num > 0;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          if (isCounted) return;
                          playKidsSound('pop', soundEnabled);
                          const next = [...tappedMerged, i];
                          setTappedMerged(next);
                          if (soundEnabled) speakText(String(next.length), language);
                        }}
                        className={`relative w-14 h-14 rounded-2xl border-2 flex items-center justify-center cursor-pointer transition-transform active:scale-95 ${
                          isCounted
                            ? 'bg-emerald-100 border-emerald-400 scale-105'
                            : 'bg-white border-amber-300'
                        }`}
                      >
                        <KidsObjectIcon kind="banana" size={36} />
                        {isCounted && (
                          <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-extrabold flex items-center justify-center tabular-nums">
                            {num}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMerged(false);
                    setTappedMerged([]);
                  }}
                  className="text-sm font-extrabold text-amber-800 hover:underline cursor-pointer"
                >
                  {language === 'hi' ? 'अलग संख्या के साथ फिर करें' : 'Try with different numbers'}
                </button>
              </div>
            )}
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setStage(0)}
              className="rounded-2xl border-2 border-amber-200 bg-white px-5 py-3 text-sm font-extrabold text-slate-700 cursor-pointer"
            >
              ← {language === 'hi' ? 'पिछला' : 'Back'}
            </button>
            <button
              type="button"
              onClick={() => {
                playKidsSound('pop', soundEnabled);
                setStage(2);
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 px-7 py-3.5 text-lg font-extrabold text-white hover:bg-emerald-600 cursor-pointer"
            >
              {language === 'hi' ? 'आगे: साथ बोलो!' : 'Next: Say It!'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
       * STAGE 2: SAY (Mascot says the big idea in 1 simple sentence + TTS + Mic)
       * ================================================================== */}
      {stage === 2 && (
        <div className="space-y-4">
          <div className="rounded-3xl border-4 border-amber-300 bg-amber-50 p-6 sm:p-8 text-center space-y-5">
            <p className="text-sm font-extrabold text-amber-800">
              {language === 'hi' ? 'गणु के साथ बोलो!' : 'Say It With Ganu!'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
              “{saySentence}”
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => speakText(saySentence, language)}
                className="inline-flex items-center gap-2 rounded-2xl bg-amber-500 border-b-4 border-amber-700 px-6 py-4 text-lg font-extrabold text-white hover:bg-amber-600 cursor-pointer"
              >
                <Volume2 className="w-6 h-6" />
                {language === 'hi' ? 'गणु को सुनें' : language === 'hinglish' ? 'Ganu ko Suno' : 'Hear Ganu Say It'}
              </button>

              <VoiceAnswerButton
                language={language}
                onResult={(txt) => {
                  playKidsSound('correct', soundEnabled);
                  setHeardSay(txt);
                }}
              />
            </div>

            {heardSay && (
              <p className="text-base font-extrabold text-emerald-700">
                {language === 'hi'
                  ? `वाह! तुमने बहुत अच्छा बोला: "${heardSay}"`
                  : `Awesome voice! You said: "${heardSay}"`}
              </p>
            )}
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setStage(1)}
              className="rounded-2xl border-2 border-amber-200 bg-white px-5 py-3 text-sm font-extrabold text-slate-700 cursor-pointer"
            >
              ← {language === 'hi' ? 'पिछला' : 'Back'}
            </button>
            <button
              type="button"
              onClick={() => {
                playKidsSound('pop', soundEnabled);
                setStage(3);
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 px-7 py-3.5 text-lg font-extrabold text-white hover:bg-emerald-600 cursor-pointer"
            >
              {language === 'hi' ? 'आगे: लिखना सीखो!' : 'Next: Write the Maths!'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
       * STAGE 3: WRITE (Now reveal symbols 3 + 2 = 5 linked directly to objects!)
       * ================================================================== */}
      {stage === 3 && (
        <div className="space-y-4">
          <GanuSpeechCard
            message={
              writeSolved
                ? language === 'hi'
                  ? `शाबाश! ${activeWrite.a} + ${activeWrite.b} = ${activeWriteSum}! अब खेल खेलने की बारी!`
                  : `Woohoo! ${activeWrite.a} + ${activeWrite.b} = ${activeWriteSum}! Ready to play?`
                : writeGentleHint
                  ? language === 'hi'
                    ? `बस करीब! ऊपर सभी फलों को साथ गिनो: ${activeWrite.a} और ${activeWrite.b}।`
                    : `Almost! Count all the fruits together: ${activeWrite.a} and ${activeWrite.b}.`
                  : language === 'hi'
                    ? 'देखो, हम "+" का मतलब "साथ मिलाना" और "=" का मतलब "कुल बनता है" लिखते हैं!'
                    : 'Now watch how we write it! "+" means put together, and "=" means makes!'
            }
            language={language}
            mood={writeSolved ? 'cheering' : writeGentleHint ? 'gentle' : 'happy'}
            costume={costume}
            reduceMotion={reduceMotion}
            tone={writeSolved ? 'mint' : writeGentleHint ? 'peach' : 'sunny'}
          />

          <div className="rounded-3xl border-2 border-amber-200 bg-white p-5 sm:p-6 space-y-6">
            {/* Switch between 3 visual symbol examples */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {WRITE_EXAMPLES.map((ex, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setWriteIdx(i);
                      setWriteSolved(false);
                      setWriteGentleHint(false);
                    }}
                    className={`rounded-xl px-3.5 py-2 text-sm font-extrabold cursor-pointer tabular-nums ${
                      writeIdx === i
                        ? 'bg-amber-400 text-amber-950'
                        : 'bg-amber-50 text-slate-700 hover:bg-amber-100'
                    }`}
                  >
                    {ex.a} + {ex.b}
                  </button>
                ))}
              </div>
              <ReadAloudButton
                language={language}
                text={`${activeWrite.a} plus ${activeWrite.b} equals ${activeWriteSum}`}
              />
            </div>

            {/* Picture + Symbol 1-to-1 Visual Equation */}
            <div className="rounded-3xl bg-amber-50/80 border-2 border-amber-200 p-5 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <NumberWithObjects value={activeWrite.a} objectKind={activeWrite.kind} />
              <div className="flex flex-col items-center">
                <span className="text-4xl font-extrabold text-emerald-600">+</span>
                <span className="text-[11px] font-bold text-emerald-800">
                  {language === 'hi' ? 'मिलाओ' : 'together'}
                </span>
              </div>
              <NumberWithObjects value={activeWrite.b} objectKind={activeWrite.kind} />
              <div className="flex flex-col items-center">
                <span className="text-4xl font-extrabold text-amber-600">=</span>
                <span className="text-[11px] font-bold text-amber-800">
                  {language === 'hi' ? 'बनता है' : 'makes'}
                </span>
              </div>
              {writeSolved ? (
                <NumberWithObjects value={activeWriteSum} objectKind={activeWrite.kind} />
              ) : (
                <div className="w-16 h-16 rounded-2xl border-3 border-dashed border-amber-500 bg-white flex items-center justify-center text-4xl font-extrabold text-amber-600">
                  ?
                </div>
              )}
            </div>

            {/* Quick Interactive Check */}
            {!writeSolved && (
              <div className="space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <p className="text-sm font-extrabold text-slate-700">
                    {language === 'hi' ? 'सही उत्तर छुओ या बोलो:' : 'Tap or say the answer:'}
                  </p>
                  <VoiceAnswerButton
                    language={language}
                    onResult={(txt) => {
                      const n = parseSpokenNumber(txt);
                      if (n === activeWriteSum) {
                        playKidsSound('correct', soundEnabled);
                        setWriteSolved(true);
                        setWriteGentleHint(false);
                      } else if (n !== null) {
                        playKidsSound('gentle_try', soundEnabled);
                        setWriteGentleHint(true);
                      }
                    }}
                  />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[activeWriteSum - 1, activeWriteSum, activeWriteSum + 2].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        if (opt === activeWriteSum) {
                          playKidsSound('correct', soundEnabled);
                          setWriteSolved(true);
                          setWriteGentleHint(false);
                        } else {
                          playKidsSound('gentle_try', soundEnabled);
                          setWriteGentleHint(true);
                        }
                      }}
                      className="rounded-2xl border-2 border-amber-300 bg-amber-50 hover:bg-amber-100 py-4 text-3xl font-extrabold text-slate-900 tabular-nums cursor-pointer"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setStage(2)}
              className="rounded-2xl border-2 border-amber-200 bg-white px-5 py-3 text-sm font-extrabold text-slate-700 cursor-pointer"
            >
              ← {language === 'hi' ? 'पिछला' : 'Back'}
            </button>
            <button
              type="button"
              onClick={() => {
                playKidsSound('celebrate', soundEnabled);
                setStage(4);
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 px-8 py-4 text-lg font-extrabold text-white hover:bg-emerald-600 cursor-pointer"
            >
              <Gamepad2 className="w-5 h-5" />
              {language === 'hi' ? 'अब खेलें! (PLAY)' : 'Now Let’s Play!'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

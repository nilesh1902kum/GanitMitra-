import React from 'react';
import {ArrowLeft, RotateCcw, Sparkles, Star} from 'lucide-react';
import {KidsCostumeId, Language} from '../../../types';
import {GanuMascot, GanuMood, GanuSpeechCard} from '../GanuMascot';
import {ConfettiBurst} from '../KidsVisuals';

export type AdaptiveLevel = 1 | 2 | 3;

export interface KidsGameCommonProps {
  language: Language;
  costume: KidsCostumeId;
  soundEnabled: boolean;
  reduceMotion: boolean;
  initialDifficulty?: AdaptiveLevel;
  topicTag: string;
  onRecordAttempt: (topic: string, isCorrect: boolean) => void;
  onComplete: (starsEarned: number) => void;
  onBack: () => void;
}

export interface AdaptiveEngineState {
  round: number; // 1..5
  difficulty: AdaptiveLevel;
  starsEarned: number;
  mistakesInRow: number;
  correctInRow: number;
  feedback: 'idle' | 'correct' | 'try_again';
  hintText: string;
  finished: boolean;
}

export function createInitialGameState(initialDifficulty: AdaptiveLevel = 1): AdaptiveEngineState {
  return {
    round: 1,
    difficulty: initialDifficulty,
    starsEarned: 0,
    mistakesInRow: 0,
    correctInRow: 0,
    feedback: 'idle',
    hintText: '',
    finished: false,
  };
}

export function applyCorrectStep(prev: AdaptiveEngineState): AdaptiveEngineState {
  const nextCorrectInRow = prev.correctInRow + 1;
  let nextDiff = prev.difficulty;
  let resetCorrectStreak = nextCorrectInRow;
  if (nextCorrectInRow >= 3 && prev.difficulty < 3) {
    nextDiff = (prev.difficulty + 1) as AdaptiveLevel;
    resetCorrectStreak = 0;
  }
  return {
    ...prev,
    difficulty: nextDiff,
    starsEarned: prev.starsEarned + 5,
    mistakesInRow: 0,
    correctInRow: resetCorrectStreak,
    feedback: 'correct',
    hintText: '',
  };
}

export function applyMistakeStep(
  prev: AdaptiveEngineState,
  hintText: string
): AdaptiveEngineState {
  const nextMistakes = prev.mistakesInRow + 1;
  let nextDiff = prev.difficulty;
  let resetMistakes = nextMistakes;
  if (nextMistakes >= 2 && prev.difficulty > 1) {
    nextDiff = (prev.difficulty - 1) as AdaptiveLevel;
    resetMistakes = 0;
  }
  return {
    ...prev,
    difficulty: nextDiff,
    mistakesInRow: resetMistakes,
    correctInRow: 0,
    feedback: 'try_again',
    hintText,
  };
}

export function advanceRoundOrFinish(prev: AdaptiveEngineState): AdaptiveEngineState {
  if (prev.round >= 5) {
    return {...prev, finished: true, feedback: 'idle'};
  }
  return {
    ...prev,
    round: prev.round + 1,
    feedback: 'idle',
    hintText: '',
  };
}

interface MiniGameFrameProps {
  title: string;
  prompt: string;
  language: Language;
  costume: KidsCostumeId;
  reduceMotion: boolean;
  state: AdaptiveEngineState;
  onBack: () => void;
  onReplay: () => void;
  onFinishClaim: () => void;
  children: React.ReactNode;
}

export const MiniGameFrame: React.FC<MiniGameFrameProps> = ({
  title,
  prompt,
  language,
  costume,
  reduceMotion,
  state,
  onBack,
  onReplay,
  onFinishClaim,
  children,
}) => {
  const mood: GanuMood =
    state.feedback === 'correct'
      ? 'cheering'
      : state.feedback === 'try_again'
        ? 'gentle'
        : 'happy';

  const levelWord =
    state.difficulty === 1
      ? language === 'hi'
        ? 'आसान'
        : 'Easy'
      : state.difficulty === 2
        ? language === 'hi'
          ? 'मज़ेदार'
          : 'Medium'
        : language === 'hi'
          ? 'चैंपियन'
          : 'Super';

  const speechText =
    state.feedback === 'correct'
      ? language === 'hi'
        ? 'वाह! बिल्कुल सही! तुम्हें 5 सितारे मिले!'
        : language === 'hinglish'
          ? 'Waah! Bilkul sahi! Tumhe 5 stars mile!'
          : 'Yay! You did it! You earned 5 stars!'
      : state.feedback === 'try_again'
        ? language === 'hi'
          ? `बस करीब पहुँच गए! एक बार फिर कोशिश करो। संकेत: ${state.hintText}`
          : language === 'hinglish'
            ? `Almost! Ek baar aur try karo. Hint: ${state.hintText}`
            : `Almost! Let's try once more. Hint: ${state.hintText}`
        : prompt;

  if (state.finished) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <ConfettiBurst active reduceMotion={reduceMotion} />
        <div className="rounded-3xl border-4 border-amber-300 bg-white p-6 sm:p-8 text-center space-y-5 shadow-md">
          <div className="flex justify-center">
            <GanuMascot mood="cheering" costume={costume} size="lg" animate={!reduceMotion} />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {language === 'hi'
              ? 'शाबाश! तुमने खेल पूरा किया!'
              : language === 'hinglish'
                ? 'Shabash! Tumne game jeet liya!'
                : 'Awesome Job! Game Complete!'}
          </h2>
          <p className="text-base sm:text-lg font-bold text-amber-700 flex items-center justify-center gap-2 tabular-nums">
            <Star className="w-6 h-6 fill-amber-400 text-amber-500" />
            +{state.starsEarned + 10}{' '}
            {language === 'hi' ? 'सितारे जीते!' : language === 'hinglish' ? 'Stars jeete!' : 'Stars Earned!'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-amber-300 bg-amber-50 px-6 py-3.5 text-base font-extrabold text-amber-950 hover:bg-amber-100 cursor-pointer"
            >
              <RotateCcw className="w-5 h-5" />
              {language === 'hi' ? 'फिर खेलें' : language === 'hinglish' ? 'Phir Khelo' : 'Play Again'}
            </button>
            <button
              type="button"
              onClick={onFinishClaim}
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 px-7 py-3.5 text-base font-extrabold text-white hover:bg-emerald-600 active:translate-y-0.5 cursor-pointer"
            >
              <Sparkles className="w-5 h-5" />
              {language === 'hi' ? 'सितारे लें और आगे बढ़ें' : language === 'hinglish' ? 'Stars Lo aur Aage Badho' : 'Collect Stars & Continue'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-4 space-y-4">
      <ConfettiBurst active={state.feedback === 'correct'} reduceMotion={reduceMotion} />

      {/* Tidy Kids HUD */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-2xl bg-white border-2 border-amber-200 px-4 py-2.5 text-sm font-extrabold text-slate-800 hover:bg-amber-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {language === 'hi' ? 'वापस' : 'Back'}
        </button>

        <div className="text-center">
          <p className="text-sm sm:text-base font-extrabold text-slate-900">{title}</p>
          <p className="text-xs font-bold text-slate-500 tabular-nums">
            {language === 'hi' ? `राउंड ${state.round} / 5` : `Round ${state.round} / 5`} · {levelWord}
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-2xl bg-amber-100 border-2 border-amber-300 px-3.5 py-2 text-sm font-extrabold text-amber-900 tabular-nums">
          <Star className="w-4 h-4 fill-amber-400 text-amber-600" />
          {state.starsEarned}
        </div>
      </div>

      {/* Round Progress Dots */}
      <div className="flex items-center justify-center gap-2" aria-label={`Round ${state.round} of 5`}>
        {[1, 2, 3, 4, 5].map((r) => (
          <span
            key={r}
            className={`h-3 rounded-full transition-all ${
              r < state.round
                ? 'w-8 bg-emerald-500'
                : r === state.round
                  ? 'w-10 bg-amber-500'
                  : 'w-4 bg-amber-200'
            }`}
          />
        ))}
      </div>

      {/* Ganu Mascot Speech Prompt */}
      <GanuSpeechCard
        message={speechText}
        language={language}
        mood={mood}
        costume={costume}
        reduceMotion={reduceMotion}
        tone={
          state.feedback === 'correct'
            ? 'mint'
            : state.feedback === 'try_again'
              ? 'peach'
              : 'sunny'
        }
      />

      {/* Active Game Board */}
      <div className="rounded-3xl border-2 border-amber-200 bg-white p-5 sm:p-6 shadow-sm">
        {children}
      </div>
    </div>
  );
};

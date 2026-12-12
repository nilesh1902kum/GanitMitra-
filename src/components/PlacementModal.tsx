import React, {useState} from 'react';
import {CheckCircle2, X} from 'lucide-react';
import {Language, MathLevel} from '../types';
import {PLACEMENT_QUESTIONS} from '../data/curriculum';
import {tLoc} from '../data/i18n';
import {MathText} from './MathText';

interface PlacementModalProps {
  language: Language;
  onClose: () => void;
  onComplete: (recommendedLevel: MathLevel, weakTopics: string[]) => void;
}

export const PlacementModal: React.FC<PlacementModalProps> = ({language, onClose, onComplete}) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [done, setDone] = useState(false);

  const currentQ = PLACEMENT_QUESTIONS[step];

  const computeRecommendation = () => {
    let score = 0;
    const missedTopics: string[] = [];
    PLACEMENT_QUESTIONS.forEach((q) => {
      if (answers[q.id] === q.correctIndex) {
        score += 1;
      } else {
        missedTopics.push(q.topic);
      }
    });

    let recommended: MathLevel = 'Adult Beginner';
    if (score >= 6) recommended = 'Class 12';
    else if (score === 5) recommended = 'Class 10';
    else if (score === 4) recommended = 'Class 8';
    else if (score === 3) recommended = 'Class 6';
    else if (score === 2) recommended = 'Class 4';
    else recommended = 'Adult Beginner';

    return {score, recommended, missedTopics};
  };

  const handleChoose = (optIdx: number) => {
    const next = {...answers, [currentQ.id]: optIdx};
    setAnswers(next);
    if (step + 1 < PLACEMENT_QUESTIONS.length) {
      setStep(step + 1);
    } else {
      setDone(true);
    }
  };

  const result = done ? computeRecommendation() : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-xl space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
              {language === 'hi'
                ? 'कोई अंक या दबाव नहीं · 2 मिनट स्तर जाँच'
                : 'No grades, no stress · 2-Minute Level Check'}
            </p>
            <h2 className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
              {done
                ? language === 'hi'
                  ? 'आपका उपयुक्त प्रारंभिक स्तर तैयार है'
                  : 'Your Comfortable Starting Point'
                : `${language === 'hi' ? 'प्रश्न' : 'Question'} ${step + 1} / ${PLACEMENT_QUESTIONS.length}`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            aria-label="Close placement check"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!done && currentQ && (
          <div className="space-y-4">
            <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-teal-600 transition-all"
                style={{width: `${((step + 1) / PLACEMENT_QUESTIONS.length) * 100}%`}}
              />
            </div>

            <p className="text-base sm:text-lg font-medium text-slate-900 dark:text-white leading-relaxed">
              <MathText text={tLoc(currentQ.question, language)} />
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {currentQ.options.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleChoose(idx)}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 px-4 py-3 text-left text-sm font-medium text-slate-900 dark:text-slate-100 hover:border-teal-600 hover:bg-teal-50/50 dark:hover:bg-teal-950/40 transition-colors cursor-pointer"
                >
                  <MathText text={opt} />
                </button>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => handleChoose(-1)}
                className="text-xs font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
              >
                {language === 'hi' ? 'मुझे यह अभी नहीं आता (आगे बढ़ें)' : "I haven't learned this yet (Skip)"}
              </button>
            </div>
          </div>
        )}

        {done && result && (
          <div className="space-y-4">
            <div className="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/40 p-4 space-y-1.5">
              <p className="text-xs font-semibold text-teal-800 dark:text-teal-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                {language === 'hi' ? 'सुझाया गया स्तर' : 'Recommended Starting Level'}
              </p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{result.recommended}</p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {language === 'hi'
                  ? `आपने ${PLACEMENT_QUESTIONS.length} में से ${result.score} आराम से हल किए। आप कभी भी स्तर बदल सकते हैं।`
                  : `You solved ${result.score} of ${PLACEMENT_QUESTIONS.length} comfortably. You can switch your class anytime.`}
              </p>
            </div>

            {result.missedTopics.length > 0 && (
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <strong className="text-slate-900 dark:text-white">
                  {language === 'hi' ? 'हम इन्हें प्यार से दोहराएंगे: ' : 'We will gently strengthen: '}
                </strong>
                {result.missedTopics.slice(0, 3).join(', ')}
              </p>
            )}

            <button
              type="button"
              onClick={() => onComplete(result.recommended, result.missedTopics)}
              className="w-full rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 transition-colors cursor-pointer"
            >
              {language === 'hi'
                ? `${result.recommended} से शुरुआत करें`
                : `Start Learning at ${result.recommended}`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

import React, {useMemo, useState} from 'react';
import {Clock, Lock, ShieldCheck, Volume2, VolumeX, X} from 'lucide-react';
import {KidsClassLevel, UserState} from '../../types';
import {ALL_KIDS_STATIONS} from '../../data/kidsCurriculum';
import {tLoc} from '../../data/i18n';

interface ParentCornerModalProps {
  user: UserState;
  onClose: () => void;
  onUpdateNickname: (nickname: string) => void;
  onChangeKidsClass: (cls: KidsClassLevel) => void;
  onToggleSound: () => void;
  onToggleReduceMotion: () => void;
  onExitKidsMode: () => void;
}

const PARENT_GATES = [
  {q: '14 × 6', ans: 84},
  {q: '16 × 4', ans: 64},
  {q: '13 × 7', ans: 91},
  {q: '15 × 6', ans: 90},
];

export const ParentCornerModal: React.FC<ParentCornerModalProps> = ({
  user,
  onClose,
  onUpdateNickname,
  onChangeKidsClass,
  onToggleSound,
  onToggleReduceMotion,
  onExitKidsMode,
}) => {
  const lang = user.language;
  const gate = useMemo(() => PARENT_GATES[Math.floor(Math.random() * PARENT_GATES.length)], []);
  const [answerInput, setAnswerInput] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [gateHint, setGateHint] = useState(false);

  const stats = Object.values(user.topicStats);
  const weakTopics = stats.filter((s) => s.needsRevision || (s.attempts >= 2 && s.correct / s.attempts < 0.7));
  const strongTopics = stats.filter((s) => s.attempts >= 2 && s.correct / s.attempts >= 0.7);
  const completedStations = ALL_KIDS_STATIONS.filter((st) =>
    user.kidsProfile.completedStationIds.includes(st.id)
  );

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (parseInt(answerInput.trim(), 10) === gate.ans) {
      setUnlocked(true);
      setGateHint(false);
    } else {
      setGateHint(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Parent Corner"
    >
      <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border-2 border-slate-200 p-6 space-y-5 shadow-xl">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-slate-900">
            <ShieldCheck className="w-6 h-6 text-teal-700" />
            <h2 className="text-xl font-extrabold">
              {lang === 'hi' ? 'माता-पिता कोना (Parent Corner)' : 'Parent Corner'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!unlocked ? (
          <form onSubmit={handleUnlock} className="space-y-4 py-2">
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2">
              <p className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <Lock className="w-4 h-4 text-teal-700" />
                {lang === 'hi'
                  ? 'बड़ों की पुष्टि के लिए इस छोटे सवाल का उत्तर लिखें:'
                  : 'Quick grown-up check to enter Parent Corner:'}
              </p>
              <p className="text-2xl font-extrabold text-slate-900 tabular-nums">{gate.q} = ?</p>
            </div>

            <div className="flex gap-3">
              <input
                type="number"
                inputMode="numeric"
                value={answerInput}
                onChange={(e) => setAnswerInput(e.target.value)}
                placeholder={lang === 'hi' ? 'उत्तर लिखें' : 'Enter answer'}
                className="flex-1 rounded-xl border-2 border-slate-300 px-4 py-3 text-lg font-bold text-slate-900"
                autoFocus
              />
              <button
                type="submit"
                className="rounded-xl bg-teal-700 px-6 py-3 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer"
              >
                {lang === 'hi' ? 'खोलें' : 'Unlock'}
              </button>
            </div>

            {gateHint && (
              <p className="text-xs font-semibold text-amber-700">
                {lang === 'hi' ? 'कृपया फिर से जाँचकर उत्तर लिखें।' : 'Not quite — please double-check the multiplication.'}
              </p>
            )}
          </form>
        ) : (
          <div className="space-y-5">
            {/* Safe Privacy Note */}
            <p className="text-xs text-slate-600 bg-teal-50 border border-teal-200 rounded-xl p-3">
              {lang === 'hi'
                ? 'सुरक्षित किड्स मोड: कोई विज्ञापन नहीं, कोई बाहरी लिंक नहीं, कोई अजनबी चैट नहीं। केवल उपनाम स्थानीय रूप से सहेजा जाता है।'
                : 'Child-safe space: zero ads, zero external links, zero stranger chat. Only a nickname is stored locally on this device.'}
            </p>

            {/* Time Spent & Activity Summary */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl border border-slate-200 p-3">
                <p className="text-xs text-slate-500 flex items-center justify-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {lang === 'hi' ? 'आज का समय' : 'Today'}
                </p>
                <p className="mt-1 text-xl font-extrabold text-slate-900 tabular-nums">
                  {user.kidsProfile.todayMinutesSpent} min
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-3">
                <p className="text-xs text-slate-500">{lang === 'hi' ? 'कुल समय' : 'Total Time'}</p>
                <p className="mt-1 text-xl font-extrabold text-slate-900 tabular-nums">
                  {user.kidsProfile.totalMinutesSpent} min
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-3">
                <p className="text-xs text-slate-500">{lang === 'hi' ? 'खेल खेले' : 'Games Played'}</p>
                <p className="mt-1 text-xl font-extrabold text-slate-900 tabular-nums">
                  {user.kidsProfile.gamesPlayed}
                </p>
              </div>
            </div>

            {/* What the Child Learned */}
            <div className="space-y-2">
              <h3 className="text-sm font-extrabold text-slate-900">
                {lang === 'hi' ? 'बच्चे ने क्या सीखा' : 'What Your Child Learned'}
              </h3>
              {completedStations.length === 0 ? (
                <p className="text-xs text-slate-500">
                  {lang === 'hi'
                    ? 'अभी पहला द्वीप पूरा होना बाकी है — "1 से 20 गिनती और जोड़" से शुरू करें!'
                    : 'No islands completed yet — start with Stop 1: Numbers 1 to 20 & Addition.'}
                </p>
              ) : (
                <ul className="space-y-1 text-xs text-slate-700">
                  {completedStations.map((st) => (
                    <li key={st.id} className="font-semibold">
                      ✓ {st.classLevel} · {tLoc(st.topicTitle, lang)}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Weak vs Strong Topics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-3.5 space-y-1.5">
                <p className="text-xs font-extrabold text-amber-900">
                  {lang === 'hi' ? 'थोड़े और अभ्यास वाले विषय' : 'Topics Needing Gentle Practice'}
                </p>
                {weakTopics.length === 0 ? (
                  <p className="text-xs text-slate-600">
                    {lang === 'hi' ? 'अभी कोई कमज़ोर विषय नहीं मिला।' : 'None flagged yet!'}
                  </p>
                ) : (
                  weakTopics.map((t) => (
                    <p key={t.topic} className="text-xs font-semibold text-slate-800 tabular-nums">
                      • {t.topic} ({Math.round((t.correct / Math.max(1, t.attempts)) * 100)}%)
                    </p>
                  ))
                )}
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5 space-y-1.5">
                <p className="text-xs font-extrabold text-emerald-900">
                  {lang === 'hi' ? 'मज़बूत विषय' : 'Strong Topics'}
                </p>
                {strongTopics.length === 0 ? (
                  <p className="text-xs text-slate-600">
                    {lang === 'hi' ? 'कुछ खेल खेलने के बाद दिखेंगे।' : 'Play a few mini-games to build strengths!'}
                  </p>
                ) : (
                  strongTopics.map((t) => (
                    <p key={t.topic} className="text-xs font-semibold text-slate-800 tabular-nums">
                      • {t.topic} ({Math.round((t.correct / Math.max(1, t.attempts)) * 100)}%)
                    </p>
                  ))
                )}
              </div>
            </div>

            {/* Child Nickname & Class */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200">
              <div>
                <label htmlFor="kids-nickname" className="block text-xs font-bold text-slate-600 mb-1">
                  {lang === 'hi' ? 'बच्चे का उपनाम (Nickname)' : 'Child Nickname (no personal info)'}
                </label>
                <input
                  id="kids-nickname"
                  type="text"
                  maxLength={20}
                  value={user.kidsProfile.nickname}
                  onChange={(e) => onUpdateNickname(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900"
                />
              </div>
              <div>
                <label htmlFor="kids-parent-class" className="block text-xs font-bold text-slate-600 mb-1">
                  {lang === 'hi' ? 'कक्षा (1–5)' : 'Kids Class (1–5)'}
                </label>
                <select
                  id="kids-parent-class"
                  value={user.level}
                  onChange={(e) => onChangeKidsClass(e.target.value as KidsClassLevel)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 bg-white"
                >
                  {(['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'] as KidsClassLevel[]).map(
                    (c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>

            {/* Comfort Toggles: Sound & Reduce Motion */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onToggleSound}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
              >
                {user.kidsProfile.soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-teal-700" />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-400" />
                )}
                {lang === 'hi' ? 'ध्वनि:' : 'Sounds:'}{' '}
                {user.kidsProfile.soundEnabled ? 'ON' : 'OFF'}
              </button>

              <button
                type="button"
                onClick={onToggleReduceMotion}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
              >
                {lang === 'hi' ? 'कम एनिमेशन (Reduce Motion):' : 'Reduce Motion:'}{' '}
                {user.kidsProfile.reduceMotion ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Exit Kids Mode back to Class 6+ Standard App */}
            <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-3 flex-wrap">
              <button
                type="button"
                onClick={onExitKidsMode}
                className="rounded-xl border border-teal-700 px-4 py-2.5 text-xs font-bold text-teal-800 hover:bg-teal-50 cursor-pointer"
              >
                {lang === 'hi'
                  ? 'कक्षा 6+ मानक मोड पर जाएँ'
                  : 'Switch to Class 6+ Standard Mode'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-teal-700 px-5 py-2.5 text-xs font-bold text-white hover:bg-teal-800 cursor-pointer"
              >
                {lang === 'hi' ? 'बंद करें' : 'Done'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

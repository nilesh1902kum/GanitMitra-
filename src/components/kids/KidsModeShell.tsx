import React, {useEffect, useState} from 'react';
import {
  Award,
  Clock,
  Gamepad2,
  Map,
  ShieldCheck,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  KidsClassLevel,
  KidsCostumeId,
  KidsMiniGameId,
  Language,
  UserState,
} from '../../types';
import {
  getGameMeta,
  KIDS_MINI_GAMES,
  KidsGameMeta,
  KidsStation,
} from '../../data/kidsCurriculum';
import {tLoc} from '../../data/i18n';
import {isKidsClassLevel} from '../../utils/storage';
import {playKidsSound} from '../../utils/kidsSound';
import {GanuMascot, GanuSpeechCard} from './GanuMascot';
import {KidsObjectIcon} from './KidsVisuals';
import {LearningMapView} from './LearningMapView';
import {PilotLessonView} from './PilotLessonView';
import {RewardsRoomView} from './RewardsRoomView';
import {ParentCornerModal} from './ParentCornerModal';
import {KidsMiniGameRouter} from './games/ShapesTimeMoneyGames';

type KidsTab = 'map' | 'games' | 'rewards';

const LANG_LABEL: Record<Language, string> = {
  en: 'English → हिंदी',
  hi: 'हिंदी → Hinglish',
  hinglish: 'Hinglish → EN',
};

interface KidsModeShellProps {
  user: UserState;
  onCycleLanguage: () => void;
  onChangeKidsClass: (cls: KidsClassLevel) => void;
  onUpdateNickname: (nickname: string) => void;
  onToggleSound: () => void;
  onToggleReduceMotion: () => void;
  onSelectCostume: (costume: KidsCostumeId) => void;
  onCompleteStation: (stationId: string, stickerId: string, starsEarned: number) => void;
  onCompleteMiniGame: (starsEarned: number) => void;
  onRecordTopicAttempt: (topic: string, isCorrect: boolean) => void;
  onTickMinute: () => void;
  onExitKidsMode: () => void;
}

const GameCardIcon: React.FC<{iconKey: KidsGameMeta['iconKey']}> = ({iconKey}) => {
  switch (iconKey) {
    case 'apple':
      return <KidsObjectIcon kind="apple" size={44} />;
    case 'balloon':
      return <KidsObjectIcon kind="balloon" size={44} />;
    case 'mango':
      return <KidsObjectIcon kind="mango" size={44} />;
    case 'laddoo':
    case 'plate':
      return <KidsObjectIcon kind="laddoo" size={44} />;
    case 'coin':
      return <KidsObjectIcon kind="coin" size={44} />;
    case 'frog':
      return (
        <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
          <ellipse cx="24" cy="29" rx="16" ry="12" fill="#22C55E" stroke="#14532D" strokeWidth="2.2" />
          <circle cx="16" cy="17" r="6" fill="#4ADE80" stroke="#14532D" strokeWidth="2" />
          <circle cx="32" cy="17" r="6" fill="#4ADE80" stroke="#14532D" strokeWidth="2" />
          <circle cx="16" cy="17" r="2.2" fill="#0F172A" />
          <circle cx="32" cy="17" r="2.2" fill="#0F172A" />
        </svg>
      );
    case 'shape':
      return (
        <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
          <polygon points="24,6 42,40 6,40" fill="#6366F1" stroke="#312E81" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );
    case 'clock':
      return (
        <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
          <line x1="24" y1="24" x2="24" y2="12" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <line x1="24" y1="24" x2="34" y2="24" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'pattern':
      return <KidsObjectIcon kind="star" size={44} color="#8B5CF6" />;
    case 'rocket':
      return (
        <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M24 5 C32 14, 33 27, 30 35 L18 35 C15 27, 16 14, 24 5 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <circle cx="24" cy="21" r="4.5" fill="#BAE6FD" />
          <path d="M20 35 L24 44 L28 35 Z" fill="#FACC15" />
        </svg>
      );
    case 'blocks':
      return (
        <svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true">
          <rect x="6" y="16" width="16" height="24" rx="3" fill="#14B8A6" stroke="#0F766E" strokeWidth="2" />
          <rect x="25" y="22" width="10" height="18" rx="2" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
          <circle cx="41" cy="35" r="4.5" fill="#EC4899" />
        </svg>
      );
  }
};

export const KidsModeShell: React.FC<KidsModeShellProps> = ({
  user,
  onCycleLanguage,
  onChangeKidsClass,
  onUpdateNickname,
  onToggleSound,
  onToggleReduceMotion,
  onSelectCostume,
  onCompleteStation,
  onCompleteMiniGame,
  onRecordTopicAttempt,
  onTickMinute,
  onExitKidsMode,
}) => {
  const lang = user.language;
  const kidsClass: KidsClassLevel = isKidsClassLevel(user.level)
    ? (user.level as KidsClassLevel)
    : 'Class 1';

  const [activeTab, setActiveTab] = useState<KidsTab>('map');
  const [activeStation, setActiveStation] = useState<KidsStation | null>(null);
  const [activeGameId, setActiveGameId] = useState<KidsMiniGameId | null>(null);
  const [showParentCorner, setShowParentCorner] = useState(false);

  // 10-minute gentle session break reminder
  const [sessionMinutes, setSessionMinutes] = useState(0);
  const [showBreakPrompt, setShowBreakPrompt] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      onTickMinute();
      setSessionMinutes((prev) => {
        const next = prev + 1;
        if (next === 10) {
          setShowBreakPrompt(true);
        }
        return next;
      });
    }, 60000);
    return () => window.clearInterval(interval);
  }, [onTickMinute]);

  const initialDifficulty = kidsClass === 'Class 1' || kidsClass === 'Class 2' ? 1 : 2;

  const handleOpenStation = (station: KidsStation) => {
    playKidsSound('pop', user.kidsProfile.soundEnabled);
    setActiveStation(station);
    setActiveGameId(null);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleOpenGame = (gameId: KidsMiniGameId) => {
    playKidsSound('pop', user.kidsProfile.soundEnabled);
    setActiveGameId(gameId);
    setActiveStation(null);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF0] text-slate-900 pb-20 md:pb-6">
      {/* Friendly Sunny Top Bar (Strictly 3 Clean Zones) */}
      <header className="sticky top-0 z-30 border-b-2 border-amber-200 bg-[#FFFBF0]/95 backdrop-blur">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand */}
          <button
            type="button"
            onClick={() => {
              setActiveStation(null);
              setActiveGameId(null);
              setActiveTab('map');
            }}
            className="text-lg sm:text-xl font-extrabold tracking-tight text-amber-800 whitespace-nowrap shrink-0 cursor-pointer"
            style={{fontFamily: 'var(--font-display)'}}
          >
            {lang === 'hi' ? 'गणितमित्र किड्स' : 'GanitMitra Kids'}
          </button>

          {/* Zone 2: Clean Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-extrabold text-slate-700">
            <button
              type="button"
              onClick={() => {
                setActiveStation(null);
                setActiveGameId(null);
                setActiveTab('map');
              }}
              className={`py-1 border-b-3 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'map' && !activeGameId
                  ? 'border-amber-500 text-amber-900'
                  : 'border-transparent hover:text-amber-800'
              }`}
            >
              {lang === 'hi' ? 'लर्निंग मैप' : 'Learning Map'}
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveStation(null);
                setActiveGameId(null);
                setActiveTab('games');
              }}
              className={`py-1 border-b-3 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'games' || Boolean(activeGameId)
                  ? 'border-amber-500 text-amber-900'
                  : 'border-transparent hover:text-amber-800'
              }`}
            >
              {lang === 'hi' ? '12 मिनी-गेम्स' : 'Mini-Games'}
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveStation(null);
                setActiveGameId(null);
                setActiveTab('rewards');
              }}
              className={`py-1 border-b-3 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'rewards'
                  ? 'border-amber-500 text-amber-900'
                  : 'border-transparent hover:text-amber-800'
              }`}
            >
              {lang === 'hi' ? 'स्टिकर व इनाम' : 'Stickers & Closet'}
            </button>

            <button
              type="button"
              onClick={() => setShowParentCorner(true)}
              className="py-1 border-b-3 border-transparent hover:text-amber-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {lang === 'hi' ? 'माता-पिता' : 'Parents'}
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action — Language Switcher */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={onCycleLanguage}
              className="rounded-2xl bg-amber-500 border-b-3 border-amber-700 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-amber-600 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {LANG_LABEL[lang]}
            </button>
          </div>
        </div>
      </header>

      {/* Quiet Quick Strip for Stars & Sound Toggle */}
      <div className="max-w-4xl w-full mx-auto px-4 pt-3 flex items-center justify-between gap-3 text-xs sm:text-sm font-extrabold text-amber-900">
        <div className="flex items-center gap-3 tabular-nums">
          <span className="inline-flex items-center gap-1 text-amber-800">
            <Star className="w-4 h-4 fill-amber-400 text-amber-600" />
            {user.stars}
          </span>
          <span aria-hidden="true">·</span>
          <span>{kidsClass}</span>
          <span aria-hidden="true">·</span>
          <span>{user.kidsProfile.nickname}</span>
        </div>

        <button
          type="button"
          onClick={onToggleSound}
          className="inline-flex items-center gap-1.5 rounded-xl bg-white border-2 border-amber-200 px-3 py-1.5 text-xs font-extrabold text-slate-700 hover:bg-amber-50 cursor-pointer"
          aria-label="Toggle sound effects"
        >
          {user.kidsProfile.soundEnabled ? (
            <>
              <Volume2 className="w-4 h-4 text-emerald-600" />
              {lang === 'hi' ? 'आवाज़ चालू' : 'Sound ON'}
            </>
          ) : (
            <>
              <VolumeX className="w-4 h-4 text-slate-400" />
              {lang === 'hi' ? 'आवाज़ बंद' : 'Sound OFF'}
            </>
          )}
        </button>
      </div>

      {/* Main Active Area */}
      <main className="flex-1">
        {/* Pilot Chapter 5-Step Story Lesson */}
        {activeStation?.hasFullLesson ? (
          <PilotLessonView
            language={lang}
            costume={user.kidsProfile.activeCostume}
            soundEnabled={user.kidsProfile.soundEnabled}
            reduceMotion={user.kidsProfile.reduceMotion}
            onRecordAttempt={onRecordTopicAttempt}
            onCompleteStation={(stars) => {
              onCompleteStation(activeStation.id, activeStation.rewardStickerId, stars);
              setActiveStation(null);
              setActiveTab('map');
            }}
            onBack={() => setActiveStation(null)}
          />
        ) : activeStation ? (
          /* Other Stations launch their tailored adaptive mini-game */
          <KidsMiniGameRouter
            gameId={activeStation.gameId}
            language={lang}
            costume={user.kidsProfile.activeCostume}
            soundEnabled={user.kidsProfile.soundEnabled}
            reduceMotion={user.kidsProfile.reduceMotion}
            initialDifficulty={initialDifficulty}
            topicTag={activeStation.topicTag}
            onRecordAttempt={onRecordTopicAttempt}
            onComplete={(stars) => {
              onCompleteStation(activeStation.id, activeStation.rewardStickerId, stars);
              setActiveStation(null);
              setActiveTab('map');
            }}
            onBack={() => setActiveStation(null)}
          />
        ) : activeGameId ? (
          /* Direct Play from the 12 Mini-Games Arcade */
          <KidsMiniGameRouter
            gameId={activeGameId}
            language={lang}
            costume={user.kidsProfile.activeCostume}
            soundEnabled={user.kidsProfile.soundEnabled}
            reduceMotion={user.kidsProfile.reduceMotion}
            initialDifficulty={initialDifficulty}
            topicTag={getGameMeta(activeGameId).topicTag}
            onRecordAttempt={onRecordTopicAttempt}
            onComplete={(stars) => {
              onCompleteMiniGame(stars);
              setActiveGameId(null);
            }}
            onBack={() => setActiveGameId(null)}
          />
        ) : activeTab === 'map' ? (
          <LearningMapView
            language={lang}
            classLevel={kidsClass}
            nickname={user.kidsProfile.nickname}
            costume={user.kidsProfile.activeCostume}
            reduceMotion={user.kidsProfile.reduceMotion}
            completedStationIds={user.kidsProfile.completedStationIds}
            onChangeClass={onChangeKidsClass}
            onSelectStation={handleOpenStation}
          />
        ) : activeTab === 'games' ? (
          <div className="max-w-4xl mx-auto px-4 py-5 space-y-5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {lang === 'hi' ? '12 मज़ेदार गणित खेल' : '12 Fun Maths Mini-Games'}
            </h1>
            <GanuSpeechCard
              message={
                lang === 'hi'
                  ? 'कोई भी खेल चुनो! हर खेल में 5 छोटे राउंड हैं और कोई लाल निशान नहीं!'
                  : lang === 'hinglish'
                    ? 'Koi bhi game chuno! Har game mein 5 chhote rounds hain aur bilkul dar nahi!'
                    : 'Pick any game to play! Every game has 5 quick rounds and adapts to your pace!'
              }
              language={lang}
              mood="happy"
              costume={user.kidsProfile.activeCostume}
              reduceMotion={user.kidsProfile.reduceMotion}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {KIDS_MINI_GAMES.map((game) => (
                <button
                  key={game.id}
                  type="button"
                  onClick={() => handleOpenGame(game.id)}
                  className={`rounded-3xl border-3 ${game.colorBg} ${game.colorBorder} p-5 text-left flex items-center gap-4 hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-xs cursor-pointer`}
                >
                  <div className="w-16 h-16 rounded-2xl bg-white border-2 border-white flex items-center justify-center shrink-0">
                    <GameCardIcon iconKey={game.iconKey} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                      {tLoc(game.title, lang)}
                    </h2>
                    <p className="text-xs sm:text-sm font-semibold text-slate-700 mt-0.5">
                      {tLoc(game.shortDesc, lang)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <RewardsRoomView
            language={lang}
            stars={user.stars}
            streakDays={user.streakDays}
            activeCostume={user.kidsProfile.activeCostume}
            earnedStickers={user.kidsProfile.earnedStickers}
            reduceMotion={user.kidsProfile.reduceMotion}
            onSelectCostume={onSelectCostume}
          />
        )}
      </main>

      {/* Compact Mobile Bottom Thumb Navigation (<= 60px, bright & touch-first) */}
      <nav
        aria-label="Kids Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 h-15 border-t-2 border-amber-200 bg-white/95 backdrop-blur grid grid-cols-4"
      >
        <button
          type="button"
          onClick={() => {
            setActiveStation(null);
            setActiveGameId(null);
            setActiveTab('map');
          }}
          className={`flex flex-col items-center justify-center gap-0.5 text-xs font-extrabold cursor-pointer ${
            activeTab === 'map' && !activeGameId ? 'text-amber-700' : 'text-slate-500'
          }`}
        >
          <Map className="w-5 h-5" />
          <span>{lang === 'hi' ? 'मैप' : 'Map'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveStation(null);
            setActiveGameId(null);
            setActiveTab('games');
          }}
          className={`flex flex-col items-center justify-center gap-0.5 text-xs font-extrabold cursor-pointer ${
            activeTab === 'games' || Boolean(activeGameId) ? 'text-amber-700' : 'text-slate-500'
          }`}
        >
          <Gamepad2 className="w-5 h-5" />
          <span>{lang === 'hi' ? 'खेल' : 'Games'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveStation(null);
            setActiveGameId(null);
            setActiveTab('rewards');
          }}
          className={`flex flex-col items-center justify-center gap-0.5 text-xs font-extrabold cursor-pointer ${
            activeTab === 'rewards' ? 'text-amber-700' : 'text-slate-500'
          }`}
        >
          <Award className="w-5 h-5" />
          <span>{lang === 'hi' ? 'इनाम' : 'Stickers'}</span>
        </button>

        <button
          type="button"
          onClick={() => setShowParentCorner(true)}
          className="flex flex-col items-center justify-center gap-0.5 text-xs font-extrabold text-slate-500 cursor-pointer"
        >
          <ShieldCheck className="w-5 h-5" />
          <span>{lang === 'hi' ? 'पैरेंट्स' : 'Parents'}</span>
        </button>
      </nav>

      {/* 10-Minute Gentle Break Reminder Modal */}
      {showBreakPrompt && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-w-md w-full rounded-3xl border-4 border-emerald-300 bg-white p-6 text-center space-y-4 shadow-xl">
            <div className="flex justify-center">
              <GanuMascot
                mood="cheering"
                costume={user.kidsProfile.activeCostume}
                size="lg"
                animate={!user.kidsProfile.reduceMotion}
              />
            </div>
            <p className="text-xs font-extrabold text-emerald-700 flex items-center justify-center gap-1">
              <Clock className="w-4 h-4" />
              {sessionMinutes} {lang === 'hi' ? 'मिनट पूरे हुए!' : 'minutes of awesome learning!'}
            </p>
            <h2 className="text-2xl font-extrabold text-slate-900">
              {lang === 'hi'
                ? 'बहुत बढ़िया! अब थोड़ा आराम करो।'
                : languageBreakTitle(lang)}
            </h2>
            <p className="text-sm font-semibold text-slate-600">
              {lang === 'hi'
                ? 'थोड़ा पानी पियो, आँखों को आराम दो और हाथ-पैर फैलाओ!'
                : 'Drink some water, rest your eyes, and do a big happy stretch!'}
            </p>
            <button
              type="button"
              onClick={() => {
                setShowBreakPrompt(false);
                setSessionMinutes(0);
              }}
              className="w-full rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 py-3.5 text-base font-extrabold text-white hover:bg-emerald-600 cursor-pointer"
            >
              {lang === 'hi' ? 'ठीक है, मैं तैयार हूँ!' : 'Okay, I Took a Little Break!'}
            </button>
          </div>
        </div>
      )}

      {/* Maths-Gated Parent Corner */}
      {showParentCorner && (
        <ParentCornerModal
          user={user}
          onClose={() => setShowParentCorner(false)}
          onUpdateNickname={onUpdateNickname}
          onChangeKidsClass={onChangeKidsClass}
          onToggleSound={onToggleSound}
          onToggleReduceMotion={onToggleReduceMotion}
          onExitKidsMode={() => {
            setShowParentCorner(false);
            onExitKidsMode();
          }}
        />
      )}
    </div>
  );
};

function languageBreakTitle(lang: Language): string {
  if (lang === 'hinglish') return 'Great job! Thoda sa break le lo.';
  return 'Great job! Take a little break.';
}

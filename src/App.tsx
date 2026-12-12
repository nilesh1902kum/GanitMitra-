import React, {useEffect, useState} from 'react';
import {
  BarChart3,
  BookOpen,
  Compass,
  Home,
  MessageSquare,
  Moon,
  PenTool,
  Sun,
  Type as TypeIcon,
} from 'lucide-react';
import {
  ActiveView,
  Chapter,
  KidsClassLevel,
  KidsCostumeId,
  Language,
  MathLevel,
  MockTestResult,
  UserState,
  VisualToolId,
} from './types';
import {tLoc, UI_COPY} from './data/i18n';
import {
  addMockTestResult,
  getTodayISO,
  isKidsClassLevel,
  loadUserState,
  recordTopicAttempt,
  saveUserState,
} from './utils/storage';
import {HomeView} from './components/HomeView';
import {AITutorView} from './components/AITutorView';
import {LearningPathView} from './components/LearningPathView';
import {MathsLibraryView} from './components/MathsLibraryView';
import {KidsModeShell} from './components/kids/KidsModeShell';
import {VisualLabView} from './components/VisualLabView';
import {PracticeView} from './components/PracticeView';
import {ProgressView} from './components/ProgressView';
import {PlacementModal} from './components/PlacementModal';
import {OfflineIndicator} from './components/PWAControls';

const LANG_ORDER: Language[] = ['en', 'hi', 'hinglish'];
const LANG_LABEL: Record<Language, string> = {
  en: 'English → हिंदी',
  hi: 'हिंदी → Hinglish',
  hinglish: 'Hinglish → EN',
};

export default function App() {
  const [user, setUser] = useState<UserState>(() => loadUserState());
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [tutorInitialPrompt, setTutorInitialPrompt] = useState<string>('');
  const [visualInitialTool, setVisualInitialTool] = useState<VisualToolId>('fraction_pizza');
  const [practiceTopicFilter, setPracticeTopicFilter] = useState<string | undefined>(undefined);
  const [showPlacement, setShowPlacement] = useState(false);

  // Sync persistence + accessibility classes on <html>
  useEffect(() => {
    saveUserState(user);
    document.documentElement.classList.toggle('dark', !user.kidsMode && user.darkMode);
    document.documentElement.classList.toggle('large-font', user.largeFont);
    document.documentElement.classList.toggle('reduce-motion', user.kidsProfile.reduceMotion);
  }, [user]);

  const cycleLanguage = () => {
    setUser((prev) => {
      const idx = LANG_ORDER.indexOf(prev.language);
      const next = LANG_ORDER[(idx + 1) % LANG_ORDER.length];
      return {...prev, language: next};
    });
  };

  const handleSelectLevel = (level: MathLevel) => {
    const enterKids = isKidsClassLevel(level);
    setUser((prev) => ({
      ...prev,
      level,
      kidsMode: enterKids,
    }));
    if (enterKids) {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  const handleEnterKidsMode = (cls: KidsClassLevel = 'Class 1') => {
    setUser((prev) => ({
      ...prev,
      level: isKidsClassLevel(prev.level) ? prev.level : cls,
      kidsMode: true,
    }));
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleExitKidsMode = () => {
    setUser((prev) => ({
      ...prev,
      kidsMode: false,
      level: isKidsClassLevel(prev.level) ? 'Class 6' : prev.level,
    }));
    setActiveView('home');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleCompleteKidsStation = (stationId: string, stickerId: string, starsEarned: number) => {
    setUser((prev) => {
      const completed = prev.kidsProfile.completedStationIds.includes(stationId)
        ? prev.kidsProfile.completedStationIds
        : [...prev.kidsProfile.completedStationIds, stationId];
      const stickers = prev.kidsProfile.earnedStickers.includes(stickerId)
        ? prev.kidsProfile.earnedStickers
        : [...prev.kidsProfile.earnedStickers, stickerId];
      return {
        ...prev,
        stars: prev.stars + starsEarned,
        kidsProfile: {
          ...prev.kidsProfile,
          completedStationIds: completed,
          earnedStickers: stickers,
          gamesPlayed: prev.kidsProfile.gamesPlayed + 1,
        },
      };
    });
  };

  const handleCompleteKidsMiniGame = (starsEarned: number) => {
    setUser((prev) => ({
      ...prev,
      stars: prev.stars + starsEarned,
      kidsProfile: {
        ...prev.kidsProfile,
        gamesPlayed: prev.kidsProfile.gamesPlayed + 1,
      },
    }));
  };

  const handleTickKidsMinute = React.useCallback(() => {
    const today = getTodayISO();
    setUser((prev) => ({
      ...prev,
      kidsProfile: {
        ...prev.kidsProfile,
        totalMinutesSpent: prev.kidsProfile.totalMinutesSpent + 1,
        todayMinutesSpent:
          prev.kidsProfile.lastKidsDate === today ? prev.kidsProfile.todayMinutesSpent + 1 : 1,
        lastKidsDate: today,
      },
    }));
  }, []);

  const handleSetFearLevel = (fearLevel: number) => {
    setUser((prev) => ({...prev, fearLevel}));
  };

  const handleToggleCompleteChapter = (chapterId: string) => {
    setUser((prev) => {
      const exists = prev.completedChapterIds.includes(chapterId);
      const nextIds = exists
        ? prev.completedChapterIds.filter((id) => id !== chapterId)
        : [...prev.completedChapterIds, chapterId];
      return {
        ...prev,
        completedChapterIds: nextIds,
        stars: exists ? prev.stars : prev.stars + 15,
      };
    });
  };

  const handleToggleSaveOffline = (chapterId: string) => {
    setUser((prev) => {
      const exists = prev.savedOfflineChapterIds.includes(chapterId);
      return {
        ...prev,
        savedOfflineChapterIds: exists
          ? prev.savedOfflineChapterIds.filter((id) => id !== chapterId)
          : [...prev.savedOfflineChapterIds, chapterId],
      };
    });
  };

  const handleToggleLibraryBookmark = (topicId: string) => {
    setUser((prev) => {
      const exists = prev.bookmarkedLibraryTopicIds.includes(topicId);
      return {
        ...prev,
        bookmarkedLibraryTopicIds: exists
          ? prev.bookmarkedLibraryTopicIds.filter((id) => id !== topicId)
          : [...prev.bookmarkedLibraryTopicIds, topicId],
      };
    });
  };

  const handleToggleLibraryComplete = (topicId: string) => {
    setUser((prev) => {
      const exists = prev.completedLibraryTopicIds.includes(topicId);
      return {
        ...prev,
        completedLibraryTopicIds: exists
          ? prev.completedLibraryTopicIds.filter((id) => id !== topicId)
          : [...prev.completedLibraryTopicIds, topicId],
        stars: exists ? prev.stars : prev.stars + 15,
      };
    });
  };

  const handleAskTutor = (prompt: string) => {
    setTutorInitialPrompt(prompt);
    setActiveView('tutor');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleOpenVisual = (tool: VisualToolId) => {
    setVisualInitialTool(tool);
    setActiveView('visuals');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handlePracticeChapter = (chapter: Chapter) => {
    setPracticeTopicFilter(tLoc(chapter.title, user.language));
    setActiveView('practice');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleQuestionAsked = (topic: string) => {
    setUser((prev) => ({
      ...prev,
      tutorQuestionsAsked: prev.tutorQuestionsAsked + 1,
      stars: prev.stars + 5,
      topicStats: prev.topicStats[topic]
        ? prev.topicStats
        : {
            ...prev.topicStats,
            [topic]: {
              topic,
              attempts: 1,
              correct: 1,
              lastPracticed: Date.now(),
              needsRevision: false,
            },
          },
    }));
  };

  const handleRecordTopicAttempt = (topic: string, isCorrect: boolean) => {
    setUser((prev) => recordTopicAttempt(prev, topic, isCorrect));
  };

  const handleCompleteDaily = () => {
    const today = getTodayISO();
    setUser((prev) => {
      if (prev.dailyChallengeDoneDate === today) return prev;
      return {
        ...prev,
        dailyChallengeDoneDate: today,
        stars: prev.stars + 25,
      };
    });
  };

  const handleCompleteMockTest = (result: MockTestResult) => {
    setUser((prev) => addMockTestResult(prev, result));
  };

  const handlePlacementDone = (recommendedLevel: MathLevel, weakTopics: string[]) => {
    setUser((prev) => {
      const updatedStats = {...prev.topicStats};
      weakTopics.forEach((topic) => {
        if (!updatedStats[topic]) {
          updatedStats[topic] = {
            topic,
            attempts: 1,
            correct: 0,
            lastPracticed: Date.now(),
            needsRevision: true,
          };
        }
      });
      return {
        ...prev,
        level: recommendedLevel,
        placementCompleted: true,
        stars: prev.stars + 15,
        topicStats: updatedStats,
      };
    });
    setShowPlacement(false);
    setActiveView('learn');
  };

  const navItems: Array<{id: ActiveView; label: string; icon: React.ReactNode}> = [
    {id: 'tutor', label: tLoc(UI_COPY.nav.tutor, user.language), icon: <MessageSquare className="w-4 h-4" />},
    {id: 'library', label: tLoc(UI_COPY.nav.library, user.language), icon: <BookOpen className="w-4 h-4" />},
    {id: 'visuals', label: tLoc(UI_COPY.nav.visuals, user.language), icon: <Compass className="w-4 h-4" />},
    {id: 'practice', label: tLoc(UI_COPY.nav.practice, user.language), icon: <PenTool className="w-4 h-4" />},
    {id: 'progress', label: tLoc(UI_COPY.nav.progress, user.language), icon: <BarChart3 className="w-4 h-4" />},
  ];

  if (user.kidsMode) {
    return (
      <>
        <KidsModeShell
          user={user}
          onCycleLanguage={cycleLanguage}
          onChangeKidsClass={(cls) => setUser((p) => ({...p, level: cls}))}
          onUpdateNickname={(nickname) =>
            setUser((p) => ({...p, kidsProfile: {...p.kidsProfile, nickname}}))
          }
          onToggleSound={() =>
            setUser((p) => ({
              ...p,
              kidsProfile: {...p.kidsProfile, soundEnabled: !p.kidsProfile.soundEnabled},
            }))
          }
          onToggleReduceMotion={() =>
            setUser((p) => ({
              ...p,
              kidsProfile: {...p.kidsProfile, reduceMotion: !p.kidsProfile.reduceMotion},
            }))
          }
          onSelectCostume={(activeCostume: KidsCostumeId) =>
            setUser((p) => ({...p, kidsProfile: {...p.kidsProfile, activeCostume}}))
          }
          onCompleteStation={handleCompleteKidsStation}
          onCompleteMiniGame={handleCompleteKidsMiniGame}
          onRecordTopicAttempt={handleRecordTopicAttempt}
          onTickMinute={handleTickKidsMinute}
          onExitKidsMode={handleExitKidsMode}
        />
        <OfflineIndicator lang={user.language} />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9F8] dark:bg-[#0D1416] text-slate-900 dark:text-slate-100 pb-16 md:pb-0">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800 bg-[#F6F9F8]/95 dark:bg-[#0D1416]/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              setActiveView('home');
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            className="text-lg sm:text-xl font-bold tracking-tight text-teal-800 dark:text-teal-300 whitespace-nowrap shrink-0 cursor-pointer"
            style={{fontFamily: 'var(--font-display)'}}
          >
            {tLoc(UI_COPY.brand, user.language)}
          </button>

          {/* Zone 2: 5 clean single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            {navItems.map((item) => {
              const active =
                activeView === item.id || (item.id === 'library' && activeView === 'learn');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveView(item.id);
                    window.scrollTo({top: 0, behavior: 'smooth'});
                  }}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-teal-700 dark:border-teal-400 text-slate-950 dark:text-white font-semibold'
                      : 'border-transparent hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action — One-Click Language Switcher */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={cycleLanguage}
              className="rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Switch language between English, Hindi, and Hinglish"
            >
              {LANG_LABEL[user.language]}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {activeView === 'home' && (
          <HomeView
            user={user}
            onNavigate={(view) => {
              setActiveView(view);
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            onSetFearLevel={handleSetFearLevel}
            onSelectLevel={handleSelectLevel}
            onOpenPlacement={() => setShowPlacement(true)}
            onEnterKidsMode={() => handleEnterKidsMode('Class 1')}
          />
        )}

        {activeView === 'tutor' && (
          <AITutorView
            language={user.language}
            level={user.level}
            fearLevel={user.fearLevel}
            initialPrompt={tutorInitialPrompt}
            onClearInitialPrompt={() => setTutorInitialPrompt('')}
            onQuestionAsked={handleQuestionAsked}
            onRecordTopicAttempt={handleRecordTopicAttempt}
          />
        )}

        {activeView === 'library' && (
          <MathsLibraryView
            language={user.language}
            fearLevel={user.fearLevel}
            bookmarkedTopicIds={user.bookmarkedLibraryTopicIds}
            completedTopicIds={user.completedLibraryTopicIds}
            onToggleBookmark={handleToggleLibraryBookmark}
            onToggleComplete={handleToggleLibraryComplete}
            onAskTutor={handleAskTutor}
            onRecordTopicAttempt={handleRecordTopicAttempt}
            onOpenLearningPath={() => {
              setActiveView('learn');
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
          />
        )}

        {activeView === 'learn' && (
          <LearningPathView
            language={user.language}
            level={user.level}
            completedChapterIds={user.completedChapterIds}
            savedOfflineChapterIds={user.savedOfflineChapterIds}
            topicStats={user.topicStats}
            onSelectLevel={handleSelectLevel}
            onToggleCompleteChapter={handleToggleCompleteChapter}
            onToggleSaveOffline={handleToggleSaveOffline}
            onOpenVisualTool={handleOpenVisual}
            onAskTutorAbout={handleAskTutor}
            onPracticeChapter={handlePracticeChapter}
          />
        )}

        {activeView === 'visuals' && (
          <VisualLabView language={user.language} initialTool={visualInitialTool} />
        )}

        {activeView === 'practice' && (
          <PracticeView
            language={user.language}
            level={user.level}
            initialTopicFilter={practiceTopicFilter}
            dailyChallengeDoneDate={user.dailyChallengeDoneDate}
            onRecordAttempt={handleRecordTopicAttempt}
            onCompleteDailyChallenge={handleCompleteDaily}
            onCompleteMockTest={handleCompleteMockTest}
            onAskTutor={handleAskTutor}
          />
        )}

        {activeView === 'progress' && (
          <ProgressView
            user={user}
            onUpdateName={(name) => setUser((p) => ({...p, learnerName: name}))}
            onToggleDarkMode={() => setUser((p) => ({...p, darkMode: !p.darkMode}))}
            onToggleLargeFont={() => setUser((p) => ({...p, largeFont: !p.largeFont}))}
            onOpenTutorWithTopic={(topic) =>
              handleAskTutor(
                user.language === 'hi'
                  ? `कृपया मुझे ${topic} बिल्कुल आसान तरीके से दोहराने में मदद करें।`
                  : `Help me revise ${topic} gently from the basics with clear steps.`
              )
            }
          />
        )}
      </main>

      {/* Quiet Footer with Accessibility Toggles */}
      <footer className="mt-12 border-t border-slate-200 dark:border-slate-800 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            {tLoc(UI_COPY.brand, user.language)} — {tLoc(UI_COPY.tagline, user.language)}
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setUser((p) => ({...p, largeFont: !p.largeFont}))}
              className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              <TypeIcon className="w-3.5 h-3.5" />
              {tLoc(UI_COPY.accessibility.largeText, user.language)}
            </button>
            <button
              type="button"
              onClick={() => setUser((p) => ({...p, darkMode: !p.darkMode}))}
              className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              {user.darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              {user.darkMode
                ? tLoc(UI_COPY.accessibility.lightMode, user.language)
                : tLoc(UI_COPY.accessibility.darkMode, user.language)}
            </button>
          </div>
        </div>
      </footer>

      {/* Compact Mobile Bottom Thumb Navigation (<= 56px, well under 15% mobile sticky cap) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 h-14 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur grid grid-cols-6"
      >
        <button
          type="button"
          onClick={() => setActiveView('home')}
          className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium cursor-pointer ${
            activeView === 'home' ? 'text-teal-700 dark:text-teal-400' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Home className="w-4 h-4" />
          <span className="truncate max-w-full px-0.5">{tLoc(UI_COPY.nav.home, user.language)}</span>
        </button>
        {navItems.map((item) => {
          const active =
            activeView === item.id || (item.id === 'library' && activeView === 'learn');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveView(item.id);
                window.scrollTo({top: 0, behavior: 'smooth'});
              }}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium cursor-pointer ${
                active
                  ? 'text-teal-700 dark:text-teal-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {item.icon}
              <span className="truncate max-w-full px-0.5">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Stress-Free Placement Test Modal */}
      {showPlacement && (
        <PlacementModal
          language={user.language}
          onClose={() => setShowPlacement(false)}
          onComplete={handlePlacementDone}
        />
      )}

      {/* Offline Connectivity Banner */}
      <OfflineIndicator lang={user.language} />
    </div>
  );
}

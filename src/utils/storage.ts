import {Language, MathLevel, MockTestResult, UserState} from '../types';

const STORAGE_KEY = 'ganitmitra_state_v1';

export function getTodayISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export const KIDS_CLASSES: MathLevel[] = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'];

export function isKidsClassLevel(level: MathLevel): boolean {
  return KIDS_CLASSES.includes(level);
}

export function getDefaultUserState(): UserState {
  const today = getTodayISO();
  return {
    learnerName: 'Learner',
    language: 'en',
    level: 'Class 8',
    kidsMode: false,
    kidsProfile: {
      nickname: 'Little Star',
      soundEnabled: true,
      reduceMotion: false,
      activeCostume: 'starter',
      unlockedCostumes: ['starter'],
      earnedStickers: ['welcome_owl'],
      completedStationIds: [],
      gamesPlayed: 0,
      totalMinutesSpent: 0,
      todayMinutesSpent: 0,
      lastKidsDate: today,
    },
    fearLevel: 3,
    darkMode: false,
    largeFont: false,
    stars: 20,
    streakDays: 1,
    lastActiveDate: today,
    dailyChallengeDoneDate: '',
    completedChapterIds: [],
    savedOfflineChapterIds: ['c4-fractions', 'c8-linear-eq'],
    bookmarkedLibraryTopicIds: ['fnd-counting-zero'],
    completedLibraryTopicIds: [],
    topicStats: {
      Fractions: {
        topic: 'Fractions',
        attempts: 4,
        correct: 2,
        lastPracticed: Date.now() - 86400000,
        needsRevision: true,
      },
      'Linear Equations': {
        topic: 'Linear Equations',
        attempts: 5,
        correct: 4,
        lastPracticed: Date.now() - 43200000,
        needsRevision: false,
      },
    },
    mockTests: [],
    placementCompleted: false,
    tutorQuestionsAsked: 0,
  };
}

export function loadUserState(): UserState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultUserState();
    const parsed = JSON.parse(raw) as Partial<UserState>;
    const defaults = getDefaultUserState();
    const today = getTodayISO();
    const parsedKids = parsed.kidsProfile;
    const mergedKids = {
      ...defaults.kidsProfile,
      ...(parsedKids || {}),
      unlockedCostumes: Array.isArray(parsedKids?.unlockedCostumes)
        ? parsedKids.unlockedCostumes
        : defaults.kidsProfile.unlockedCostumes,
      earnedStickers: Array.isArray(parsedKids?.earnedStickers)
        ? parsedKids.earnedStickers
        : defaults.kidsProfile.earnedStickers,
      completedStationIds: Array.isArray(parsedKids?.completedStationIds)
        ? parsedKids.completedStationIds
        : [],
      todayMinutesSpent:
        parsedKids?.lastKidsDate === today ? parsedKids.todayMinutesSpent || 0 : 0,
      lastKidsDate: today,
    };

    const merged: UserState = {
      ...defaults,
      ...parsed,
      kidsMode: Boolean(parsed.kidsMode),
      kidsProfile: mergedKids,
      topicStats: parsed.topicStats ?? defaults.topicStats,
      mockTests: Array.isArray(parsed.mockTests) ? parsed.mockTests : [],
      completedChapterIds: Array.isArray(parsed.completedChapterIds) ? parsed.completedChapterIds : [],
      savedOfflineChapterIds: Array.isArray(parsed.savedOfflineChapterIds)
        ? parsed.savedOfflineChapterIds
        : defaults.savedOfflineChapterIds,
      bookmarkedLibraryTopicIds: Array.isArray(parsed.bookmarkedLibraryTopicIds)
        ? parsed.bookmarkedLibraryTopicIds
        : defaults.bookmarkedLibraryTopicIds,
      completedLibraryTopicIds: Array.isArray(parsed.completedLibraryTopicIds)
        ? parsed.completedLibraryTopicIds
        : [],
    };

    // Update streak smoothly if active on a new day
    if (merged.lastActiveDate !== today) {
      const prev = new Date(merged.lastActiveDate);
      const now = new Date(today);
      const diffDays = Math.round((now.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        merged.streakDays = (merged.streakDays || 1) + 1;
      } else if (diffDays > 1) {
        merged.streakDays = 1;
      }
      merged.lastActiveDate = today;
    }
    return merged;
  } catch {
    return getDefaultUserState();
  }
}

export function saveUserState(state: UserState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function recordTopicAttempt(state: UserState, topic: string, isCorrect: boolean): UserState {
  const cleanTopic = topic.trim() || 'General Maths';
  const existing = state.topicStats[cleanTopic] ?? {
    topic: cleanTopic,
    attempts: 0,
    correct: 0,
    lastPracticed: Date.now(),
    needsRevision: false,
  };
  const nextAttempts = existing.attempts + 1;
  const nextCorrect = existing.correct + (isCorrect ? 1 : 0);
  const accuracy = nextAttempts > 0 ? nextCorrect / nextAttempts : 0;

  return {
    ...state,
    stars: state.stars + (isCorrect ? 10 : 2), // even trying earns +2 courage stars!
    topicStats: {
      ...state.topicStats,
      [cleanTopic]: {
        topic: cleanTopic,
        attempts: nextAttempts,
        correct: nextCorrect,
        lastPracticed: Date.now(),
        needsRevision: accuracy < 0.7,
      },
    },
  };
}

export function addMockTestResult(state: UserState, result: MockTestResult): UserState {
  return {
    ...state,
    stars: state.stars + result.correctCount * 12 + 10,
    mockTests: [result, ...state.mockTests].slice(0, 20),
  };
}

export function computeBadges(state: UserState) {
  const totalAttempts = Object.values(state.topicStats).reduce((acc, s) => acc + s.attempts, 0);
  const strongTopics = Object.values(state.topicStats).filter((s) => s.attempts >= 3 && s.correct / s.attempts >= 0.75).length;

  return [
    {
      id: 'first-step',
      title: {en: 'Courageous First Step', hi: 'पहला साहसी कदम', hinglish: 'First Courageous Step'},
      description: {
        en: 'Asked your first question or practiced a problem without fear.',
        hi: 'बिना डर के पहला सवाल पूछा या अभ्यास किया।',
        hinglish: 'Bina dar ke pehla question poocha ya practice ki.',
      },
      unlocked: state.tutorQuestionsAsked >= 1 || totalAttempts >= 1,
    },
    {
      id: 'streak-3',
      title: {en: 'Steady Habit', hi: 'नियमित अभ्यास', hinglish: 'Steady Habit'},
      description: {
        en: 'Keep learning for 3 days or complete a Daily Challenge.',
        hi: '3 दिन लगातार सीखें या दैनिक चुनौती पूरी करें।',
        hinglish: '3 din streak banao ya Daily Challenge poora karo.',
      },
      unlocked: state.streakDays >= 3 || Boolean(state.dailyChallengeDoneDate),
    },
    {
      id: 'chapter-builder',
      title: {en: 'Concept Builder', hi: 'अवधारणा निर्माता', hinglish: 'Concept Builder'},
      description: {
        en: 'Complete at least 2 full chapters in your Learning Path.',
        hi: 'लर्निंग पाथ में कम से कम 2 अध्याय पूरे करें।',
        hinglish: 'Learning Path mein kam se kam 2 chapters complete karo.',
      },
      unlocked: state.completedChapterIds.length >= 2,
    },
    {
      id: 'exam-calm',
      title: {en: 'Calm Under Timer', hi: 'शांत परीक्षार्थी', hinglish: 'Calm Under Timer'},
      description: {
        en: 'Finish a timed mock test and review its solutions.',
        hi: 'एक समयबद्ध मॉक टेस्ट पूरा करें और हल देखें।',
        hinglish: 'Ek timed mock test poora karo aur solutions dekho.',
      },
      unlocked: state.mockTests.length >= 1,
    },
    {
      id: 'mastery-star',
      title: {en: 'Fear Conqueror', hi: 'गणित मित्र विजेता', hinglish: 'Fear Conqueror'},
      description: {
        en: 'Earn 100+ stars and build mastery in 2+ maths topics.',
        hi: '100+ सितारे कमाएं और 2+ विषयों में दक्षता पाएं।',
        hinglish: '100+ stars kamao aur 2+ topics mein strong bano.',
      },
      unlocked: state.stars >= 100 && strongTopics >= 2,
    },
  ];
}

export function getLearnerRank(stars: number, lang: Language): {levelNum: number; title: string; nextThreshold: number} {
  if (stars >= 400) {
    return {
      levelNum: 5,
      title: lang === 'hi' ? 'गणित मार्गदर्शक' : lang === 'hinglish' ? 'Ganit Guide' : 'Maths Guide',
      nextThreshold: 600,
    };
  }
  if (stars >= 220) {
    return {
      levelNum: 4,
      title: lang === 'hi' ? 'तर्क साधक' : lang === 'hinglish' ? 'Logic Builder' : 'Logic Builder',
      nextThreshold: 400,
    };
  }
  if (stars >= 110) {
    return {
      levelNum: 3,
      title: lang === 'hi' ? 'आत्मविश्वासी शिक्षार्थी' : lang === 'hinglish' ? 'Confident Solver' : 'Confident Solver',
      nextThreshold: 220,
    };
  }
  if (stars >= 45) {
    return {
      levelNum: 2,
      title: lang === 'hi' ? 'जिज्ञासु खोजी' : lang === 'hinglish' ? 'Curious Explorer' : 'Curious Explorer',
      nextThreshold: 110,
    };
  }
  return {
    levelNum: 1,
    title: lang === 'hi' ? 'नया मित्र' : lang === 'hinglish' ? 'Warm Starter' : 'Warm Starter',
    nextThreshold: 45,
  };
}

export const ALL_LEVELS: MathLevel[] = [
  'Adult Beginner',
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12',
  'JEE',
  'NEET',
  'Olympiad',
];

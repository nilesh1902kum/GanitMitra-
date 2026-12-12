export type Language = 'en' | 'hi' | 'hinglish';

export type MathLevel =
  | 'Class 1'
  | 'Class 2'
  | 'Class 3'
  | 'Class 4'
  | 'Class 5'
  | 'Class 6'
  | 'Class 7'
  | 'Class 8'
  | 'Class 9'
  | 'Class 10'
  | 'Class 11'
  | 'Class 12'
  | 'JEE'
  | 'NEET'
  | 'Olympiad'
  | 'Adult Beginner';

export type ActiveView = 'home' | 'library' | 'tutor' | 'learn' | 'visuals' | 'practice' | 'progress';

export type VisualToolId = 'fraction_pizza' | 'number_line' | 'graph_plotter' | 'geometry_angles';

export type Difficulty = 'easy' | 'medium' | 'hard' | 'exam';

export type ExamStyle = 'Boards' | 'JEE Main' | 'JEE Advanced' | 'NEET' | 'Olympiad' | 'Friendly';

export interface LocalizedText {
  en: string;
  hi: string;
  hinglish: string;
}

export interface FormulaItem {
  label: LocalizedText;
  latex: string;
}

export interface WorkedExample {
  problem: LocalizedText;
  steps: LocalizedText[];
  answer: string;
}

export interface Chapter {
  id: string;
  level: MathLevel;
  number: number;
  title: LocalizedText;
  summary: LocalizedText;
  prerequisites: string[]; // chapter IDs or foundational concept keys
  prerequisiteLabel?: LocalizedText;
  visualTool: VisualToolId;
  formulas: FormulaItem[];
  memoryTrick: LocalizedText;
  realLifeUse: LocalizedText;
  examples: WorkedExample[];
  offlineNote: LocalizedText;
}

export interface PracticeQuestion {
  id: string;
  level: MathLevel;
  chapterId?: string;
  topic: string;
  difficulty: Difficulty;
  examStyle: ExamStyle;
  question: LocalizedText | string;
  options: Array<LocalizedText | string>;
  correctIndex: number;
  hint: LocalizedText | string;
  explanation: LocalizedText | string;
}

export interface TutorStep {
  title: string;
  math: string;
  why: string;
}

export interface TutorResponse {
  extractedQuestion: string;
  warmOpening: string;
  hint: string;
  steps: TutorStep[];
  realLifeExample: string;
  finalAnswer: string;
  memoryTrick: string;
  encouragement: string;
  detectedTopic: string;
  prerequisiteTip?: string;
  attemptCorrect?: boolean;
}

export interface TutorMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  imagePreview?: string;
  mode?: string;
  structured?: TutorResponse;
  revealStage?: 'hint' | 'steps' | 'full';
  timestamp: number;
}

export interface TopicStat {
  topic: string;
  attempts: number;
  correct: number;
  lastPracticed: number;
  needsRevision: boolean;
}

export interface MockTestResult {
  id: string;
  date: number;
  examStyle: ExamStyle;
  level: MathLevel;
  totalQuestions: number;
  correctCount: number;
  accuracyPercent: number;
  avgSecondsPerQuestion: number;
  weakTopics: string[];
}

export interface StoryCard {
  id: string;
  category: 'inspiration' | 'real_life';
  title: LocalizedText;
  subtitle: LocalizedText;
  body: LocalizedText;
  takeaway: LocalizedText;
  image: string;
}

export type KidsClassLevel = 'Class 1' | 'Class 2' | 'Class 3' | 'Class 4' | 'Class 5';

export type KidsCostumeId =
  | 'starter'
  | 'explorer_hat'
  | 'super_cape'
  | 'wizard_hat'
  | 'crown'
  | 'astronaut';

export type KidsMiniGameId =
  | 'count_tap'
  | 'balloon_pop'
  | 'catch_fruits'
  | 'frog_jump'
  | 'object_tables'
  | 'share_sweets'
  | 'match_shape'
  | 'build_clock'
  | 'coin_shop'
  | 'fix_pattern'
  | 'true_false_rocket'
  | 'place_value_drag';

export interface KidsProfile {
  nickname: string;
  soundEnabled: boolean;
  reduceMotion: boolean;
  activeCostume: KidsCostumeId;
  unlockedCostumes: KidsCostumeId[];
  earnedStickers: string[];
  completedStationIds: string[];
  gamesPlayed: number;
  totalMinutesSpent: number;
  todayMinutesSpent: number;
  lastKidsDate: string; // YYYY-MM-DD
}

export interface UserState {
  learnerName: string;
  language: Language;
  level: MathLevel;
  kidsMode: boolean;
  kidsProfile: KidsProfile;
  fearLevel: number; // 1 (confident) to 5 (very nervous)
  darkMode: boolean;
  largeFont: boolean;
  stars: number;
  streakDays: number;
  lastActiveDate: string; // YYYY-MM-DD
  dailyChallengeDoneDate: string;
  completedChapterIds: string[];
  savedOfflineChapterIds: string[];
  bookmarkedLibraryTopicIds: string[];
  completedLibraryTopicIds: string[];
  topicStats: Record<string, TopicStat>;
  mockTests: MockTestResult[];
  placementCompleted: boolean;
  tutorQuestionsAsked: number;
}

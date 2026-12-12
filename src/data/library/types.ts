import {LocalizedText} from '../../types';

export type LibraryClassId =
  | 'foundation'
  | 'class-1'
  | 'class-2'
  | 'class-3'
  | 'class-4'
  | 'class-5'
  | 'class-6'
  | 'class-7'
  | 'class-8'
  | 'class-9'
  | 'class-10'
  | 'class-11'
  | 'class-12'
  | 'jee-advanced';

export interface LibraryClassMeta {
  id: LibraryClassId;
  shortLabel: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  hasFullContent: boolean;
  plannedChapters?: LocalizedText[];
}

export interface LibraryTerm {
  id: string;
  term: LocalizedText;
  definition: LocalizedText;
  example?: string; // KaTeX supported
}

export interface LibraryFormula {
  id: string;
  title: LocalizedText;
  latex: string;
  meaning: LocalizedText;
  rememberTrick: LocalizedText;
  whenToUse: LocalizedText;
}

export interface LibraryExampleStep {
  math: string; // KaTeX supported
  why: LocalizedText;
}

export interface LibraryExample {
  level: 'easy' | 'medium' | 'hard';
  problem: LocalizedText;
  steps: LibraryExampleStep[];
  answer: string; // KaTeX supported
}

export interface LibraryMistake {
  wrong: LocalizedText;
  right: LocalizedText;
  reason: LocalizedText;
}

export interface LibraryPracticeQuestion {
  id: string;
  difficulty: 'easy' | 'medium' | 'hard';
  question: LocalizedText;
  options: Array<LocalizedText | string>;
  correctIndex: number;
  hint: LocalizedText;
  solution: LocalizedText;
}

export interface LibraryTopic {
  id: string;
  classId: LibraryClassId;
  chapterId: string;
  number: number;
  title: LocalizedText;
  prerequisiteTopicIds: string[];
  // 1. What is it? (Definition)
  definition: LocalizedText;
  // 2. Why do we learn it?
  whyWeLearn: LocalizedText;
  // 3. Explanation from scratch (multiple bite-sized story steps)
  explanationFromScratch: LocalizedText[];
  // 4. Key Terms (Glossary)
  keyTerms: LibraryTerm[];
  // 5. Formulas & Rules
  formulas: LibraryFormula[];
  // 6. Solved Examples (at least 3: easy, medium, hard)
  solvedExamples: LibraryExample[];
  // 7. Common Mistakes
  commonMistakes: LibraryMistake[];
  // 8. Practice Questions (easy, medium, hard)
  practiceQuestions: LibraryPracticeQuestion[];
  // 9. Quick Revision Card (exact 5-line summary)
  revisionLines: LocalizedText[];
}

export interface LibraryChapter {
  id: string;
  classId: LibraryClassId;
  number: number;
  title: LocalizedText;
  summary: LocalizedText;
  topics: LibraryTopic[];
}

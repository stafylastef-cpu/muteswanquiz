export type DrinkCategory = 'beers' | 'spirits' | 'wines';
export type QuizCategory = DrinkCategory | 'all';
export type DifficultyLevel = 'easy' | 'medium' | 'hard' | 'extreme';

export type QuestionType =
  | 'multiple-choice'
  | 'odd-one-out'
  | 'true-false'
  | 'multi-select'
  | 'match-pairs';

export const QUESTION_TYPES: readonly QuestionType[] = [
  'multiple-choice',
  'odd-one-out',
  'true-false',
  'multi-select',
  'match-pairs',
] as const;

export const QUESTION_TYPE_META: Record<
  QuestionType,
  { label: string; shortLabel: string; hint: string }
> = {
  'multiple-choice': {
    label: 'Multiple Choice',
    shortLabel: 'Multiple Choice',
    hint: 'Choose the single best answer',
  },
  'odd-one-out': {
    label: 'Odd One Out',
    shortLabel: 'Odd One Out',
    hint: 'Spot the 1 option that does NOT belong',
  },
  'true-false': {
    label: 'True or False',
    shortLabel: 'Myth vs. Fact',
    hint: 'Decide if this pub statement is True or False',
  },
  'multi-select': {
    label: 'Pick All That Apply',
    shortLabel: 'Multi-Select',
    hint: 'Select ALL correct answers, then tap Check Answer',
  },
  'match-pairs': {
    label: 'Match the Pairs',
    shortLabel: 'Match Pairs',
    hint: 'Tap an item on the left, then tap its match on the right',
  },
};

export const DRINK_CATEGORIES: readonly DrinkCategory[] = [
  'beers',
  'spirits',
  'wines',
] as const;

export const LEVEL_ORDER: readonly DifficultyLevel[] = [
  'easy',
  'medium',
  'hard',
  'extreme',
] as const;

export const TARGET_CORRECT_PER_LEVEL = 8;
export const INITIAL_LIVES = 4;

export const LEVEL_META: Record<
  DifficultyLevel,
  { label: string; subtitle: string; basePoints: number; color: string }
> = {
  easy: {
    label: 'Easy',
    subtitle: 'Bar Essentials',
    basePoints: 100,
    color: '#46A302',
  },
  medium: {
    label: 'Medium',
    subtitle: 'Confident Server',
    basePoints: 150,
    color: '#C88A16',
  },
  hard: {
    label: 'Hard',
    subtitle: 'Senior Bartender',
    basePoints: 225,
    color: '#E0723C',
  },
  extreme: {
    label: 'Extreme',
    subtitle: 'Cellar & Sommelier Master',
    basePoints: 350,
    color: '#D94B5B',
  },
};

export const CATEGORY_META: Record<
  QuizCategory,
  { label: string; shortLabel: string; description: string; accent: string }
> = {
  beers: {
    label: 'Beers & Ales',
    shortLabel: 'Beers & Ales',
    description: 'Cask ales, lagers, stouts, IPAs, cellar care & pours',
    accent: '#E09F3E',
  },
  spirits: {
    label: 'Spirits',
    shortLabel: 'Spirits',
    description: 'Gins, whiskies, rums, tequilas, liqueurs & classic serves',
    accent: '#C97B4B',
  },
  wines: {
    label: 'Wines',
    shortLabel: 'Wines',
    description: 'Grapes, regions, food pairings, sparkling & wine service',
    accent: '#B84A62',
  },
  all: {
    label: 'All Drinks',
    shortLabel: 'All Drinks',
    description: 'Full bar challenge across beers, ales, spirits & wines',
    accent: '#D9A441',
  },
};

interface BaseQuestion {
  id: string;
  category: DrinkCategory;
  level: DifficultyLevel;
  prompt: string;
  tip: string;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type?: 'multiple-choice' | 'odd-one-out';
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true-false';
  correctAnswer: boolean;
}

export interface MultiSelectQuestion extends BaseQuestion {
  type: 'multi-select';
  options: [string, string, string, string];
  correctIndices: number[];
}

export interface MatchPair {
  left: string;
  right: string;
}

export interface MatchPairsQuestion extends BaseQuestion {
  type: 'match-pairs';
  pairs: [MatchPair, MatchPair, MatchPair];
}

export type Question =
  | MultipleChoiceQuestion
  | TrueFalseQuestion
  | MultiSelectQuestion
  | MatchPairsQuestion;

export type SubmittedAnswer =
  | { kind: 'single'; index: number }
  | { kind: 'boolean'; value: boolean }
  | { kind: 'multi'; indices: number[] }
  | { kind: 'pairs'; mapping: Record<string, string> };

export function getQuestionType(question: Question): QuestionType {
  return question.type ?? 'multiple-choice';
}

export interface MissedQuestionRecord {
  question: Question;
  submittedAnswer: SubmittedAnswer;
  level: DifficultyLevel;
}

export interface LevelSummary {
  level: DifficultyLevel;
  correct: number;
  wrong: number;
  completed: boolean;
}

export type QuizStatus =
  | 'playing'
  | 'answered'
  | 'level_complete'
  | 'won'
  | 'lost';

export interface QuizRunState {
  staffName: string;
  category: QuizCategory;
  levelIndex: number;
  lives: number;
  maxLives: number;
  correctInLevel: number;
  targetPerLevel: number;
  extraQuestionsAddedInLevel: number;
  questionsAnsweredInLevel: number;
  totalCorrect: number;
  totalWrong: number;
  streak: number;
  bestStreak: number;
  score: number;
  status: QuizStatus;
  currentQuestion: Question | null;
  lastSubmittedAnswer: SubmittedAnswer | null;
  lastAnswerCorrect: boolean | null;
  remainingPool: Question[];
  askedIdsInLevel: string[];
  missedQuestions: MissedQuestionRecord[];
  levelSummaries: Record<DifficultyLevel, LevelSummary>;
  startedAt: string;
}

export interface LeaderboardEntry {
  id: string;
  staffName: string;
  category: QuizCategory;
  score: number;
  highestLevel: DifficultyLevel;
  levelsCleared: number;
  totalCorrect: number;
  totalWrong: number;
  livesRemaining: number;
  won: boolean;
  playedAt: string;
}

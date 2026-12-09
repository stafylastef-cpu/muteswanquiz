import { BEERS_QUESTIONS } from './beersQuestions';
import { SPIRITS_QUESTIONS } from './spiritsQuestions';
import { WINES_QUESTIONS } from './winesQuestions';
import type { Question } from '../types/quiz';

export const DEFAULT_QUESTIONS: Question[] = [
  ...BEERS_QUESTIONS,
  ...SPIRITS_QUESTIONS,
  ...WINES_QUESTIONS,
];

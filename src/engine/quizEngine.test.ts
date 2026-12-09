import { describe, expect, it } from 'vitest';
import { DEFAULT_QUESTIONS } from '../data/defaultQuestions';
import {
  advanceToNextLevel,
  buildLeaderboardEntry,
  createQuizRun,
  evaluateAnswer,
  formatCorrectAnswer,
  getAccuracyPercent,
  getCurrentLevel,
  proceedAfterAnswer,
  submitAnswer,
} from './quizEngine';
import { isValidQuestion } from '../storage/storage';
import {
  DRINK_CATEGORIES,
  INITIAL_LIVES,
  LEVEL_ORDER,
  QUESTION_TYPES,
  TARGET_CORRECT_PER_LEVEL,
  getQuestionType,
  type Question,
  type SubmittedAnswer,
} from '../types/quiz';

function makeSeededRng(seed = 42) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function getRightAnswer(q: Question): SubmittedAnswer {
  const qType = getQuestionType(q);
  if ((qType === 'multiple-choice' || qType === 'odd-one-out') && 'correctIndex' in q) {
    return { kind: 'single', index: q.correctIndex };
  }
  if (q.type === 'true-false') {
    return { kind: 'boolean', value: q.correctAnswer };
  }
  if (q.type === 'multi-select') {
    return { kind: 'multi', indices: [...q.correctIndices] };
  }
  if (q.type === 'match-pairs') {
    const mapping: Record<string, string> = {};
    for (const pair of q.pairs) {
      mapping[pair.left] = pair.right;
    }
    return { kind: 'pairs', mapping };
  }
  throw new Error(`Unsupported question: ${q.id}`);
}

function getWrongAnswer(q: Question): SubmittedAnswer {
  const qType = getQuestionType(q);
  if ((qType === 'multiple-choice' || qType === 'odd-one-out') && 'correctIndex' in q) {
    return { kind: 'single', index: (q.correctIndex + 1) % 4 };
  }
  if (q.type === 'true-false') {
    return { kind: 'boolean', value: !q.correctAnswer };
  }
  if (q.type === 'multi-select') {
    // Pick a single index (missing others) -> always wrong since multi-select has >=2 correct
    return { kind: 'multi', indices: [q.correctIndices[0]] };
  }
  if (q.type === 'match-pairs') {
    // Rotate pairs by 1 so every match is wrong
    const mapping: Record<string, string> = {};
    for (let i = 0; i < q.pairs.length; i += 1) {
      mapping[q.pairs[i].left] = q.pairs[(i + 1) % q.pairs.length].right;
    }
    return { kind: 'pairs', mapping };
  }
  throw new Error(`Unsupported question: ${q.id}`);
}

describe('Default UK Pub Question Bank (5 Styles)', () => {
  it('contains valid unique questions across all categories, levels, and 5 styles', () => {
    expect(DEFAULT_QUESTIONS.length).toBeGreaterThanOrEqual(744);

    const ids = new Set<string>();
    const typeCounts: Record<string, number> = {};

    for (const q of DEFAULT_QUESTIONS) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      expect(isValidQuestion(q)).toBe(true);
      expect(q.prompt.trim().length).toBeGreaterThan(10);
      expect(q.tip.trim().length).toBeGreaterThan(5);
      expect(formatCorrectAnswer(q).length).toBeGreaterThan(0);

      const t = getQuestionType(q);
      typeCounts[t] = (typeCounts[t] ?? 0) + 1;
    }

    // All 5 question styles are richly populated across the 744-question bank
    for (const t of QUESTION_TYPES) {
      expect(typeCounts[t]).toBeGreaterThanOrEqual(50);
    }

    const expectedPerLevel: Record<(typeof DRINK_CATEGORIES)[number], number> = {
      beers: 56, // 50 MC + 6 interactive
      spirits: 80, // 52 MC + 8 TF + 6 OOO + 7 MS + 7 MP
      wines: 50, // 24 MC + 7 OOO + 7 TF + 6 MS + 6 MP
    };

    for (const cat of DRINK_CATEGORIES) {
      for (const lvl of LEVEL_ORDER) {
        const bucket = DEFAULT_QUESTIONS.filter(
          (q) => q.category === cat && q.level === lvl,
        );
        expect(bucket.length).toBeGreaterThanOrEqual(expectedPerLevel[cat]);
      }
    }
  });

  it('keeps the Spirits bank strictly cocktail-free', () => {
    const cocktailPattern =
      /\b(cocktail|mojito|spritz|moscow mule|margarita|negroni|old fashioned|daiquiri|whiskey sour|caipirinha|dark\s*(?:&|and|'?n'?)\s*stormy|cuba libre|rusty nail|espresso martini|cosmopolitan|manhattan)\b/i;

    const spiritQs = DEFAULT_QUESTIONS.filter((q) => q.category === 'spirits');
    expect(spiritQs.length).toBeGreaterThanOrEqual(320);

    for (const q of spiritQs) {
      const textParts = [q.prompt, q.tip];
      if ('options' in q) textParts.push(...q.options);
      if (q.type === 'match-pairs') {
        for (const p of q.pairs) textParts.push(p.left, p.right);
      }
      expect(cocktailPattern.test(textParts.join(' '))).toBe(false);
    }
  });

  it('has no strong length bias on Medium, Hard, and Extreme multiple-choice questions', () => {
    const mheMc = DEFAULT_QUESTIONS.filter(
      (q) => q.level !== 'easy' && getQuestionType(q) === 'multiple-choice',
    );
    let longestIsCorrect = 0;

    for (const q of mheMc) {
      if (!('options' in q) || !('correctIndex' in q)) continue;
      const lens = q.options.map((o) => o.length);
      const maxLen = Math.max(...lens);
      if (lens[q.correctIndex] === maxLen) {
        longestIsCorrect += 1;
      }
    }

    // Should be well under 40% (previously 79%!)
    expect(longestIsCorrect / mheMc.length).toBeLessThan(0.4);
  });
});

describe('Interactive Question Type Evaluation', () => {
  it('correctly evaluates all 5 question styles (right and wrong answers)', () => {
    for (const t of QUESTION_TYPES) {
      const sample = DEFAULT_QUESTIONS.find((q) => getQuestionType(q) === t);
      expect(sample).toBeDefined();
      expect(evaluateAnswer(sample!, getRightAnswer(sample!))).toBe(true);
      expect(evaluateAnswer(sample!, getWrongAnswer(sample!))).toBe(false);
    }
  });
});

describe('Quiz Engine Gameplay Rules', () => {
  it('starts at Easy with 4 lives, 0/8 correct, and blends multiple question styles', () => {
    const run = createQuizRun(DEFAULT_QUESTIONS, 'beers', 'Alex', makeSeededRng(1));
    expect(getCurrentLevel(run)).toBe('easy');
    expect(run.lives).toBe(INITIAL_LIVES);
    expect(run.correctInLevel).toBe(0);
    expect(run.targetPerLevel).toBe(TARGET_CORRECT_PER_LEVEL);
    expect(run.status).toBe('playing');

    // First 8 questions in the level pool should include both MC and interactive styles
    const first8 = [run.currentQuestion!, ...run.remainingPool.slice(0, 7)];
    const uniqueTypes = new Set(first8.map((q) => getQuestionType(q)));
    expect(uniqueTypes.size).toBeGreaterThanOrEqual(3);
  });

  it('requires 8 correct answers to clear each level and wins after Extreme (32 correct)', () => {
    const rng = makeSeededRng(7);
    let state = createQuizRun(DEFAULT_QUESTIONS, 'all', 'Priya', rng);

    for (let lvlIdx = 0; lvlIdx < LEVEL_ORDER.length; lvlIdx += 1) {
      expect(getCurrentLevel(state)).toBe(LEVEL_ORDER[lvlIdx]);

      for (let q = 0; q < 8; q += 1) {
        expect(state.status).toBe('playing');
        expect(state.currentQuestion?.level).toBe(LEVEL_ORDER[lvlIdx]);
        state = submitAnswer(state, getRightAnswer(state.currentQuestion!));
        expect(state.status).toBe('answered');
        expect(state.lastAnswerCorrect).toBe(true);
        state = proceedAfterAnswer(state, DEFAULT_QUESTIONS, rng);
      }

      if (lvlIdx < LEVEL_ORDER.length - 1) {
        expect(state.status).toBe('level_complete');
        state = advanceToNextLevel(state, DEFAULT_QUESTIONS, rng);
        expect(state.correctInLevel).toBe(0);
        expect(state.lives).toBe(4);
      } else {
        expect(state.status).toBe('won');
        expect(state.totalCorrect).toBe(32);
        expect(state.totalWrong).toBe(0);
      }
    }

    const entry = buildLeaderboardEntry(state);
    expect(entry.won).toBe(true);
    expect(entry.levelsCleared).toBe(4);
    expect(entry.highestLevel).toBe('extreme');
    expect(getAccuracyPercent(entry.totalCorrect, entry.totalWrong)).toBe(100);
  });

  it('handles 7 correct + fail on 8th question: loses 1 life, adds extra question on same level, advances on 8th correct', () => {
    const rng = makeSeededRng(99);
    let state = createQuizRun(DEFAULT_QUESTIONS, 'wines', 'Sam', rng);
    const seenIds = new Set<string>([state.currentQuestion!.id]);

    for (let i = 0; i < 7; i += 1) {
      state = submitAnswer(state, getRightAnswer(state.currentQuestion!));
      state = proceedAfterAnswer(state, DEFAULT_QUESTIONS, rng);
      seenIds.add(state.currentQuestion!.id);
    }

    expect(state.correctInLevel).toBe(7);
    expect(state.lives).toBe(4);
    expect(getCurrentLevel(state)).toBe('easy');

    // Fail on the 8th question
    state = submitAnswer(state, getWrongAnswer(state.currentQuestion!));
    expect(state.lastAnswerCorrect).toBe(false);
    expect(state.lives).toBe(3);
    expect(state.correctInLevel).toBe(7);
    expect(state.extraQuestionsAddedInLevel).toBe(1);
    expect(state.missedQuestions).toHaveLength(1);

    // Extra question served on Easy without repeating
    state = proceedAfterAnswer(state, DEFAULT_QUESTIONS, rng);
    expect(state.status).toBe('playing');
    expect(getCurrentLevel(state)).toBe('easy');
    expect(state.correctInLevel).toBe(7);
    expect(seenIds.has(state.currentQuestion!.id)).toBe(false);

    // Answer extra question correctly -> reaches 8 -> Easy cleared!
    state = submitAnswer(state, getRightAnswer(state.currentQuestion!));
    expect(state.correctInLevel).toBe(8);
    state = proceedAfterAnswer(state, DEFAULT_QUESTIONS, rng);
    expect(state.status).toBe('level_complete');

    state = advanceToNextLevel(state, DEFAULT_QUESTIONS, rng);
    expect(getCurrentLevel(state)).toBe('medium');
    expect(state.lives).toBe(3);
    expect(state.correctInLevel).toBe(0);
    expect(state.extraQuestionsAddedInLevel).toBe(0);
  });

  it('ends the game immediately (status = lost) when all 4 lives are lost', () => {
    const rng = makeSeededRng(12);
    let state = createQuizRun(DEFAULT_QUESTIONS, 'spirits', 'Jordan', rng);

    for (let miss = 1; miss <= 4; miss += 1) {
      expect(state.status).toBe('playing');
      state = submitAnswer(state, getWrongAnswer(state.currentQuestion!));
      expect(state.lives).toBe(4 - miss);
      state = proceedAfterAnswer(state, DEFAULT_QUESTIONS, rng);
    }

    expect(state.status).toBe('lost');
    expect(state.lives).toBe(0);
    expect(state.missedQuestions).toHaveLength(4);
    expect(state.totalCorrect).toBe(0);
  });

  it('serves completely fresh questions across consecutive games with zero repeats until a level pool is exhausted', () => {
    for (const category of ['beers', 'spirits', 'wines', 'all'] as const) {
      const rng = makeSeededRng(303);
      const seenHistory: string[] = [];
      const playedAcross4Games = new Set<string>();

      for (let game = 0; game < 4; game += 1) {
        let state = createQuizRun(
          DEFAULT_QUESTIONS,
          category,
          'Alex',
          rng,
          seenHistory,
        );

        for (let q = 0; q < 8; q += 1) {
          const qId = state.currentQuestion!.id;
          expect(playedAcross4Games.has(qId)).toBe(false);
          playedAcross4Games.add(qId);
          seenHistory.push(qId);

          state = submitAnswer(state, getRightAnswer(state.currentQuestion!));
          state = proceedAfterAnswer(state, DEFAULT_QUESTIONS, rng, seenHistory);
        }
      }

      // 4 consecutive Easy games x 8 questions = 32 unique questions, 0 repeats!
      expect(playedAcross4Games.size).toBe(32);
    }
  });
});

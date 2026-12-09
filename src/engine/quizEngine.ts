import {
  DRINK_CATEGORIES,
  INITIAL_LIVES,
  LEVEL_META,
  LEVEL_ORDER,
  TARGET_CORRECT_PER_LEVEL,
  getQuestionType,
  type DifficultyLevel,
  type LeaderboardEntry,
  type LevelSummary,
  type Question,
  type QuizCategory,
  type QuizRunState,
  type SubmittedAnswer,
} from '../types/quiz';

export type RngFn = () => number;

export function shuffle<T>(items: readonly T[], rng: RngFn = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function randomizeQuestionOptions(q: Question, rng: RngFn): Question {
  const qType = getQuestionType(q);
  if (
    (qType === 'multiple-choice' || qType === 'odd-one-out') &&
    'options' in q &&
    'correctIndex' in q
  ) {
    const indexed = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex,
    }));
    const shuffled = shuffle(indexed, rng);
    return {
      ...q,
      options: shuffled.map((item) => item.text) as [
        string,
        string,
        string,
        string,
      ],
      correctIndex: shuffled.findIndex((item) => item.isCorrect) as 0 | 1 | 2 | 3,
    };
  }
  if (q.type === 'multi-select') {
    const indexed = q.options.map((text, idx) => ({
      text,
      isCorrect: q.correctIndices.includes(idx),
    }));
    const shuffled = shuffle(indexed, rng);
    return {
      ...q,
      options: shuffled.map((item) => item.text) as [
        string,
        string,
        string,
        string,
      ],
      correctIndices: shuffled
        .map((item, idx) => (item.isCorrect ? idx : -1))
        .filter((idx) => idx >= 0),
    };
  }
  return q;
}

/**
 * Interleaves standard multiple-choice questions with interactive style questions
 * (true-false, odd-one-out, multi-select, match-pairs) proportionally to their
 * availability, with a random starting offset so Q1 itself varies across runs.
 */
function blendQuestionStyles(
  questions: readonly Question[],
  rng: RngFn,
): Question[] {
  const standard = shuffle(
    questions.filter((q) => getQuestionType(q) === 'multiple-choice'),
    rng,
  ).map((q) => randomizeQuestionOptions(q, rng));
  const special = shuffle(
    questions.filter((q) => getQuestionType(q) !== 'multiple-choice'),
    rng,
  ).map((q) => randomizeQuestionOptions(q, rng));

  if (special.length === 0) return standard;
  if (standard.length === 0) return special;

  // Spread interactive questions naturally based on ratio (min cadence every 2nd, max every 4th)
  const total = standard.length + special.length;
  const cadence = Math.max(2, Math.min(4, Math.round(total / special.length)));
  const offset = Math.floor(rng() * cadence);

  const blended: Question[] = [];
  let sIdx = 0;
  let spIdx = 0;
  let slot = 0;

  while (sIdx < standard.length || spIdx < special.length) {
    const wantSpecial = slot % cadence === offset;
    if (wantSpecial && spIdx < special.length) {
      blended.push(special[spIdx]);
      spIdx += 1;
    } else if (sIdx < standard.length) {
      blended.push(standard[sIdx]);
      sIdx += 1;
    } else if (spIdx < special.length) {
      blended.push(special[spIdx]);
      spIdx += 1;
    }
    slot += 1;
  }

  return blended;
}

/**
 * Smart anti-repeat ordering:
 * 1. Unseen questions (never played yet) ALWAYS come first, shuffled & style-blended.
 * 2. Previously seen questions follow in recency bands (older half shuffled first,
 *    most-recently-played half shuffled last) so replays never immediately repeat
 *    questions from the game you just finished.
 */
function buildCategoryDeck(
  questions: readonly Question[],
  rng: RngFn,
  seenOrderMap: Map<string, number>,
): Question[] {
  if (seenOrderMap.size === 0) {
    return blendQuestionStyles(questions, rng);
  }

  const unseen: Question[] = [];
  const seen: Question[] = [];

  for (const q of questions) {
    if (seenOrderMap.has(q.id)) {
      seen.push(q);
    } else {
      unseen.push(q);
    }
  }

  const orderedUnseen = blendQuestionStyles(unseen, rng);
  if (seen.length === 0) {
    return orderedUnseen;
  }

  // Sort seen oldest -> newest, then shuffle inside two bands (older half first, recent half last)
  seen.sort(
    (a, b) => (seenOrderMap.get(a.id) ?? 0) - (seenOrderMap.get(b.id) ?? 0),
  );
  const splitPoint = Math.ceil(seen.length / 2);
  const olderSeen = blendQuestionStyles(seen.slice(0, splitPoint), rng);
  const recentSeen = blendQuestionStyles(seen.slice(splitPoint), rng);

  return [...orderedUnseen, ...olderSeen, ...recentSeen];
}

export function buildLevelPool(
  allQuestions: readonly Question[],
  category: QuizCategory,
  level: DifficultyLevel,
  rng: RngFn = Math.random,
  seenIds: readonly string[] = [],
): Question[] {
  const levelQuestions = allQuestions.filter((q) => q.level === level);
  const seenOrderMap = new Map<string, number>();
  seenIds.forEach((id, idx) => seenOrderMap.set(id, idx));

  if (category !== 'all') {
    return buildCategoryDeck(
      levelQuestions.filter((q) => q.category === category),
      rng,
      seenOrderMap,
    );
  }

  // For "All Drinks", interleave shuffled anti-repeat decks across all 3 categories
  const categoryOrder = shuffle(DRINK_CATEGORIES, rng);
  const buckets = categoryOrder.map((cat) =>
    buildCategoryDeck(
      levelQuestions.filter((q) => q.category === cat),
      rng,
      seenOrderMap,
    ),
  );

  const interleaved: Question[] = [];
  const maxLen = Math.max(0, ...buckets.map((b) => b.length));
  for (let i = 0; i < maxLen; i += 1) {
    for (const bucket of buckets) {
      if (bucket[i]) {
        interleaved.push(bucket[i]);
      }
    }
  }
  return interleaved;
}

export function evaluateAnswer(
  question: Question,
  answer: SubmittedAnswer,
): boolean {
  const qType = getQuestionType(question);

  if (qType === 'multiple-choice' || qType === 'odd-one-out') {
    if (answer.kind !== 'single' || !('correctIndex' in question)) return false;
    return answer.index === question.correctIndex;
  }

  if (qType === 'true-false') {
    if (answer.kind !== 'boolean' || question.type !== 'true-false') return false;
    return answer.value === question.correctAnswer;
  }

  if (qType === 'multi-select') {
    if (answer.kind !== 'multi' || question.type !== 'multi-select') return false;
    const expected = [...new Set(question.correctIndices)].sort((a, b) => a - b);
    const chosen = [...new Set(answer.indices)].sort((a, b) => a - b);
    if (expected.length !== chosen.length) return false;
    return expected.every((val, i) => val === chosen[i]);
  }

  if (qType === 'match-pairs') {
    if (answer.kind !== 'pairs' || question.type !== 'match-pairs') return false;
    return question.pairs.every(
      (pair) => answer.mapping[pair.left] === pair.right,
    );
  }

  return false;
}

export function formatCorrectAnswer(question: Question): string {
  const qType = getQuestionType(question);
  if (qType === 'multiple-choice' || qType === 'odd-one-out') {
    if ('options' in question && 'correctIndex' in question) {
      return question.options[question.correctIndex];
    }
  }
  if (question.type === 'true-false') {
    return question.correctAnswer ? 'True' : 'False';
  }
  if (question.type === 'multi-select') {
    return question.correctIndices
      .map((idx) => question.options[idx])
      .join(' • ');
  }
  if (question.type === 'match-pairs') {
    return question.pairs.map((p) => `${p.left} → ${p.right}`).join(' | ');
  }
  return '';
}

export function formatSubmittedAnswer(
  question: Question,
  answer: SubmittedAnswer,
): string {
  if (answer.kind === 'single' && 'options' in question) {
    return question.options[answer.index] ?? 'No answer';
  }
  if (answer.kind === 'boolean') {
    return answer.value ? 'True' : 'False';
  }
  if (answer.kind === 'multi' && 'options' in question) {
    if (answer.indices.length === 0) return 'None selected';
    return [...answer.indices]
      .sort((a, b) => a - b)
      .map((idx) => question.options[idx])
      .join(' • ');
  }
  if (answer.kind === 'pairs' && question.type === 'match-pairs') {
    return question.pairs
      .map((p) => `${p.left} → ${answer.mapping[p.left] ?? '?'}`)
      .join(' | ');
  }
  return '';
}

function createInitialLevelSummaries(): Record<DifficultyLevel, LevelSummary> {
  return {
    easy: { level: 'easy', correct: 0, wrong: 0, completed: false },
    medium: { level: 'medium', correct: 0, wrong: 0, completed: false },
    hard: { level: 'hard', correct: 0, wrong: 0, completed: false },
    extreme: { level: 'extreme', correct: 0, wrong: 0, completed: false },
  };
}

export function getCurrentLevel(state: QuizRunState): DifficultyLevel {
  return LEVEL_ORDER[state.levelIndex] ?? 'easy';
}

export function createQuizRun(
  allQuestions: readonly Question[],
  category: QuizCategory,
  staffName: string,
  rng: RngFn = Math.random,
  seenIds: readonly string[] = [],
): QuizRunState {
  const pool = buildLevelPool(allQuestions, category, LEVEL_ORDER[0], rng, seenIds);
  if (pool.length === 0) {
    throw new Error(
      `No questions available for category "${category}" on level "${LEVEL_ORDER[0]}".`,
    );
  }

  const [firstQuestion, ...rest] = pool;
  return {
    staffName: staffName.trim() || 'Team Member',
    category,
    levelIndex: 0,
    lives: INITIAL_LIVES,
    maxLives: INITIAL_LIVES,
    correctInLevel: 0,
    targetPerLevel: TARGET_CORRECT_PER_LEVEL,
    extraQuestionsAddedInLevel: 0,
    questionsAnsweredInLevel: 0,
    totalCorrect: 0,
    totalWrong: 0,
    streak: 0,
    bestStreak: 0,
    score: 0,
    status: 'playing',
    currentQuestion: firstQuestion,
    lastSubmittedAnswer: null,
    lastAnswerCorrect: null,
    remainingPool: rest,
    askedIdsInLevel: [firstQuestion.id],
    missedQuestions: [],
    levelSummaries: createInitialLevelSummaries(),
    startedAt: new Date().toISOString(),
  };
}

export function submitAnswer(
  state: QuizRunState,
  answerOrIndex: SubmittedAnswer | number,
): QuizRunState {
  if (state.status !== 'playing' || !state.currentQuestion) {
    return state;
  }

  const answer: SubmittedAnswer =
    typeof answerOrIndex === 'number'
      ? { kind: 'single', index: answerOrIndex }
      : answerOrIndex;

  const currentLevel = getCurrentLevel(state);
  const isCorrect = evaluateAnswer(state.currentQuestion, answer);
  const prevSummary = state.levelSummaries[currentLevel];

  if (isCorrect) {
    const nextCorrectInLevel = state.correctInLevel + 1;
    const nextStreak = state.streak + 1;
    const streakBonus = nextStreak > 1 ? (nextStreak - 1) * 25 : 0;
    const pointsEarned = LEVEL_META[currentLevel].basePoints + streakBonus;

    return {
      ...state,
      correctInLevel: nextCorrectInLevel,
      questionsAnsweredInLevel: state.questionsAnsweredInLevel + 1,
      totalCorrect: state.totalCorrect + 1,
      streak: nextStreak,
      bestStreak: Math.max(state.bestStreak, nextStreak),
      score: state.score + pointsEarned,
      status: 'answered',
      lastSubmittedAnswer: answer,
      lastAnswerCorrect: true,
      levelSummaries: {
        ...state.levelSummaries,
        [currentLevel]: {
          ...prevSummary,
          correct: prevSummary.correct + 1,
          completed: nextCorrectInLevel >= state.targetPerLevel,
        },
      },
    };
  }

  const nextLives = Math.max(0, state.lives - 1);
  return {
    ...state,
    lives: nextLives,
    extraQuestionsAddedInLevel:
      nextLives > 0
        ? state.extraQuestionsAddedInLevel + 1
        : state.extraQuestionsAddedInLevel,
    questionsAnsweredInLevel: state.questionsAnsweredInLevel + 1,
    totalWrong: state.totalWrong + 1,
    streak: 0,
    status: 'answered',
    lastSubmittedAnswer: answer,
    lastAnswerCorrect: false,
    missedQuestions: [
      ...state.missedQuestions,
      {
        question: state.currentQuestion,
        submittedAnswer: answer,
        level: currentLevel,
      },
    ],
    levelSummaries: {
      ...state.levelSummaries,
      [currentLevel]: {
        ...prevSummary,
        wrong: prevSummary.wrong + 1,
      },
    },
  };
}

export function proceedAfterAnswer(
  state: QuizRunState,
  allQuestions: readonly Question[],
  rng: RngFn = Math.random,
  seenIds: readonly string[] = [],
): QuizRunState {
  if (state.status !== 'answered') {
    return state;
  }

  if (state.lives <= 0) {
    return {
      ...state,
      status: 'lost',
    };
  }

  if (state.correctInLevel >= state.targetPerLevel) {
    if (state.levelIndex >= LEVEL_ORDER.length - 1) {
      return {
        ...state,
        status: 'won',
      };
    }
    return {
      ...state,
      status: 'level_complete',
    };
  }

  let pool = state.remainingPool;
  if (pool.length === 0) {
    const currentLevel = getCurrentLevel(state);
    const refreshed = buildLevelPool(
      allQuestions,
      state.category,
      currentLevel,
      rng,
      seenIds,
    );
    const avoidId = state.currentQuestion?.id;
    const filtered = refreshed.filter((q) => q.id !== avoidId);
    pool = filtered.length > 0 ? filtered : refreshed;
  }

  if (pool.length === 0) {
    return {
      ...state,
      status: 'lost',
    };
  }

  const [nextQuestion, ...rest] = pool;
  return {
    ...state,
    status: 'playing',
    currentQuestion: nextQuestion,
    remainingPool: rest,
    askedIdsInLevel: [...state.askedIdsInLevel, nextQuestion.id],
    lastSubmittedAnswer: null,
    lastAnswerCorrect: null,
  };
}

export function advanceToNextLevel(
  state: QuizRunState,
  allQuestions: readonly Question[],
  rng: RngFn = Math.random,
  seenIds: readonly string[] = [],
): QuizRunState {
  if (state.status !== 'level_complete') {
    return state;
  }

  const nextLevelIndex = state.levelIndex + 1;
  if (nextLevelIndex >= LEVEL_ORDER.length) {
    return {
      ...state,
      status: 'won',
    };
  }

  const nextLevel = LEVEL_ORDER[nextLevelIndex];
  const pool = buildLevelPool(allQuestions, state.category, nextLevel, rng, seenIds);
  if (pool.length === 0) {
    return {
      ...state,
      status: 'won',
    };
  }

  const [firstQuestion, ...rest] = pool;
  return {
    ...state,
    levelIndex: nextLevelIndex,
    correctInLevel: 0,
    extraQuestionsAddedInLevel: 0,
    questionsAnsweredInLevel: 0,
    status: 'playing',
    currentQuestion: firstQuestion,
    remainingPool: rest,
    askedIdsInLevel: [firstQuestion.id],
    lastSubmittedAnswer: null,
    lastAnswerCorrect: null,
  };
}

export function getAccuracyPercent(totalCorrect: number, totalWrong: number): number {
  const total = totalCorrect + totalWrong;
  if (total === 0) return 0;
  return Math.round((totalCorrect / total) * 100);
}

export function buildLeaderboardEntry(state: QuizRunState): LeaderboardEntry {
  const levelsCleared = LEVEL_ORDER.filter(
    (lvl) => state.levelSummaries[lvl].completed,
  ).length;

  return {
    id: `run_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    staffName: state.staffName,
    category: state.category,
    score: state.score,
    highestLevel: getCurrentLevel(state),
    levelsCleared,
    totalCorrect: state.totalCorrect,
    totalWrong: state.totalWrong,
    livesRemaining: state.lives,
    won: state.status === 'won',
    playedAt: new Date().toISOString(),
  };
}

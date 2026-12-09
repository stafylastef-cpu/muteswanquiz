import { DEFAULT_QUESTIONS } from '../data/defaultQuestions';
import {
  DRINK_CATEGORIES,
  LEVEL_ORDER,
  type DrinkCategory,
  type DifficultyLevel,
  type LeaderboardEntry,
  type Question,
} from '../types/quiz';

const STORAGE_KEYS = {
  questions: 'muteswan_quiz_questions_v8',
  leaderboard: 'muteswan_quiz_leaderboard_v1',
  managerPin: 'muteswan_quiz_manager_pin_v1',
  lastStaffName: 'muteswan_quiz_last_staff_v1',
  seenQuestionIds: 'muteswan_quiz_seen_ids_v1',
} as const;

export const DEFAULT_MANAGER_PIN = '1234';

function isFourNonEmptyStrings(val: unknown): val is [string, string, string, string] {
  return (
    Array.isArray(val) &&
    val.length === 4 &&
    val.every((opt) => typeof opt === 'string' && opt.trim().length > 0)
  );
}

export function isValidQuestion(item: unknown): item is Question {
  if (!item || typeof item !== 'object') return false;
  const q = item as Record<string, unknown>;
  if (typeof q.id !== 'string' || !q.id.trim()) return false;
  if (!DRINK_CATEGORIES.includes(q.category as DrinkCategory)) return false;
  if (!LEVEL_ORDER.includes(q.level as DifficultyLevel)) return false;
  if (typeof q.prompt !== 'string' || !q.prompt.trim()) return false;
  if (typeof q.tip !== 'string') return false;

  const qType = (q.type as string | undefined) ?? 'multiple-choice';

  if (qType === 'multiple-choice' || qType === 'odd-one-out') {
    if (!isFourNonEmptyStrings(q.options)) return false;
    if (typeof q.correctIndex !== 'number' || ![0, 1, 2, 3].includes(q.correctIndex)) {
      return false;
    }
    return true;
  }

  if (qType === 'true-false') {
    return typeof q.correctAnswer === 'boolean';
  }

  if (qType === 'multi-select') {
    if (!isFourNonEmptyStrings(q.options)) return false;
    if (!Array.isArray(q.correctIndices) || q.correctIndices.length < 2) return false;
    return q.correctIndices.every(
      (idx) => typeof idx === 'number' && [0, 1, 2, 3].includes(idx),
    );
  }

  if (qType === 'match-pairs') {
    if (!Array.isArray(q.pairs) || q.pairs.length !== 3) return false;
    return q.pairs.every(
      (pair) =>
        pair &&
        typeof pair === 'object' &&
        typeof (pair as { left?: unknown }).left === 'string' &&
        (pair as { left: string }).left.trim().length > 0 &&
        typeof (pair as { right?: unknown }).right === 'string' &&
        (pair as { right: string }).right.trim().length > 0,
    );
  }

  return false;
}

export function loadQuestions(): Question[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.questions);
    if (!raw) return [...DEFAULT_QUESTIONS];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [...DEFAULT_QUESTIONS];
    const valid = parsed.filter(isValidQuestion);
    return valid.length > 0 ? valid : [...DEFAULT_QUESTIONS];
  } catch {
    return [...DEFAULT_QUESTIONS];
  }
}

export function saveQuestions(questions: Question[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.questions, JSON.stringify(questions));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function resetQuestionsToDefault(): Question[] {
  try {
    localStorage.removeItem(STORAGE_KEYS.questions);
  } catch {
    // Ignore storage errors
  }
  return [...DEFAULT_QUESTIONS];
}

export function parseImportedQuestionsJson(jsonText: string): {
  questions?: Question[];
  error?: string;
} {
  try {
    const parsed: unknown = JSON.parse(jsonText);
    const list = Array.isArray(parsed)
      ? parsed
      : parsed &&
          typeof parsed === 'object' &&
          Array.isArray((parsed as { questions?: unknown }).questions)
        ? (parsed as { questions: unknown[] }).questions
        : null;

    if (!list) {
      return {
        error:
          'JSON must be an array of questions or an object with a "questions" array.',
      };
    }

    const valid = list.filter(isValidQuestion);
    if (valid.length === 0) {
      return { error: 'No valid questions found in the uploaded JSON file.' };
    }

    const seen = new Set<string>();
    const deduped = valid.map((q, idx) => {
      let id = q.id;
      if (seen.has(id)) {
        id = `${q.id}_${idx}`;
      }
      seen.add(id);
      return { ...q, id };
    });

    return { questions: deduped };
  } catch {
    return { error: 'Could not parse JSON. Please check the file format.' };
  }
}

export function loadLeaderboard(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.leaderboard);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return (parsed as LeaderboardEntry[]).sort(
      (a, b) => b.score - a.score || b.totalCorrect - a.totalCorrect,
    );
  } catch {
    return [];
  }
}

export function addLeaderboardEntry(entry: LeaderboardEntry): LeaderboardEntry[] {
  const existing = loadLeaderboard();
  const updated = [entry, ...existing]
    .sort((a, b) => b.score - a.score || b.totalCorrect - a.totalCorrect)
    .slice(0, 100);
  try {
    localStorage.setItem(STORAGE_KEYS.leaderboard, JSON.stringify(updated));
  } catch {
    // Ignore quota errors
  }
  return updated;
}

export function clearLeaderboard(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.leaderboard);
  } catch {
    // Ignore storage errors
  }
}

export function loadManagerPin(): string {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.managerPin);
    return saved && /^\d{4,6}$/.test(saved) ? saved : DEFAULT_MANAGER_PIN;
  } catch {
    return DEFAULT_MANAGER_PIN;
  }
}

export function saveManagerPin(pin: string): void {
  try {
    localStorage.setItem(STORAGE_KEYS.managerPin, pin);
  } catch {
    // Ignore storage errors
  }
}

export function loadLastStaffName(): string {
  try {
    return localStorage.getItem(STORAGE_KEYS.lastStaffName) ?? '';
  } catch {
    return '';
  }
}

export function saveLastStaffName(name: string): void {
  try {
    localStorage.setItem(STORAGE_KEYS.lastStaffName, name.trim());
  } catch {
    // Ignore storage errors
  }
}

export function loadSeenQuestionIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.seenQuestionIds);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === 'string');
  } catch {
    return [];
  }
}

export function markQuestionSeen(id: string): string[] {
  const existing = loadSeenQuestionIds().filter((item) => item !== id);
  const updated = [...existing, id];
  try {
    localStorage.setItem(STORAGE_KEYS.seenQuestionIds, JSON.stringify(updated));
  } catch {
    // Ignore storage errors
  }
  return updated;
}

export function clearSeenQuestionIds(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.seenQuestionIds);
  } catch {
    // Ignore storage errors
  }
}

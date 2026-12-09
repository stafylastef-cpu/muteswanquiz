import { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Download,
  Edit3,
  KeyRound,
  Lock,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { DEFAULT_QUESTIONS } from '../data/defaultQuestions';
import { formatCorrectAnswer } from '../engine/quizEngine';
import {
  DEFAULT_MANAGER_PIN,
  loadManagerPin,
  parseImportedQuestionsJson,
  saveManagerPin,
} from '../storage/storage';
import {
  CATEGORY_META,
  DRINK_CATEGORIES,
  LEVEL_META,
  LEVEL_ORDER,
  QUESTION_TYPES,
  QUESTION_TYPE_META,
  getQuestionType,
  type DifficultyLevel,
  type DrinkCategory,
  type MatchPair,
  type Question,
  type QuestionType,
} from '../types/quiz';

interface ManagerScreenProps {
  questions: Question[];
  onSaveQuestions: (next: Question[]) => void;
  onResetQuestions: () => void;
  onClearLeaderboard: () => void;
  onBack: () => void;
}

type ManagerTab = 'questions' | 'settings';

interface QuestionDraft {
  id: string | null;
  type: QuestionType;
  category: DrinkCategory;
  level: DifficultyLevel;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  correctAnswer: boolean;
  correctIndices: number[];
  pairs: [MatchPair, MatchPair, MatchPair];
  tip: string;
}

function emptyDraft(
  category: DrinkCategory = 'beers',
  level: DifficultyLevel = 'easy',
  type: QuestionType = 'multiple-choice',
): QuestionDraft {
  return {
    id: null,
    type,
    category,
    level,
    prompt: '',
    options: ['', '', '', ''],
    correctIndex: 0,
    correctAnswer: true,
    correctIndices: [0, 1],
    pairs: [
      { left: '', right: '' },
      { left: '', right: '' },
      { left: '', right: '' },
    ],
    tip: '',
  };
}

function questionToDraft(q: Question): QuestionDraft {
  const qType = getQuestionType(q);
  const base = emptyDraft(q.category, q.level, qType);
  base.id = q.id;
  base.prompt = q.prompt;
  base.tip = q.tip;

  if (qType === 'multiple-choice' || qType === 'odd-one-out') {
    if ('options' in q && 'correctIndex' in q) {
      base.options = [...q.options] as [string, string, string, string];
      base.correctIndex = q.correctIndex;
    }
  } else if (q.type === 'true-false') {
    base.correctAnswer = q.correctAnswer;
  } else if (q.type === 'multi-select') {
    base.options = [...q.options] as [string, string, string, string];
    base.correctIndices = [...q.correctIndices];
  } else if (q.type === 'match-pairs') {
    base.pairs = q.pairs.map((p) => ({ ...p })) as [
      MatchPair,
      MatchPair,
      MatchPair,
    ];
  }

  return base;
}

export function ManagerScreen({
  questions,
  onSaveQuestions,
  onResetQuestions,
  onClearLeaderboard,
  onBack,
}: ManagerScreenProps) {
  const [savedPin, setSavedPin] = useState<string>(() => loadManagerPin());
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [tab, setTab] = useState<ManagerTab>('questions');
  const [catFilter, setCatFilter] = useState<'all' | DrinkCategory>('all');
  const [lvlFilter, setLvlFilter] = useState<'all' | DifficultyLevel>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | QuestionType>('all');
  const [search, setSearch] = useState('');

  const [draft, setDraft] = useState<QuestionDraft | null>(null);
  const [banner, setBanner] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null,
  );
  const [newPin, setNewPin] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmClearLb, setConfirmClearLb] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const lowBuckets = useMemo(() => {
    const warnings: string[] = [];
    for (const cat of DRINK_CATEGORIES) {
      for (const lvl of LEVEL_ORDER) {
        const count = questions.filter(
          (q) => q.category === cat && q.level === lvl,
        ).length;
        if (count < 11) {
          warnings.push(
            `${CATEGORY_META[cat].shortLabel} / ${LEVEL_META[lvl].label} (${count})`,
          );
        }
      }
    }
    return warnings;
  }, [questions]);

  const filteredQuestions = useMemo(() => {
    const term = search.trim().toLowerCase();
    return questions.filter((q) => {
      if (catFilter !== 'all' && q.category !== catFilter) return false;
      if (lvlFilter !== 'all' && q.level !== lvlFilter) return false;
      if (typeFilter !== 'all' && getQuestionType(q) !== typeFilter) return false;
      if (term) {
        const haystack =
          `${q.prompt} ${formatCorrectAnswer(q)} ${q.tip}`.toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      return true;
    });
  }, [questions, catFilter, lvlFilter, typeFilter, search]);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === savedPin) {
      setUnlocked(true);
      setPinError('');
      setPinInput('');
    } else {
      setPinError('Incorrect PIN. Please try again.');
    }
  };

  const handleSaveDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;

    const trimmedPrompt = draft.prompt.trim();
    if (!trimmedPrompt) {
      setBanner({ type: 'err', text: 'Please enter a question prompt.' });
      return;
    }

    const id =
      draft.id ??
      `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    let built: Question;

    if (draft.type === 'multiple-choice' || draft.type === 'odd-one-out') {
      const trimmedOptions = draft.options.map((o) => o.trim()) as [
        string,
        string,
        string,
        string,
      ];
      if (trimmedOptions.some((o) => !o)) {
        setBanner({
          type: 'err',
          text: 'Please fill in all 4 answer options.',
        });
        return;
      }
      built = {
        id,
        type: draft.type,
        category: draft.category,
        level: draft.level,
        prompt: trimmedPrompt,
        options: trimmedOptions,
        correctIndex: draft.correctIndex,
        tip: draft.tip.trim(),
      };
    } else if (draft.type === 'true-false') {
      built = {
        id,
        type: 'true-false',
        category: draft.category,
        level: draft.level,
        prompt: trimmedPrompt,
        correctAnswer: draft.correctAnswer,
        tip: draft.tip.trim(),
      };
    } else if (draft.type === 'multi-select') {
      const trimmedOptions = draft.options.map((o) => o.trim()) as [
        string,
        string,
        string,
        string,
      ];
      if (trimmedOptions.some((o) => !o)) {
        setBanner({
          type: 'err',
          text: 'Please fill in all 4 answer options.',
        });
        return;
      }
      if (draft.correctIndices.length < 2) {
        setBanner({
          type: 'err',
          text: 'Select at least 2 correct options for Pick All That Apply.',
        });
        return;
      }
      built = {
        id,
        type: 'multi-select',
        category: draft.category,
        level: draft.level,
        prompt: trimmedPrompt,
        options: trimmedOptions,
        correctIndices: [...draft.correctIndices].sort((a, b) => a - b),
        tip: draft.tip.trim(),
      };
    } else {
      const cleanedPairs = draft.pairs.map((p) => ({
        left: p.left.trim(),
        right: p.right.trim(),
      })) as [MatchPair, MatchPair, MatchPair];
      if (cleanedPairs.some((p) => !p.left || !p.right)) {
        setBanner({
          type: 'err',
          text: 'Please fill in all 3 left and right match pairs.',
        });
        return;
      }
      built = {
        id,
        type: 'match-pairs',
        category: draft.category,
        level: draft.level,
        prompt: trimmedPrompt,
        pairs: cleanedPairs,
        tip: draft.tip.trim(),
      };
    }

    if (draft.id) {
      onSaveQuestions(questions.map((q) => (q.id === draft.id ? built : q)));
      setBanner({ type: 'ok', text: 'Question updated and saved.' });
    } else {
      onSaveQuestions([built, ...questions]);
      setBanner({ type: 'ok', text: 'New custom question added to the bank!' });
    }

    setDraft(null);
  };

  const handleDeleteQuestion = (id: string) => {
    const next = questions.filter((q) => q.id !== id);
    onSaveQuestions(next);
    setBanner({ type: 'ok', text: 'Question removed.' });
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(questions, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mute-swan-drinks-questions.json';
    a.click();
    URL.revokeObjectURL(url);
    setBanner({
      type: 'ok',
      text: `Exported ${questions.length} questions as JSON.`,
    });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const result = parseImportedQuestionsJson(text);
      if (result.error || !result.questions) {
        setBanner({ type: 'err', text: result.error ?? 'Import failed.' });
      } else {
        onSaveQuestions(result.questions);
        setBanner({
          type: 'ok',
          text: `Imported ${result.questions.length} valid questions successfully!`,
        });
      }
    } catch {
      setBanner({ type: 'err', text: 'Could not read the selected file.' });
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleChangePin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{4,6}$/.test(newPin.trim())) {
      setBanner({ type: 'err', text: 'PIN must be 4 to 6 digits.' });
      return;
    }
    const clean = newPin.trim();
    saveManagerPin(clean);
    setSavedPin(clean);
    setNewPin('');
    setBanner({ type: 'ok', text: 'Manager PIN updated.' });
  };

  if (!unlocked) {
    return (
      <div>
        <header className="top-bar">
          <button type="button" className="btn btn-sm" onClick={onBack}>
            <ArrowLeft size={16} />
            <span>Back</span>
          </button>
          <h1 className="brand-title" style={{ fontSize: '1.1rem' }}>
            Manager Mode
          </h1>
          <div style={{ width: 72 }} />
        </header>

        <section className="card" style={{ maxWidth: 420, margin: '28px auto 0' }}>
          <div className="modal-header-center">
            <div className="modal-emblem modal-emblem-win">
              <Lock size={28} />
            </div>
            <h2 className="modal-title" style={{ fontSize: '1.35rem' }}>
              Enter Manager PIN
            </h2>
            <p className="modal-subtitle">
              Customize your pub’s drink questions, import/export menus, or manage
              the staff leaderboard.
            </p>
          </div>

          <form onSubmit={handlePinSubmit} className="form-stack">
            <input
              type="password"
              inputMode="numeric"
              className="text-input"
              placeholder="4–6 digit PIN"
              maxLength={6}
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
                setPinError('');
              }}
              data-testid="manager-pin-input"
              autoFocus
            />

            {pinError && (
              <div
                className="status-banner status-banner-err"
                style={{ marginBottom: 0 }}
              >
                {pinError}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              data-testid="manager-unlock-btn"
            >
              Unlock Manager Mode
            </button>

            {savedPin === DEFAULT_MANAGER_PIN && (
              <p
                style={{
                  margin: '4px 0 0',
                  textAlign: 'center',
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                }}
              >
                Default PIN is <strong>{DEFAULT_MANAGER_PIN}</strong> (you can
                change it inside Settings).
              </p>
            )}
          </form>
        </section>
      </div>
    );
  }

  return (
    <div>
      <header className="top-bar">
        <button type="button" className="btn btn-sm" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>
        <h1 className="brand-title" style={{ fontSize: '1.12rem' }}>
          Manager Studio ({questions.length} Qs)
        </h1>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() =>
            setDraft(
              emptyDraft(
                catFilter === 'all' ? 'beers' : catFilter,
                lvlFilter === 'all' ? 'easy' : lvlFilter,
                typeFilter === 'all' ? 'multiple-choice' : typeFilter,
              ),
            )
          }
          data-testid="add-question-btn"
        >
          <Plus size={16} />
          <span>Add</span>
        </button>
      </header>

      {banner && (
        <div
          className={`status-banner ${
            banner.type === 'ok' ? 'status-banner-ok' : 'status-banner-err'
          }`}
        >
          {banner.text}
        </div>
      )}

      <div className="tabs-row">
        <button
          type="button"
          className={`btn ${tab === 'questions' ? 'btn-primary' : ''}`}
          onClick={() => setTab('questions')}
        >
          Questions ({questions.length})
        </button>
        <button
          type="button"
          className={`btn ${tab === 'settings' ? 'btn-primary' : ''}`}
          onClick={() => setTab('settings')}
        >
          Backup &amp; Settings
        </button>
      </div>

      {tab === 'questions' ? (
        <div>
          {lowBuckets.length > 0 && (
            <div className="bucket-warning">
              <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <AlertTriangle size={14} /> Recommended minimum (11+ per level):
              </strong>{' '}
              Low question count in: {lowBuckets.join(', ')}.
            </div>
          )}

          <div className="manager-controls">
            <select
              className="select-input"
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value as 'all' | DrinkCategory)}
              aria-label="Filter by Drink Category"
            >
              <option value="all">All Categories</option>
              {DRINK_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {CATEGORY_META[c].label}
                </option>
              ))}
            </select>

            <select
              className="select-input"
              value={lvlFilter}
              onChange={(e) => setLvlFilter(e.target.value as 'all' | DifficultyLevel)}
              aria-label="Filter by Difficulty Level"
            >
              <option value="all">All Levels</option>
              {LEVEL_ORDER.map((l) => (
                <option key={l} value={l}>
                  {LEVEL_META[l].label}
                </option>
              ))}
            </select>
          </div>

          <div className="manager-controls" style={{ gridTemplateColumns: '1fr 1.3fr' }}>
            <select
              className="select-input"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as 'all' | QuestionType)}
              aria-label="Filter by Question Style"
            >
              <option value="all">All Styles</option>
              {QUESTION_TYPES.map((t) => (
                <option key={t} value={t}>
                  {QUESTION_TYPE_META[t].label}
                </option>
              ))}
            </select>

            <input
              type="search"
              className="text-input"
              placeholder="Search questions or tips..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="question-admin-list" style={{ marginTop: 12 }}>
            {filteredQuestions.map((q) => {
              const qType = getQuestionType(q);
              return (
                <div key={q.id} className="question-admin-item">
                  <div className="question-admin-head">
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <span className="cat-chip">
                        {CATEGORY_META[q.category].shortLabel}
                      </span>
                      <span
                        className="cat-chip"
                        style={{ color: LEVEL_META[q.level].color }}
                      >
                        {LEVEL_META[q.level].label}
                      </span>
                      <span className="style-chip">
                        {QUESTION_TYPE_META[qType].shortLabel}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => setDraft(questionToDraft(q))}
                        aria-label="Edit question"
                      >
                        <Edit3 size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDeleteQuestion(q.id)}
                        aria-label="Delete question"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <p className="question-admin-prompt">{q.prompt}</p>
                  <p className="question-admin-answer">
                    ✓ {formatCorrectAnswer(q)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="form-stack">
          <section className="card form-stack">
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)' }}>
              Share / Backup Pub Question Bank
            </h3>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              Export your customized Mute Swan drinks menu to a JSON file, then
              import it on any other staff phone or bar tablet.
            </p>
            <div className="modal-actions-row">
              <button type="button" className="btn" onClick={handleExportJson}>
                <Download size={16} />
                <span>Export JSON</span>
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={16} />
                <span>Import JSON</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                style={{ display: 'none' }}
                onChange={handleImportFile}
              />
            </div>
          </section>

          <section className="card form-stack">
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)' }}>
              Change Manager PIN
            </h3>
            <form onSubmit={handleChangePin} className="option-editor-row">
              <input
                type="password"
                inputMode="numeric"
                className="text-input"
                placeholder="New 4–6 digit PIN"
                maxLength={6}
                value={newPin}
                onChange={(e) => setNewPin(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">
                <KeyRound size={16} />
                <span>Update</span>
              </button>
            </form>
          </section>

          <section className="card form-stack">
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)' }}>
              Reset Data
            </h3>

            {!confirmReset ? (
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => setConfirmReset(true)}
              >
                <RotateCcw size={16} />
                <span>Restore Default {DEFAULT_QUESTIONS.length} Pub Questions</span>
              </button>
            ) : (
              <div className="quit-confirm-bar" style={{ marginBottom: 0 }}>
                <span>
                  Replace all custom edits with the default {DEFAULT_QUESTIONS.length}{' '}
                  questions?
                </span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => setConfirmReset(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-danger"
                    onClick={() => {
                      onResetQuestions();
                      setConfirmReset(false);
                      setBanner({
                        type: 'ok',
                        text: `Restored default ${DEFAULT_QUESTIONS.length} pub questions.`,
                      });
                    }}
                  >
                    Confirm
                  </button>
                </div>
              </div>
            )}

            {!confirmClearLb ? (
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => setConfirmClearLb(true)}
              >
                <Trash2 size={16} />
                <span>Clear Local Staff Leaderboard</span>
              </button>
            ) : (
              <div className="quit-confirm-bar" style={{ marginBottom: 0 }}>
                <span>Delete all saved staff scores on this device?</span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => setConfirmClearLb(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-danger"
                    onClick={() => {
                      onClearLeaderboard();
                      setConfirmClearLb(false);
                      setBanner({ type: 'ok', text: 'Leaderboard cleared.' });
                    }}
                  >
                    Confirm
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* Add / Edit Question Modal */}
      {draft && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card" data-testid="question-editor-modal">
            <div className="top-bar" style={{ marginBottom: 14 }}>
              <h2 className="modal-title" style={{ fontSize: '1.25rem', margin: 0 }}>
                {draft.id ? 'Edit Question' : 'Add Custom Pub Question'}
              </h2>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => setDraft(null)}
                aria-label="Close editor"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSaveDraft} className="form-stack">
              <div>
                <label className="field-label">Question Style</label>
                <select
                  className="select-input"
                  value={draft.type}
                  onChange={(e) =>
                    setDraft({ ...draft, type: e.target.value as QuestionType })
                  }
                  data-testid="editor-type-select"
                >
                  {QUESTION_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {QUESTION_TYPE_META[t].label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="manager-controls" style={{ marginBottom: 0 }}>
                <div>
                  <label className="field-label">Category</label>
                  <select
                    className="select-input"
                    value={draft.category}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        category: e.target.value as DrinkCategory,
                      })
                    }
                  >
                    {DRINK_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {CATEGORY_META[c].label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="field-label">Level</label>
                  <select
                    className="select-input"
                    value={draft.level}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        level: e.target.value as DifficultyLevel,
                      })
                    }
                  >
                    {LEVEL_ORDER.map((l) => (
                      <option key={l} value={l}>
                        {LEVEL_META[l].label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="field-label">Question / Statement</label>
                <textarea
                  className="textarea-input"
                  rows={3}
                  placeholder="Enter your pub question or True/False statement..."
                  value={draft.prompt}
                  onChange={(e) => setDraft({ ...draft, prompt: e.target.value })}
                  data-testid="editor-prompt-input"
                />
              </div>

              {/* Dynamic answer fields per question style */}
              {(draft.type === 'multiple-choice' || draft.type === 'odd-one-out') && (
                <div>
                  <label className="field-label">
                    Answer Choices (select the correct one)
                  </label>
                  <div className="form-stack" style={{ gap: 8, marginTop: 6 }}>
                    {draft.options.map((opt, idx) => (
                      <div key={idx} className="option-editor-row">
                        <input
                          type="radio"
                          name="correctIndex"
                          className="radio-correct"
                          checked={draft.correctIndex === idx}
                          onChange={() =>
                            setDraft({
                              ...draft,
                              correctIndex: idx as 0 | 1 | 2 | 3,
                            })
                          }
                          aria-label={`Mark option ${idx + 1} as correct`}
                        />
                        <input
                          type="text"
                          className="text-input"
                          placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                          value={opt}
                          onChange={(e) => {
                            const nextOpts = [...draft.options] as [
                              string,
                              string,
                              string,
                              string,
                            ];
                            nextOpts[idx] = e.target.value;
                            setDraft({ ...draft, options: nextOpts });
                          }}
                          data-testid={`editor-option-${idx}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {draft.type === 'true-false' && (
                <div>
                  <label className="field-label">Correct Answer</label>
                  <div className="tabs-row" style={{ marginBottom: 0, marginTop: 6 }}>
                    <button
                      type="button"
                      className={`btn ${draft.correctAnswer ? 'btn-primary' : ''}`}
                      onClick={() => setDraft({ ...draft, correctAnswer: true })}
                    >
                      TRUE
                    </button>
                    <button
                      type="button"
                      className={`btn ${!draft.correctAnswer ? 'btn-primary' : ''}`}
                      onClick={() => setDraft({ ...draft, correctAnswer: false })}
                    >
                      FALSE
                    </button>
                  </div>
                </div>
              )}

              {draft.type === 'multi-select' && (
                <div>
                  <label className="field-label">
                    Options (tick ALL correct answers — at least 2)
                  </label>
                  <div className="form-stack" style={{ gap: 8, marginTop: 6 }}>
                    {draft.options.map((opt, idx) => {
                      const checked = draft.correctIndices.includes(idx);
                      return (
                        <div key={idx} className="option-editor-row">
                          <input
                            type="checkbox"
                            className="radio-correct"
                            checked={checked}
                            onChange={() => {
                              const next = checked
                                ? draft.correctIndices.filter((v) => v !== idx)
                                : [...draft.correctIndices, idx];
                              setDraft({ ...draft, correctIndices: next });
                            }}
                          />
                          <input
                            type="text"
                            className="text-input"
                            placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                            value={opt}
                            onChange={(e) => {
                              const nextOpts = [...draft.options] as [
                                string,
                                string,
                                string,
                                string,
                              ];
                              nextOpts[idx] = e.target.value;
                              setDraft({ ...draft, options: nextOpts });
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {draft.type === 'match-pairs' && (
                <div>
                  <label className="field-label">3 Matching Pairs (Left → Right)</label>
                  <div className="form-stack" style={{ gap: 8, marginTop: 6 }}>
                    {draft.pairs.map((pair, idx) => (
                      <div key={idx} className="manager-controls" style={{ marginBottom: 0 }}>
                        <input
                          type="text"
                          className="text-input"
                          placeholder={`Left ${idx + 1}`}
                          value={pair.left}
                          onChange={(e) => {
                            const next = draft.pairs.map((p, i) =>
                              i === idx ? { ...p, left: e.target.value } : p,
                            ) as [MatchPair, MatchPair, MatchPair];
                            setDraft({ ...draft, pairs: next });
                          }}
                        />
                        <input
                          type="text"
                          className="text-input"
                          placeholder={`Match ${idx + 1}`}
                          value={pair.right}
                          onChange={(e) => {
                            const next = draft.pairs.map((p, i) =>
                              i === idx ? { ...p, right: e.target.value } : p,
                            ) as [MatchPair, MatchPair, MatchPair];
                            setDraft({ ...draft, pairs: next });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="field-label">
                  Bartender Tip / Tasting Note (Optional)
                </label>
                <textarea
                  className="textarea-input"
                  rows={2}
                  placeholder="Short note shown after answering to help staff remember..."
                  value={draft.tip}
                  onChange={(e) => setDraft({ ...draft, tip: e.target.value })}
                  data-testid="editor-tip-input"
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg"
                data-testid="editor-save-btn"
              >
                <Save size={18} />
                <span>Save Question</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

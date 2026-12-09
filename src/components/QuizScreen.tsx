import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Flame,
  Heart,
  X,
  XCircle,
} from 'lucide-react';
import { getCurrentLevel, shuffle } from '../engine/quizEngine';
import {
  CATEGORY_META,
  LEVEL_META,
  LEVEL_ORDER,
  QUESTION_TYPE_META,
  getQuestionType,
  type QuizRunState,
  type SubmittedAnswer,
} from '../types/quiz';

interface QuizScreenProps {
  run: QuizRunState;
  onSelectAnswer: (answer: SubmittedAnswer) => void;
  onContinue: () => void;
  onQuit: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
const PAIR_COLORS = ['#467782', '#E59A28', '#B84A62'] as const;

export function QuizScreen({
  run,
  onSelectAnswer,
  onContinue,
  onQuit,
}: QuizScreenProps) {
  const [confirmQuit, setConfirmQuit] = useState(false);

  // Local draft state for multi-select & match-pairs before submitting
  const [multiSelected, setMultiSelected] = useState<number[]>([]);
  const [activeLeft, setActiveLeft] = useState<string | null>(null);
  const [pairMapping, setPairMapping] = useState<Record<string, string>>({});

  const currentLevel = getCurrentLevel(run);
  const levelMeta = LEVEL_META[currentLevel];
  const question = run.currentQuestion;
  const qType = question ? getQuestionType(question) : 'multiple-choice';
  const typeMeta = QUESTION_TYPE_META[qType];
  const isAnswered = run.status === 'answered';
  const lostLifeThisTurn = isAnswered && run.lastAnswerCorrect === false;

  // Reset local interactive state whenever the active question changes
  useEffect(() => {
    setMultiSelected([]);
    setActiveLeft(null);
    setPairMapping({});
  }, [question?.id]);

  // Shuffled right column for match-pairs (stable per question)
  const shuffledRightOptions = useMemo(() => {
    if (!question || question.type !== 'match-pairs') return [];
    const rights = question.pairs.map((p) => p.right);
    const shuffled = shuffle(rights);
    // Avoid identical top-to-bottom order if possible
    const allSame = shuffled.every((r, idx) => r === rights[idx]);
    if (allSame && shuffled.length >= 2) {
      return [shuffled[1], shuffled[2] ?? shuffled[0], shuffled[0]].slice(
        0,
        shuffled.length,
      );
    }
    return shuffled;
  }, [question]);

  // Keyboard support for desktop/tablet users
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (run.status === 'playing' && question) {
        const key = e.key.toLowerCase();
        if (qType === 'multiple-choice' || qType === 'odd-one-out') {
          const idx =
            key === '1' || key === 'a'
              ? 0
              : key === '2' || key === 'b'
                ? 1
                : key === '3' || key === 'c'
                  ? 2
                  : key === '4' || key === 'd'
                    ? 3
                    : -1;
          if (idx >= 0) {
            e.preventDefault();
            onSelectAnswer({ kind: 'single', index: idx });
          }
        } else if (qType === 'true-false') {
          if (key === 't' || key === '1') {
            e.preventDefault();
            onSelectAnswer({ kind: 'boolean', value: true });
          } else if (key === 'f' || key === '2') {
            e.preventDefault();
            onSelectAnswer({ kind: 'boolean', value: false });
          }
        }
      } else if (run.status === 'answered') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onContinue();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [run.status, question, qType, onSelectAnswer, onContinue]);

  if (!question) {
    return null;
  }

  const getContinueLabel = () => {
    if (run.lives <= 0) return 'See Results';
    if (run.correctInLevel >= run.targetPerLevel) {
      return run.levelIndex >= LEVEL_ORDER.length - 1
        ? 'See Final Results'
        : `Complete ${levelMeta.label} Level`;
    }
    if (run.lastAnswerCorrect === false) {
      return `Answer Extra Question (${run.correctInLevel}/${run.targetPerLevel})`;
    }
    return 'Next Question';
  };

  const toggleMultiOption = (idx: number) => {
    if (isAnswered) return;
    setMultiSelected((prev) =>
      prev.includes(idx) ? prev.filter((v) => v !== idx) : [...prev, idx],
    );
  };

  const handleLeftTap = (leftLabel: string) => {
    if (isAnswered) return;
    if (activeLeft === leftLabel) {
      setActiveLeft(null);
      return;
    }
    setActiveLeft(leftLabel);
  };

  const handleRightTap = (rightLabel: string) => {
    if (isAnswered) return;
    if (!activeLeft) {
      // Allow unlinking by tapping an already-paired right card
      const linkedLeft = Object.keys(pairMapping).find(
        (l) => pairMapping[l] === rightLabel,
      );
      if (linkedLeft) {
        const next = { ...pairMapping };
        delete next[linkedLeft];
        setPairMapping(next);
      }
      return;
    }

    const next = { ...pairMapping };
    // Remove rightLabel from any previous left pairing
    for (const key of Object.keys(next)) {
      if (next[key] === rightLabel) {
        delete next[key];
      }
    }
    next[activeLeft] = rightLabel;
    setPairMapping(next);
    setActiveLeft(null);
  };

  const getPairSlotIndex = (leftLabel: string): number => {
    if (question.type !== 'match-pairs') return -1;
    return question.pairs.findIndex((p) => p.left === leftLabel);
  };

  const getRightLinkedLeft = (rightLabel: string): string | undefined => {
    const map =
      isAnswered && run.lastSubmittedAnswer?.kind === 'pairs'
        ? run.lastSubmittedAnswer.mapping
        : pairMapping;
    return Object.keys(map).find((l) => map[l] === rightLabel);
  };

  return (
    <div>
      {/* Top HUD */}
      <div className="quiz-hud">
        <button
          type="button"
          className="btn btn-sm btn-ghost"
          onClick={() => setConfirmQuit(true)}
          aria-label="Quit Quiz"
        >
          <ArrowLeft size={16} />
          <span>Exit</span>
        </button>

        <div className="hud-center">
          <span
            className="level-badge"
            style={{
              color: levelMeta.color,
              backgroundColor: `${levelMeta.color}1A`,
            }}
            data-testid="current-level-badge"
          >
            {levelMeta.label} • Lvl {run.levelIndex + 1}/4
          </span>
          <span className="hud-score">
            {run.staffName} • {run.score.toLocaleString()} pts
          </span>
        </div>

        <div
          className={`lives-row ${lostLifeThisTurn ? 'lives-shake' : ''}`}
          aria-label={`${run.lives} of ${run.maxLives} lives remaining`}
          data-testid="lives-display"
        >
          {Array.from({ length: run.maxLives }).map((_, idx) => {
            const alive = idx < run.lives;
            return (
              <Heart
                key={idx}
                size={18}
                className={`heart-icon ${alive ? 'heart-alive' : 'heart-lost'}`}
              />
            );
          })}
        </div>
      </div>

      {confirmQuit && (
        <div className="quit-confirm-bar">
          <span>Leave this quiz? Your current run will not be saved.</span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setConfirmQuit(false)}
            >
              Stay
            </button>
            <button
              type="button"
              className="btn btn-sm btn-danger"
              onClick={onQuit}
            >
              Quit
            </button>
          </div>
        </div>
      )}

      {/* Level Progress Panel */}
      <section className="progress-panel">
        <div className="progress-header">
          <span className="progress-count" data-testid="level-progress-text">
            <span>{run.correctInLevel}</span> / {run.targetPerLevel} correct to
            pass {levelMeta.label}
          </span>
          {run.extraQuestionsAddedInLevel > 0 && (
            <span className="extra-pill" data-testid="extra-questions-badge">
              <AlertTriangle size={13} />+{run.extraQuestionsAddedInLevel} Extra{' '}
              {run.extraQuestionsAddedInLevel === 1 ? 'Question' : 'Questions'}
            </span>
          )}
        </div>

        <div
          className="segment-bar"
          role="progressbar"
          aria-valuenow={run.correctInLevel}
          aria-valuemin={0}
          aria-valuemax={run.targetPerLevel}
        >
          {Array.from({ length: run.targetPerLevel }).map((_, idx) => (
            <div
              key={idx}
              className={`segment ${idx < run.correctInLevel ? 'segment-filled' : ''}`}
            />
          ))}
        </div>

        <div className="level-steps">
          {LEVEL_ORDER.map((lvl, idx) => {
            const isCurrent = idx === run.levelIndex;
            const isDone = run.levelSummaries[lvl].completed;
            return (
              <span
                key={lvl}
                className={`level-step ${
                  isCurrent
                    ? 'level-step-active'
                    : isDone
                      ? 'level-step-done'
                      : ''
                }`}
              >
                {isDone && <CheckCircle2 size={12} />}
                {LEVEL_META[lvl].label}
              </span>
            );
          })}
        </div>
      </section>

      {/* Active Question Card */}
      <section className="card question-card">
        <div className="question-meta-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <span className="cat-chip">
              {CATEGORY_META[question.category].shortLabel}
            </span>
            <span className="style-chip" data-testid="question-style-badge">
              {typeMeta.shortLabel}
            </span>
          </div>
          {run.streak >= 2 && (
            <span className="streak-chip">
              <Flame size={14} />
              {run.streak} Streak!
            </span>
          )}
        </div>

        <h2 className="question-prompt" data-testid="question-prompt">
          {question.prompt}
        </h2>

        {qType !== 'multiple-choice' && (
          <p className="question-hint">{typeMeta.hint}</p>
        )}

        {/* 1 & 2. MULTIPLE CHOICE / ODD ONE OUT */}
        {(qType === 'multiple-choice' || qType === 'odd-one-out') &&
          'options' in question &&
          'correctIndex' in question && (
            <div className="options-list">
              {question.options.map((option, idx) => {
                const chosenIdx =
                  run.lastSubmittedAnswer?.kind === 'single'
                    ? run.lastSubmittedAnswer.index
                    : null;
                let stateClass = '';
                if (isAnswered) {
                  if (idx === question.correctIndex) {
                    stateClass = 'option-correct';
                  } else if (idx === chosenIdx) {
                    stateClass = 'option-wrong';
                  } else {
                    stateClass = 'option-muted';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    className={`option-btn ${stateClass}`}
                    disabled={isAnswered}
                    onClick={() => onSelectAnswer({ kind: 'single', index: idx })}
                    data-testid={`option-${idx}`}
                  >
                    <span className="option-letter">{OPTION_LETTERS[idx]}</span>
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
          )}

        {/* 3. TRUE / FALSE */}
        {question.type === 'true-false' && (
          <div className="tf-grid">
            {[true, false].map((val) => {
              const chosenVal =
                run.lastSubmittedAnswer?.kind === 'boolean'
                  ? run.lastSubmittedAnswer.value
                  : null;
              let stateClass = '';
              if (isAnswered) {
                if (val === question.correctAnswer) {
                  stateClass = 'option-correct';
                } else if (val === chosenVal) {
                  stateClass = 'option-wrong';
                } else {
                  stateClass = 'option-muted';
                }
              }

              return (
                <button
                  key={String(val)}
                  type="button"
                  className={`tf-btn ${stateClass}`}
                  disabled={isAnswered}
                  onClick={() => onSelectAnswer({ kind: 'boolean', value: val })}
                  data-testid={`tf-${val ? 'true' : 'false'}`}
                >
                  {val ? (
                    <Check size={28} color="#34B37A" />
                  ) : (
                    <X size={28} color="#E05252" />
                  )}
                  <span>{val ? 'TRUE' : 'FALSE'}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* 4. PICK ALL THAT APPLY (MULTI-SELECT) */}
        {question.type === 'multi-select' && (
          <div>
            <div className="options-list">
              {question.options.map((option, idx) => {
                const chosenList =
                  isAnswered && run.lastSubmittedAnswer?.kind === 'multi'
                    ? run.lastSubmittedAnswer.indices
                    : multiSelected;
                const isSelected = chosenList.includes(idx);
                const isActuallyCorrect = question.correctIndices.includes(idx);

                let stateClass = '';
                if (!isAnswered) {
                  if (isSelected) stateClass = 'option-selected';
                } else if (isSelected && isActuallyCorrect) {
                  stateClass = 'option-correct';
                } else if (isSelected && !isActuallyCorrect) {
                  stateClass = 'option-wrong';
                } else if (!isSelected && isActuallyCorrect) {
                  stateClass = 'option-missed-correct';
                } else {
                  stateClass = 'option-muted';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    className={`option-btn ${stateClass}`}
                    disabled={isAnswered}
                    onClick={() => toggleMultiOption(idx)}
                    data-testid={`multi-option-${idx}`}
                  >
                    <span className="option-letter">
                      {isSelected ? <Check size={15} /> : OPTION_LETTERS[idx]}
                    </span>
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>

            {!isAnswered && (
              <div className="submit-answer-row">
                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  disabled={multiSelected.length === 0}
                  onClick={() =>
                    onSelectAnswer({ kind: 'multi', indices: multiSelected })
                  }
                  data-testid="submit-multi-btn"
                >
                  Check Answer ({multiSelected.length} selected)
                </button>
              </div>
            )}
          </div>
        )}

        {/* 5. MATCH THE PAIRS */}
        {question.type === 'match-pairs' && (
          <div>
            <div className="match-grid">
              <div className="match-col">
                <span className="match-col-label">1. Tap Item</span>
                {question.pairs.map((pair, idx) => {
                  const map =
                    isAnswered && run.lastSubmittedAnswer?.kind === 'pairs'
                      ? run.lastSubmittedAnswer.mapping
                      : pairMapping;
                  const pairedRight = map[pair.left];
                  const isPaired = Boolean(pairedRight);
                  const isActive = activeLeft === pair.left;
                  const pairColor = PAIR_COLORS[idx % PAIR_COLORS.length];

                  let stateClass = '';
                  if (isAnswered) {
                    stateClass =
                      pairedRight === pair.right
                        ? 'option-correct'
                        : 'option-wrong';
                  } else if (isActive) {
                    stateClass = 'match-card-active';
                  }

                  return (
                    <button
                      key={pair.left}
                      type="button"
                      className={`match-card ${stateClass}`}
                      style={
                        !isAnswered && isPaired
                          ? { borderColor: pairColor }
                          : undefined
                      }
                      disabled={isAnswered}
                      onClick={() => handleLeftTap(pair.left)}
                      data-testid={`match-left-${idx}`}
                    >
                      <span>{pair.left}</span>
                      <span
                        className="match-badge"
                        style={{
                          background: isPaired || isActive ? pairColor : 'var(--bg-subtle)',
                          color: isPaired || isActive ? '#ffffff' : 'var(--text-secondary)',
                        }}
                      >
                        {idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="match-col">
                <span className="match-col-label">2. Tap Match</span>
                {shuffledRightOptions.map((rightLabel, rIdx) => {
                  const linkedLeft = getRightLinkedLeft(rightLabel);
                  const linkedSlot = linkedLeft
                    ? getPairSlotIndex(linkedLeft)
                    : -1;
                  const pairColor =
                    linkedSlot >= 0
                      ? PAIR_COLORS[linkedSlot % PAIR_COLORS.length]
                      : undefined;

                  let stateClass = '';
                  if (isAnswered && linkedLeft) {
                    const correctPair = question.pairs.find(
                      (p) => p.left === linkedLeft,
                    );
                    stateClass =
                      correctPair?.right === rightLabel
                        ? 'option-correct'
                        : 'option-wrong';
                  }

                  return (
                    <button
                      key={rightLabel}
                      type="button"
                      className={`match-card ${stateClass}`}
                      style={
                        !isAnswered && pairColor
                          ? { borderColor: pairColor }
                          : undefined
                      }
                      disabled={isAnswered}
                      onClick={() => handleRightTap(rightLabel)}
                      data-testid={`match-right-${rIdx}`}
                    >
                      <span>{rightLabel}</span>
                      {linkedSlot >= 0 && (
                        <span
                          className="match-badge"
                          style={{ background: pairColor }}
                        >
                          {linkedSlot + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {isAnswered && !run.lastAnswerCorrect && (
              <div className="pair-summary-box">
                <strong style={{ color: 'var(--success-text)' }}>Correct Matches:</strong>
                {question.pairs.map((p) => (
                  <div key={p.left} className="pair-summary-line">
                    <span>{p.left}</span>
                    <span style={{ color: 'var(--swan-teal-dark)' }}>→ {p.right}</span>
                  </div>
                ))}
              </div>
            )}

            {!isAnswered && (
              <div className="submit-answer-row">
                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  disabled={Object.keys(pairMapping).length < question.pairs.length}
                  onClick={() =>
                    onSelectAnswer({ kind: 'pairs', mapping: pairMapping })
                  }
                  data-testid="submit-pairs-btn"
                >
                  Check Matches ({Object.keys(pairMapping).length}/
                  {question.pairs.length} paired)
                </button>
              </div>
            )}
          </div>
        )}

        {/* Answer Feedback */}
        {isAnswered && (
          <div
            className={`feedback-box ${
              run.lastAnswerCorrect ? 'feedback-correct' : 'feedback-wrong'
            }`}
            data-testid="answer-feedback"
          >
            <div className="feedback-title">
              {run.lastAnswerCorrect ? (
                <>
                  <CheckCircle2 size={19} color="#34B37A" />
                  <span>
                    Correct! ({run.correctInLevel}/{run.targetPerLevel} on{' '}
                    {levelMeta.label})
                  </span>
                </>
              ) : run.lives <= 0 ? (
                <>
                  <XCircle size={19} color="#E05252" />
                  <span>Incorrect — All 4 lives lost!</span>
                </>
              ) : (
                <>
                  <XCircle size={19} color="#E05252" />
                  <span>
                    Incorrect — Lost 1 life ({run.lives} left) &amp; added an
                    extra {levelMeta.label} question!
                  </span>
                </>
              )}
            </div>

            {question.tip && <p className="feedback-tip">{question.tip}</p>}

            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={onContinue}
              data-testid="continue-btn"
            >
              <span>{getContinueLabel()}</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

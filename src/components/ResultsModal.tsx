import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Home,
  RotateCcw,
  Skull,
  Trophy,
} from 'lucide-react';
import {
  formatCorrectAnswer,
  formatSubmittedAnswer,
  getAccuracyPercent,
  getCurrentLevel,
} from '../engine/quizEngine';
import {
  CATEGORY_META,
  LEVEL_META,
  LEVEL_ORDER,
  type QuizRunState,
} from '../types/quiz';

interface ResultsModalProps {
  run: QuizRunState;
  onPlayAgain: () => void;
  onGoHome: () => void;
  onOpenLeaderboard: () => void;
}

export function ResultsModal({
  run,
  onPlayAgain,
  onGoHome,
  onOpenLeaderboard,
}: ResultsModalProps) {
  const [showMissed, setShowMissed] = useState(run.missedQuestions.length > 0);
  const won = run.status === 'won';
  const highestLevel = getCurrentLevel(run);
  const accuracy = getAccuracyPercent(run.totalCorrect, run.totalWrong);
  const levelsCleared = LEVEL_ORDER.filter(
    (lvl) => run.levelSummaries[lvl].completed,
  ).length;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card" data-testid="results-modal">
        <div className="modal-header-center">
          <div
            className={`modal-emblem ${
              won ? 'modal-emblem-win' : 'modal-emblem-lose'
            }`}
          >
            {won ? <Trophy size={32} /> : <Skull size={30} />}
          </div>
          <h2 className="modal-title" data-testid="results-title">
            {won ? 'Pub Master! All 4 Levels Cleared' : 'Out of Lives — Game Over'}
          </h2>
          <p className="modal-subtitle">
            {won
              ? `Outstanding work, ${run.staffName}! You conquered ${CATEGORY_META[run.category].label} with ${run.lives} ${run.lives === 1 ? 'life' : 'lives'} to spare.`
              : `Good effort, ${run.staffName}! You reached ${LEVEL_META[highestLevel].label} on ${CATEGORY_META[run.category].label}. Review what tripped you up below.`}
          </p>
        </div>

        <div className="stats-grid">
          <div className="stat-tile">
            <div className="stat-value">{run.score.toLocaleString()}</div>
            <div className="stat-label">Final Score</div>
          </div>
          <div className="stat-tile">
            <div className="stat-value">{accuracy}%</div>
            <div className="stat-label">Accuracy</div>
          </div>
          <div className="stat-tile">
            <div className="stat-value">
              {run.totalCorrect} / {run.totalCorrect + run.totalWrong}
            </div>
            <div className="stat-label">Correct Answers</div>
          </div>
          <div className="stat-tile">
            <div className="stat-value">
              {levelsCleared} / 4
            </div>
            <div className="stat-label">Levels Passed</div>
          </div>
        </div>

        <div className="level-breakdown">
          {LEVEL_ORDER.map((lvl) => {
            const summary = run.levelSummaries[lvl];
            return (
              <div
                key={lvl}
                className={`level-chip-box ${
                  summary.completed ? 'level-chip-box-done' : ''
                }`}
              >
                <div style={{ fontWeight: 700, color: LEVEL_META[lvl].color }}>
                  {LEVEL_META[lvl].label}
                </div>
                <div style={{ marginTop: 3, color: 'var(--text-secondary)' }}>
                  {summary.correct}/8
                </div>
              </div>
            );
          })}
        </div>

        {run.missedQuestions.length > 0 && (
          <div className="missed-section">
            <button
              type="button"
              className="missed-toggle"
              onClick={() => setShowMissed((v) => !v)}
            >
              <span>
                Review Missed Questions ({run.missedQuestions.length})
              </span>
              {showMissed ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>

            {showMissed && (
              <div className="missed-list">
                {run.missedQuestions.map((item, idx) => (
                  <div key={`${item.question.id}-${idx}`} className="missed-item">
                    <p className="missed-q">
                      [{LEVEL_META[item.level].label}] {item.question.prompt}
                    </p>
                    <p className="missed-ans-wrong">
                      Your answer:{' '}
                      {formatSubmittedAnswer(item.question, item.submittedAnswer)}
                    </p>
                    <p className="missed-ans-right">
                      Correct: {formatCorrectAnswer(item.question)}
                    </p>
                    {item.question.tip && (
                      <p className="missed-tip">{item.question.tip}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="modal-actions">
          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={onPlayAgain}
            data-testid="play-again-btn"
          >
            <RotateCcw size={18} />
            <span>Play {CATEGORY_META[run.category].shortLabel} Again</span>
          </button>

          <div className="modal-actions-row">
            <button
              type="button"
              className="btn"
              onClick={onOpenLeaderboard}
              data-testid="results-leaderboard-btn"
            >
              <Trophy size={16} color="#E59A28" />
              <span>Leaderboard</span>
            </button>
            <button
              type="button"
              className="btn"
              onClick={onGoHome}
              data-testid="results-home-btn"
            >
              <Home size={16} />
              <span>Categories</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

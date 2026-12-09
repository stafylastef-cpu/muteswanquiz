import { ArrowRight, CheckCircle2, Heart } from 'lucide-react';
import { getCurrentLevel } from '../engine/quizEngine';
import { LEVEL_META, LEVEL_ORDER, type QuizRunState } from '../types/quiz';

interface LevelUpModalProps {
  run: QuizRunState;
  onStartNextLevel: () => void;
}

export function LevelUpModal({ run, onStartNextLevel }: LevelUpModalProps) {
  const completedLevel = getCurrentLevel(run);
  const nextLevel = LEVEL_ORDER[run.levelIndex + 1];
  if (!nextLevel) return null;

  const completedMeta = LEVEL_META[completedLevel];
  const nextMeta = LEVEL_META[nextLevel];

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card" data-testid="level-up-modal">
        <div className="modal-header-center">
          <div className="modal-emblem modal-emblem-win">
            <CheckCircle2 size={32} />
          </div>
          <h2 className="modal-title">{completedMeta.label} Level Cleared!</h2>
          <p className="modal-subtitle">
            8 out of 8 correct answers nailed. Ready to step up to{' '}
            <strong style={{ color: nextMeta.color }}>{nextMeta.label}</strong> (
            {nextMeta.subtitle})?
          </p>
        </div>

        <div className="stats-grid">
          <div className="stat-tile">
            <div className="stat-value">{run.score.toLocaleString()}</div>
            <div className="stat-label">Current Score</div>
          </div>
          <div className="stat-tile">
            <div
              className="stat-value"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <Heart size={20} color="#E44D5D" fill="#E44D5D" />
              {run.lives} / {run.maxLives}
            </div>
            <div className="stat-label">Lives Carried Over</div>
          </div>
        </div>

        <div className="modal-actions">
          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={onStartNextLevel}
            data-testid="next-level-btn"
          >
            <span>Start {nextMeta.label} Level</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

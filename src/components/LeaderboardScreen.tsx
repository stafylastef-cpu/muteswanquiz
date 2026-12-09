import { useState } from 'react';
import { ArrowLeft, Crown, Trophy } from 'lucide-react';
import { getAccuracyPercent } from '../engine/quizEngine';
import {
  CATEGORY_META,
  LEVEL_META,
  type LeaderboardEntry,
  type QuizCategory,
} from '../types/quiz';

interface LeaderboardScreenProps {
  entries: LeaderboardEntry[];
  onBack: () => void;
}

type FilterCategory = 'everything' | QuizCategory;

const FILTERS: { value: FilterCategory; label: string }[] = [
  { value: 'everything', label: 'All Runs' },
  { value: 'all', label: 'All Drinks' },
  { value: 'beers', label: 'Beers & Ales' },
  { value: 'spirits', label: 'Spirits' },
  { value: 'wines', label: 'Wines' },
];

export function LeaderboardScreen({ entries, onBack }: LeaderboardScreenProps) {
  const [filter, setFilter] = useState<FilterCategory>('everything');

  const filtered =
    filter === 'everything'
      ? entries
      : entries.filter((e) => e.category === filter);

  return (
    <div>
      <header className="top-bar">
        <button type="button" className="btn btn-sm" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Trophy size={20} color="#E59A28" />
          <h1 className="brand-title" style={{ fontSize: '1.15rem' }}>
            Staff Leaderboard
          </h1>
        </div>
        <div style={{ width: 72 }} />
      </header>

      <div className="filter-row">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            className={`chip-btn ${filter === f.value ? 'chip-btn-active' : ''}`}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card empty-state">
          <Trophy size={36} style={{ opacity: 0.35, marginBottom: 10 }} />
          <p style={{ margin: 0, fontWeight: 600 }}>No scores recorded yet.</p>
          <p style={{ margin: '6px 0 0', fontSize: '0.86rem' }}>
            Complete a quiz run to put your name on the pub board!
          </p>
        </div>
      ) : (
        <div className="leaderboard-list" data-testid="leaderboard-list">
          {filtered.map((entry, idx) => {
            const rank = idx + 1;
            const rankClass =
              rank === 1
                ? 'rank-1'
                : rank === 2
                  ? 'rank-2'
                  : rank === 3
                    ? 'rank-3'
                    : '';
            const accuracy = getAccuracyPercent(
              entry.totalCorrect,
              entry.totalWrong,
            );
            const dateLabel = new Date(entry.playedAt).toLocaleDateString(
              undefined,
              { day: 'numeric', month: 'short' },
            );

            return (
              <div key={entry.id} className="leaderboard-row">
                <div className={`rank-badge ${rankClass}`}>#{rank}</div>

                <div className="lb-main">
                  <div className="lb-name">
                    <span>{entry.staffName}</span>
                    {entry.won && (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          fontSize: '0.7rem',
                          padding: '2px 7px',
                          borderRadius: 999,
                          background: 'var(--gold-dim)',
                          color: 'var(--gold-dark)',
                          fontWeight: 800,
                        }}
                      >
                        <Crown size={11} />
                        CLEARED ALL 4
                      </span>
                    )}
                  </div>
                  <div className="lb-sub">
                    {CATEGORY_META[entry.category].shortLabel} • Reached{' '}
                    <strong style={{ color: LEVEL_META[entry.highestLevel].color }}>
                      {LEVEL_META[entry.highestLevel].label}
                    </strong>{' '}
                    ({entry.levelsCleared}/4 passed) • {dateLabel}
                  </div>
                </div>

                <div className="lb-score">
                  <div className="lb-points">{entry.score.toLocaleString()}</div>
                  <div className="lb-acc">
                    {entry.totalCorrect}✓ • {accuracy}%
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';
import {
  Beer,
  Download,
  Heart,
  Layers,
  Lock,
  QrCode,
  Sparkles,
  Trophy,
  Wine,
  Martini,
} from 'lucide-react';
import { ShareQrModal } from './ShareQrModal';
import {
  CATEGORY_META,
  type LeaderboardEntry,
  type Question,
  type QuizCategory,
} from '../types/quiz';

interface HomeScreenProps {
  staffName: string;
  onStaffNameChange: (name: string) => void;
  questions: Question[];
  leaderboard: LeaderboardEntry[];
  onStartQuiz: (category: QuizCategory) => void;
  onOpenLeaderboard: () => void;
  onOpenManager: () => void;
  canInstallPwa: boolean;
  onInstallPwa: () => void;
}

const CATEGORY_ORDER: QuizCategory[] = ['beers', 'spirits', 'wines', 'all'];

function CategoryIcon({ category }: { category: QuizCategory }) {
  switch (category) {
    case 'beers':
      return <Beer size={22} color="#E59A28" />;
    case 'spirits':
      return <Martini size={22} color="#C97B4B" />;
    case 'wines':
      return <Wine size={22} color="#B84A62" />;
    case 'all':
      return <Sparkles size={22} color="#467782" />;
  }
}

function MuteSwanLogo() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 64 64"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M23 13c-3.5 0-6.5 2.4-7.4 5.8-.3 1.1.2 2.2 1.2 2.7l1.8.8c-1.4 3.4-2.1 7.6-1.6 12.1.4 3.6-.5 6.8-2.3 9.7-.7 1.1-.4 2.6.8 3.2 3.1 1.6 8.3 2.7 15.8 2.7 11.4 0 19.6-4.7 22.8-13.2.8-2.2 1.4-4.7 1.7-7.1.2-1.2-1-2-2-1.4-1.8 1.1-3.8 1.9-5.8 2.1.6-2.5.3-5.1-1-7-1.7-2.6-4.8-3.8-8.1-3-3.6.9-6.6 3.5-8.9 7.3-1.2-4.6-.5-9.8 1.4-13.7 1.3-2.6.8-5.2-1.1-7-1.8-1.7-4.5-2.1-7.3-2z" />
    </svg>
  );
}

export function HomeScreen({
  staffName,
  onStaffNameChange,
  questions,
  leaderboard,
  onStartQuiz,
  onOpenLeaderboard,
  onOpenManager,
  canInstallPwa,
  onInstallPwa,
}: HomeScreenProps) {
  const [showShareQr, setShowShareQr] = useState(false);

  const getCountForCategory = (category: QuizCategory) => {
    if (category === 'all') return questions.length;
    return questions.filter((q) => q.category === category).length;
  };

  const getBestScoreForCategory = (category: QuizCategory) => {
    const matching = leaderboard.filter((entry) => entry.category === category);
    if (matching.length === 0) return null;
    return matching[0];
  };

  return (
    <div>
      <header className="top-bar">
        <div className="brand-lockup">
          <div className="brand-crest" aria-hidden="true">
            <MuteSwanLogo />
          </div>
          <div>
            <h1 className="brand-title">The Mute Swan</h1>
            <p className="brand-subtitle">Staff Drinks Knowledge Quiz</p>
          </div>
        </div>

        <div className="icon-actions">
          {canInstallPwa && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={onInstallPwa}
              title="Install App on Device"
            >
              <Download size={16} />
              <span>Install</span>
            </button>
          )}
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setShowShareQr(true)}
            aria-label="Share App QR Code"
            data-testid="open-share-qr-btn"
          >
            <QrCode size={16} color="#467782" />
            <span>Share</span>
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={onOpenLeaderboard}
            aria-label="Open Leaderboard"
          >
            <Trophy size={16} color="#E59A28" />
            <span>Scores</span>
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={onOpenManager}
            aria-label="Open Manager Mode"
          >
            <Lock size={15} />
            <span>Manager</span>
          </button>
        </div>
      </header>

      <section className="card hero-card">
        <h2 className="hero-headline">Master the Bar &amp; Cellar</h2>
        <p className="hero-copy">
          Test your knowledge across ales, beers, spirits, and wines. Pass all 4
          levels—from <strong>Easy</strong> to <strong>Extreme</strong>—with 8
          correct answers per level.
        </p>

        <div className="rules-pills">
          <span className="rule-pill">
            <Layers size={14} color="#467782" />
            <strong>4 Levels</strong> Easy → Extreme
          </span>
          <span className="rule-pill">
            <strong>8 Correct</strong> needed per level
          </span>
          <span className="rule-pill">
            <Heart size={14} color="#FF4B4B" fill="#FF4B4B" />
            <strong>4 Lives</strong> • Miss = +1 Extra Question
          </span>
        </div>

        <div className="staff-input-group">
          <label className="field-label" htmlFor="staff-name-input">
            Your Name (for the Staff Leaderboard)
          </label>
          <input
            id="staff-name-input"
            type="text"
            className="text-input"
            placeholder="e.g. Alex, Priya, Sam..."
            maxLength={32}
            value={staffName}
            onChange={(e) => onStaffNameChange(e.target.value)}
          />
        </div>
      </section>

      <h3 className="section-heading">Choose Your Drinks Quiz</h3>
      <div className="category-grid">
        {CATEGORY_ORDER.map((cat) => {
          const meta = CATEGORY_META[cat];
          const count = getCountForCategory(cat);
          const best = getBestScoreForCategory(cat);
          const isAll = cat === 'all';

          return (
            <button
              key={cat}
              type="button"
              className={`category-card ${isAll ? 'category-card-featured' : ''}`}
              onClick={() => onStartQuiz(cat)}
              data-testid={`category-${cat}`}
            >
              <div className="category-card-top">
                <div className="category-icon">
                  <CategoryIcon category={cat} />
                </div>
                <span
                  className="btn btn-primary btn-sm"
                  style={{ pointerEvents: 'none' }}
                >
                  Play
                </span>
              </div>

              <div>
                <h4 className="category-title">{meta.label}</h4>
                <p className="category-desc">{meta.description}</p>
              </div>

              <div className="category-meta">
                <span>{count} questions</span>
                {best ? (
                  <span className="best-badge">
                    Best: {best.score.toLocaleString()} ({best.staffName})
                  </span>
                ) : (
                  <span>No record yet</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {showShareQr && <ShareQrModal onClose={() => setShowShareQr(false)} />}
    </div>
  );
}

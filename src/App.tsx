import { useCallback, useEffect, useRef, useState } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { LeaderboardScreen } from './components/LeaderboardScreen';
import { LevelUpModal } from './components/LevelUpModal';
import { ManagerScreen } from './components/ManagerScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultsModal } from './components/ResultsModal';
import {
  advanceToNextLevel,
  buildLeaderboardEntry,
  createQuizRun,
  proceedAfterAnswer,
  submitAnswer,
} from './engine/quizEngine';
import {
  addLeaderboardEntry,
  clearLeaderboard,
  loadLastStaffName,
  loadLeaderboard,
  loadQuestions,
  loadSeenQuestionIds,
  markQuestionSeen,
  resetQuestionsToDefault,
  saveLastStaffName,
  saveQuestions,
} from './storage/storage';
import type {
  LeaderboardEntry,
  Question,
  QuizCategory,
  QuizRunState,
  SubmittedAnswer,
} from './types/quiz';

type Screen = 'home' | 'quiz' | 'leaderboard' | 'manager';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [questions, setQuestions] = useState<Question[]>(() => loadQuestions());
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() =>
    loadLeaderboard(),
  );
  const [staffName, setStaffName] = useState<string>(() => loadLastStaffName());
  const [run, setRun] = useState<QuizRunState | null>(null);
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);

  const recordedRunStartedAtRef = useRef<string | null>(null);
  const seenIdsRef = useRef<string[]>(loadSeenQuestionIds());

  useEffect(() => {
    const qId = run?.currentQuestion?.id;
    if (!qId) return;
    seenIdsRef.current = markQuestionSeen(qId);
  }, [run?.currentQuestion?.id]);

  useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () =>
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  // Automatically record leaderboard entry once a run finishes (won or lost)
  useEffect(() => {
    if (!run) return;
    if (run.status !== 'won' && run.status !== 'lost') return;
    if (recordedRunStartedAtRef.current === run.startedAt) return;

    recordedRunStartedAtRef.current = run.startedAt;
    const entry = buildLeaderboardEntry(run);
    const updated = addLeaderboardEntry(entry);
    setLeaderboard(updated);
  }, [run]);

  const handleStaffNameChange = useCallback((name: string) => {
    setStaffName(name);
    saveLastStaffName(name);
  }, []);

  const handleStartQuiz = useCallback(
    (category: QuizCategory) => {
      try {
        const freshRun = createQuizRun(
          questions,
          category,
          staffName,
          Math.random,
          seenIdsRef.current,
        );
        if (freshRun.currentQuestion) {
          seenIdsRef.current = markQuestionSeen(freshRun.currentQuestion.id);
        }
        recordedRunStartedAtRef.current = null;
        setRun(freshRun);
        setScreen('quiz');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err) {
        alert(
          err instanceof Error
            ? err.message
            : 'Could not start quiz—please check Manager Mode questions.',
        );
      }
    },
    [questions, staffName],
  );

  const handleSelectAnswer = useCallback((answer: SubmittedAnswer) => {
    setRun((prev) => (prev ? submitAnswer(prev, answer) : prev));
  }, []);

  const handleContinueAfterAnswer = useCallback(() => {
    setRun((prev) =>
      prev ? proceedAfterAnswer(prev, questions, Math.random, seenIdsRef.current) : prev,
    );
  }, [questions]);

  const handleStartNextLevel = useCallback(() => {
    setRun((prev) =>
      prev ? advanceToNextLevel(prev, questions, Math.random, seenIdsRef.current) : prev,
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [questions]);

  const handleInstallPwa = useCallback(async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  }, [installPrompt]);

  const handleSaveQuestions = useCallback((next: Question[]) => {
    setQuestions(next);
    saveQuestions(next);
  }, []);

  const handleResetQuestions = useCallback(() => {
    const defaults = resetQuestionsToDefault();
    setQuestions(defaults);
  }, []);

  const handleClearLeaderboard = useCallback(() => {
    clearLeaderboard();
    setLeaderboard([]);
  }, []);

  return (
    <main className="app-shell">
      {screen === 'home' && (
        <HomeScreen
          staffName={staffName}
          onStaffNameChange={handleStaffNameChange}
          questions={questions}
          leaderboard={leaderboard}
          onStartQuiz={handleStartQuiz}
          onOpenLeaderboard={() => setScreen('leaderboard')}
          onOpenManager={() => setScreen('manager')}
          canInstallPwa={Boolean(installPrompt)}
          onInstallPwa={handleInstallPwa}
        />
      )}

      {screen === 'quiz' && run && (
        <>
          <QuizScreen
            run={run}
            onSelectAnswer={handleSelectAnswer}
            onContinue={handleContinueAfterAnswer}
            onQuit={() => {
              setRun(null);
              setScreen('home');
            }}
          />

          {run.status === 'level_complete' && (
            <LevelUpModal
              run={run}
              onStartNextLevel={handleStartNextLevel}
            />
          )}

          {(run.status === 'won' || run.status === 'lost') && (
            <ResultsModal
              run={run}
              onPlayAgain={() => handleStartQuiz(run.category)}
              onGoHome={() => {
                setRun(null);
                setScreen('home');
              }}
              onOpenLeaderboard={() => {
                setRun(null);
                setScreen('leaderboard');
              }}
            />
          )}
        </>
      )}

      {screen === 'leaderboard' && (
        <LeaderboardScreen
          entries={leaderboard}
          onBack={() => setScreen('home')}
        />
      )}

      {screen === 'manager' && (
        <ManagerScreen
          questions={questions}
          onSaveQuestions={handleSaveQuestions}
          onResetQuestions={handleResetQuestions}
          onClearLeaderboard={handleClearLeaderboard}
          onBack={() => setScreen('home')}
        />
      )}
    </main>
  );
}
export default App;

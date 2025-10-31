import { useCallback } from 'react';
import useGameProgressStore from '../store/gameProgressStore';

export const useGameProgress = (gameId) => {
  const completeGame = useGameProgressStore(state => state.completeGame);
  const gameCompletion = useGameProgressStore(state => state.gameCompletions[gameId]);
  const totalXP = useGameProgressStore(state => state.totalXP);
  const isCompleted = gameCompletion?.completed || false;

  const reportCompletion = useCallback((completionData) => {
    console.log(`Reporting completion for ${gameId}:`, completionData);
    return completeGame(gameId, completionData);
  }, [gameId, completeGame]);

  const getCompletionStatus = useCallback(() => {
    return {
      isCompleted,
      xpEarned: gameCompletion?.xpEarned || 0,
      completionData: gameCompletion?.completionData,
      completedAt: gameCompletion?.completedAt
    };
  }, [gameCompletion, isCompleted]);

  return {
    reportCompletion,
    getCompletionStatus,
    isCompleted,
    totalXP
  };
};

export default useGameProgress;
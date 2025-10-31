import { useState, useCallback } from 'react';
import { calculateXP, formatXPBreakdown } from '../utils/xpCalculator';

export const useXPRewards = () => {
  const [showXPNotification, setShowXPNotification] = useState(false);
  const [xpNotificationData, setXPNotificationData] = useState(null);
  const [showUnlockNotification, setShowUnlockNotification] = useState(false);
  const [unlockNotificationData, setUnlockNotificationData] = useState(null);

  const triggerXPReward = useCallback((gameId, completionData) => {
    const xpResult = calculateXP(gameId, completionData);
    const formattedResult = formatXPBreakdown(xpResult);

    setXPNotificationData({
      gameId,
      xpEarned: xpResult.totalXP,
      breakdown: formattedResult.details,
      summary: formattedResult.summary,
      isMaxReward: formattedResult.isMaxReward
    });

    setShowXPNotification(true);

    // Auto-hide after 5 seconds
    setTimeout(() => {
      setShowXPNotification(false);
    }, 5000);

    return xpResult;
  }, []);

  const triggerUnlockNotification = useCallback((unlockedItems, totalXP) => {
    if (unlockedItems.length === 0) return;

    setUnlockNotificationData({
      unlockedItems,
      totalXP,
      timestamp: Date.now()
    });

    setShowUnlockNotification(true);

    // Auto-hide after 6 seconds (longer for unlocks)
    setTimeout(() => {
      setShowUnlockNotification(false);
    }, 6000);
  }, []);

  const hideXPNotification = useCallback(() => {
    setShowXPNotification(false);
  }, []);

  const hideUnlockNotification = useCallback(() => {
    setShowUnlockNotification(false);
  }, []);

  const triggerCombinedReward = useCallback((gameId, completionData, gameCompletionResult) => {
    // First show XP notification
    const xpResult = triggerXPReward(gameId, completionData);

    // Then show unlock notification if there are new unlocks
    if (gameCompletionResult?.newUnlocks?.length > 0) {
      setTimeout(() => {
        triggerUnlockNotification(gameCompletionResult.newUnlocks, gameCompletionResult.totalXP);
      }, 2000); // Delay unlock notification by 2 seconds
    }

    return {
      xpResult,
      hasUnlocks: gameCompletionResult?.newUnlocks?.length > 0,
      chapterUnlocked: gameCompletionResult?.chapterUnlocked
    };
  }, [triggerXPReward, triggerUnlockNotification]);

  return {
    // State
    showXPNotification,
    xpNotificationData,
    showUnlockNotification,
    unlockNotificationData,

    // Actions
    triggerXPReward,
    triggerUnlockNotification,
    triggerCombinedReward,
    hideXPNotification,
    hideUnlockNotification
  };
};

export default useXPRewards;
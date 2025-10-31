import React, { useState, useEffect } from 'react';
import ChapterIntro from './ChapterIntro';
import ChapterOutro from './ChapterOutro';
import { useStoryProgress } from '../../hooks/useStoryProgress';
import { useGameProgress } from '../../hooks/useGameProgress';
import { useXPRewards } from '../../hooks/useXPRewards';
import { getChapterByGameId } from './storyData';

const StoryWrapper = ({ 
  gameId, 
  children, 
  onGameComplete 
}) => {
  const [showIntro, setShowIntro] = useState(false);
  const [showOutro, setShowOutro] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [completionData, setCompletionData] = useState(null);

  const { 
    startChapter, 
    completeChapter, 
    isChapterUnlocked,
    getNextChapter 
  } = useStoryProgress();

  const { 
    reportCompletion, 
    isCompleted 
  } = useGameProgress(gameId);

  const {
    triggerCombinedReward,
    showXPNotification,
    xpNotificationData,
    showUnlockNotification,
    unlockNotificationData
  } = useXPRewards();

  // Get chapter data for this game
  const chapterData = getChapterByGameId(gameId);
  const chapterNumber = chapterData?.id;

  // Show intro when component mounts (if not already completed)
  useEffect(() => {
    if (chapterNumber && !isCompleted && !gameStarted) {
      setShowIntro(true);
      startChapter(chapterNumber, gameId);
    }
  }, [chapterNumber, isCompleted, gameStarted, startChapter, gameId]);

  const handleStartGame = () => {
    setShowIntro(false);
    setGameStarted(true);
  };

  const handleGameComplete = (gameCompletionData) => {
    // Report completion to store
    const result = reportCompletion(gameCompletionData);
    
    // Trigger XP and unlock notifications
    const rewardResult = triggerCombinedReward(gameId, gameCompletionData, result);
    
    // Store completion data for outro
    setCompletionData({
      ...gameCompletionData,
      xpEarned: rewardResult.xpResult.totalXP,
      unlockedItems: result?.newUnlocks || []
    });

    // Complete chapter in story system
    completeChapter(chapterNumber, gameId, gameCompletionData);
    
    // Show outro after a brief delay
    setTimeout(() => {
      setShowOutro(true);
    }, 1000);

    // Call parent completion handler if provided
    if (onGameComplete) {
      onGameComplete(gameCompletionData, result);
    }
  };

  const handleNextChapter = () => {
    const nextChapter = getNextChapter();
    if (nextChapter) {
      // Navigate to next chapter/game
      // This will be handled by the routing system
      window.location.href = getGameRouteForChapter(nextChapter);
    }
  };

  const handleCloseOutro = () => {
    setShowOutro(false);
    // Navigate back to home or continue
    window.location.href = '/home';
  };

  // Clone children and pass completion handler
  const enhancedChildren = React.Children.map(children, child => {
    if (React.isValidElement(child)) {
      return React.cloneElement(child, {
        onGameComplete: handleGameComplete,
        isStoryMode: true,
        chapterNumber
      });
    }
    return child;
  });

  return (
    <>
      {/* Chapter Intro */}
      <ChapterIntro
        chapterNumber={chapterNumber}
        isOpen={showIntro}
        onClose={() => setShowIntro(false)}
        onStartGame={handleStartGame}
      />

      {/* Game Content */}
      {gameStarted && enhancedChildren}

      {/* Chapter Outro */}
      <ChapterOutro
        chapterNumber={chapterNumber}
        isOpen={showOutro}
        onClose={handleCloseOutro}
        onNextChapter={handleNextChapter}
        completionData={completionData}
        xpEarned={completionData?.xpEarned || 0}
        unlockedItems={completionData?.unlockedItems || []}
      />

      {/* XP Notification */}
      {showXPNotification && xpNotificationData && (
        <XPNotification data={xpNotificationData} />
      )}

      {/* Unlock Notification */}
      {showUnlockNotification && unlockNotificationData && (
        <UnlockNotification data={unlockNotificationData} />
      )}
    </>
  );
};

// Helper function to get game route for chapter
const getGameRouteForChapter = (chapterNumber) => {
  const chapterRoutes = {
    1: '/barter-system',
    2: '/coin-trading', 
    3: '/indian-notes',
    4: '/upi-payment',
    5: '/rbi-simulation',
    6: '/startup-tycoon-jr'
  };
  return chapterRoutes[chapterNumber] || '/home';
};

// XP Notification Component
const XPNotification = ({ data }) => (
  <div className="fixed top-4 right-4 z-50 bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-xl shadow-lg">
    <div className="text-lg font-bold">+{data.xpEarned} XP Earned!</div>
    <div className="text-sm opacity-90">{data.summary}</div>
  </div>
);

// Unlock Notification Component  
const UnlockNotification = ({ data }) => (
  <div className="fixed top-20 right-4 z-50 bg-gradient-to-r from-purple-500 to-pink-600 text-white p-4 rounded-xl shadow-lg">
    <div className="text-lg font-bold">🎉 New Items Unlocked!</div>
    <div className="text-sm opacity-90">
      {data.unlockedItems.slice(0, 2).join(', ')}
      {data.unlockedItems.length > 2 && ` +${data.unlockedItems.length - 2} more`}
    </div>
  </div>
);

export default StoryWrapper;
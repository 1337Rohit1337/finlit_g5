import React, { useState } from 'react';
import useGameProgressStore from '../../store/gameProgressStore';
import UnlockNotification from '../unlocks/UnlockNotification';

const TestStoryIntegration = () => {
  const totalXP = useGameProgressStore(state => state.totalXP);
  const completedGames = useGameProgressStore(state => state.completedGames);
  const completeGame = useGameProgressStore(state => state.completeGame);
  const resetProgress = useGameProgressStore(state => state.resetProgress);
  
  const [showUnlockNotification, setShowUnlockNotification] = useState(false);
  const [unlockedItems, setUnlockedItems] = useState([]);

  const testBarterCompletion = () => {
    const result = completeGame('barterSystem', {
      tradesUsed: 3,
      minimumTrades: 3,
      timeElapsed: 120000,
      timeLimit: 300000,
      efficiency: 1.0,
      foundOptimalPath: true
    });

    if (result?.newUnlocks?.length > 0) {
      setUnlockedItems(result.newUnlocks);
      setShowUnlockNotification(true);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Story System Test</h1>
      
      <div className="bg-white rounded-lg p-4 mb-4">
        <h2 className="text-lg font-semibold mb-2">Current Progress</h2>
        <p>Total XP: <strong>{totalXP}</strong></p>
        <p>Completed Games: <strong>{completedGames.length}/6</strong></p>
        <p>Games: {completedGames.join(', ') || 'None'}</p>
      </div>

      <div className="space-x-4">
        <button
          onClick={testBarterCompletion}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Test Barter Completion
        </button>
        
        <button
          onClick={resetProgress}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Reset Progress
        </button>
      </div>

      <UnlockNotification
        isOpen={showUnlockNotification}
        unlockedItems={unlockedItems}
        totalXP={totalXP}
        onClose={() => setShowUnlockNotification(false)}
      />
    </div>
  );
};

export default TestStoryIntegration;
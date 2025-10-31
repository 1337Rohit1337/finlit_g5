import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GAME_XP_REWARDS, UNLOCK_THRESHOLDS, CHAPTER_REQUIREMENTS } from '../utils/xpConstants';

const useGameProgressStore = create(
  persist(
    (set, get) => ({
      // Core progress data
      totalXP: 0,
      completedGames: [],
      currentChapter: 1,
      unlockedItems: [],
      
      // Game-specific completion data
      gameCompletions: {
        barterSystem: { completed: false, xpEarned: 0, completionData: null },
        coinTrading: { completed: false, xpEarned: 0, completionData: null },
        indianNotesLab: { completed: false, xpEarned: 0, completionData: null },
        upiPayment: { completed: false, xpEarned: 0, completionData: null },
        rbiSimulation: { completed: false, xpEarned: 0, completionData: null },
        startupTycoon: { completed: false, xpEarned: 0, completionData: null }
      },

      // Story progress
      storyProgress: {
        currentChapter: 1,
        chaptersUnlocked: [1],
        storyComplete: false
      },

      // Actions
    // In your gameProgressStore.js, update the completeGame function:
  completeGame: (gameId, completionData) => {
    const state = get();
    
    let completionKey;
    let xpEarned = 50; // Base XP
    
    // Handle different types of completions
    if (completionData.questId) {
      // Quest-based completion (like barter system)
      completionKey = `${gameId}_quest_${completionData.questId}`;
      
      // Calculate XP for quest completion
      if (completionData?.efficiency >= 1.0) xpEarned += 50;
      if (completionData?.tradesUsed <= (completionData?.minimumTrades || 999)) xpEarned += 30;
      
    } else {
      // Full game completion (like coin trading)
      completionKey = `${gameId}_complete`;
      
      // Use specified XP or calculate based on game
      if (completionData.baseXP) {
        xpEarned = completionData.baseXP;
      } else if (gameId === 'coinTrading') {
        xpEarned = 200; // Fixed XP for coin trading
      } else if (gameId === 'barterSystem') {
        xpEarned = 150; // Fixed XP for barter system if completed as whole game
      }
      
      // Bonus XP for full game completions
      if (completionData?.efficiency >= 1.0) xpEarned += 50;
    }
    
    // Check if this specific completion was already done
    if (state.completedQuests.includes(completionKey)) {
      console.log(`❌ ${completionKey} already completed - no XP awarded`);
      return { xpEarned: 0, newUnlocks: [], totalXP: state.totalXP, alreadyCompleted: true };
    }

    // Update total XP
    const newTotalXP = state.totalXP + xpEarned;
    
    // Check for new unlocks
    const newUnlocks = [];
    if (newTotalXP >= 50 && state.totalXP < 50) newUnlocks.push('🎩 Basic Trading Hat');
    if (newTotalXP >= 100 && state.totalXP < 100) newUnlocks.push('👔 Trader Vest');
    if (newTotalXP >= 200 && state.totalXP < 200) newUnlocks.push('🏅 Merchant Badge');
    if (newTotalXP >= 300 && state.totalXP < 300) newUnlocks.push('💼 Master Trader Briefcase');
    if (newTotalXP >= 500 && state.totalXP < 500) newUnlocks.push('👑 Trading Crown');
    
    set({
      totalXP: newTotalXP,
      completedQuests: [...state.completedQuests, completionKey]
    });

    console.log(`✅ ${completionKey} completed for first time! XP: +${xpEarned}, Total: ${newTotalXP}`);

    return {
      xpEarned,
      newUnlocks,
      totalXP: newTotalXP,
      alreadyCompleted: false
    };
  },

      // Get available chapters based on XP
      getAvailableChapters: () => {
        const state = get();
        const availableChapters = [];
        
        Object.entries(CHAPTER_REQUIREMENTS).forEach(([chapter, requiredXP]) => {
          if (state.totalXP >= requiredXP) {
            availableChapters.push(parseInt(chapter.replace('chapter', '')));
          }
        });
        
        return availableChapters;
      },

      // Check if specific item is unlocked
      isItemUnlocked: (itemId) => {
        const state = get();
        return state.unlockedItems.includes(itemId);
      },

      // Get next unlock info
      getNextUnlock: () => {
        const state = get();
        const currentXP = state.totalXP;
        
        const nextUnlock = Object.entries(UNLOCK_THRESHOLDS)
          .filter(([itemId, threshold]) => 
            threshold > currentXP && !state.unlockedItems.includes(itemId)
          )
          .sort(([, a], [, b]) => a - b)[0];

        if (nextUnlock) {
          return {
            itemId: nextUnlock[0],
            threshold: nextUnlock[1],
            xpNeeded: nextUnlock[1] - currentXP
          };
        }
        
        return null;
      },

      // Reset progress (for testing/debugging)
      resetProgress: () => {
        set({
          totalXP: 0,
          completedGames: [],
          currentChapter: 1,
          unlockedItems: [],
          gameCompletions: {
            barterSystem: { completed: false, xpEarned: 0, completionData: null },
            coinTrading: { completed: false, xpEarned: 0, completionData: null },
            indianNotesLab: { completed: false, xpEarned: 0, completionData: null },
            upiPayment: { completed: false, xpEarned: 0, completionData: null },
            rbiSimulation: { completed: false, xpEarned: 0, completionData: null },
            startupTycoon: { completed: false, xpEarned: 0, completionData: null }
          },
          storyProgress: {
            currentChapter: 1,
            chaptersUnlocked: [1],
            storyComplete: false
          }
        });
      }
    }),
    {
      name: 'game-progress-storage',
      version: 1
    }
  )
);

// Helper function to calculate XP based on game performance
function calculateGameXP(gameId, completionData) {
  const gameRewards = GAME_XP_REWARDS[gameId];
  if (!gameRewards) return 0;

  let totalXP = gameRewards.base;

  // Add performance bonuses based on completion data
  if (completionData) {
    switch (gameId) {
      case 'barterSystem':
        if (completionData.efficiency >= 0.8) totalXP += gameRewards.bonuses.efficiency;
        if (completionData.speed >= 0.8) totalXP += gameRewards.bonuses.speed;
        if (completionData.perfectPath) totalXP += gameRewards.bonuses.perfectPath;
        break;
        
      case 'coinTrading':
        if (completionData.allTasksCompleted) totalXP += gameRewards.bonuses.allTasksCompleted;
        if (completionData.firstTryQuizzes >= 0.8) totalXP += gameRewards.bonuses.firstTryQuizzes;
        if (completionData.efficientSpending) totalXP += gameRewards.bonuses.efficientSpending;
        break;
        
      // Add other games as needed
    }
  }

  return Math.min(totalXP, gameRewards.excellent); // Cap at excellent level
}

// Helper function to check for new unlocks
function checkForNewUnlocks(currentUnlocks, newTotalXP) {
  const newUnlocks = [];
  
  Object.entries(UNLOCK_THRESHOLDS).forEach(([itemId, threshold]) => {
    if (newTotalXP >= threshold && !currentUnlocks.includes(itemId)) {
      newUnlocks.push(itemId);
    }
  });
  
  return newUnlocks;
}

// Helper function to update chapter progress
function updateChapterProgress(totalXP, currentStoryProgress) {
  const availableChapters = [];
  
  Object.entries(CHAPTER_REQUIREMENTS).forEach(([chapter, requiredXP]) => {
    if (totalXP >= requiredXP) {
      availableChapters.push(parseInt(chapter.replace('chapter', '')));
    }
  });

  const maxChapter = Math.max(...availableChapters);
  
  return {
    ...currentStoryProgress,
    currentChapter: Math.max(maxChapter, currentStoryProgress.currentChapter),
    chaptersUnlocked: availableChapters,
    storyComplete: availableChapters.length >= 6
  };
}

export default useGameProgressStore;
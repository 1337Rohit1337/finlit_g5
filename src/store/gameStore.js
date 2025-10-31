import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useGameStore = create(
  persist(
    (set, get) => ({
      // Player stats
      totalPoints: 0,
      level: 1,
      experience: 0,
      experienceToNext: 100,
      
      // Quest progress
      currentQuestIndex: 0,
      questsCompleted: 0,
      totalTrades: 0,
      perfectQuests: 0,
      
      // Achievements
      achievements: [],
      unlockedAchievements: [],
      
      // Game statistics
      stats: {
        fastestQuestTime: null,
        mostEfficientTrades: null,
        streakRecord: 0,
        currentStreak: 0
      },

      // Available achievements
      availableAchievements: [
        { id: 'first_trade', name: 'First Trade', description: 'Complete your first trade', points: 50, icon: '🤝' },
        { id: 'quest_master', name: 'Quest Master', description: 'Complete your first quest', points: 100, icon: '🎯' },
        { id: 'efficient_trader', name: 'Efficient Trader', description: 'Complete a quest with minimum trades', points: 200, icon: '⚡' },
        { id: 'speed_demon', name: 'Speed Demon', description: 'Complete a quest in under 2 minutes', points: 150, icon: '🏃' },
        { id: 'perfectionist', name: 'Perfectionist', description: 'Complete 3 quests perfectly', points: 300, icon: '💎' },
        { id: 'trading_legend', name: 'Trading Legend', description: 'Complete all quests', points: 500, icon: '👑' },
        { id: 'streak_master', name: 'Streak Master', description: 'Complete 5 quests in a row perfectly', points: 400, icon: '🔥' }
      ],

      // Actions
      addPoints: (points, reason = '') => set((state) => {
        const newTotal = state.totalPoints + points
        const newExp = state.experience + points
        let newLevel = state.level
        let newExpToNext = state.experienceToNext
        
        // Level up calculation
        if (newExp >= state.experienceToNext) {
          newLevel += 1
          newExpToNext = newLevel * 100 // Each level requires more XP
        }
        
        return {
          totalPoints: newTotal,
          experience: newExp >= state.experienceToNext ? newExp - state.experienceToNext : newExp,
          level: newLevel,
          experienceToNext: newExpToNext
        }
      }),

      completeQuest: (questData) => set((state) => {
        const { questIndex, tradesUsed, timeElapsed, isPerfect } = questData
        
        // Calculate points based on performance
        let points = 100 // Base points
        if (isPerfect) points += 100
        if (tradesUsed <= 3) points += 50 // Efficiency bonus
        if (timeElapsed < 120) points += 75 // Speed bonus
        
        // Update streak
        const newStreak = isPerfect ? state.stats.currentStreak + 1 : 0
        const newStreakRecord = Math.max(state.stats.streakRecord, newStreak)
        
        return {
          currentQuestIndex: questIndex + 1,
          questsCompleted: state.questsCompleted + 1,
          perfectQuests: isPerfect ? state.perfectQuests + 1 : state.perfectQuests,
          totalPoints: state.totalPoints + points,
          stats: {
            ...state.stats,
            currentStreak: newStreak,
            streakRecord: newStreakRecord,
            fastestQuestTime: state.stats.fastestQuestTime 
              ? Math.min(state.stats.fastestQuestTime, timeElapsed)
              : timeElapsed,
            mostEfficientTrades: state.stats.mostEfficientTrades
              ? Math.min(state.stats.mostEfficientTrades, tradesUsed)
              : tradesUsed
          }
        }
      }),

      completeTrade: () => set((state) => ({
        totalTrades: state.totalTrades + 1
      })),

      unlockAchievement: (achievementId) => set((state) => {
        if (state.unlockedAchievements.includes(achievementId)) return state
        
        const achievement = state.availableAchievements.find(a => a.id === achievementId)
        if (!achievement) return state
        
        return {
          unlockedAchievements: [...state.unlockedAchievements, achievementId],
          achievements: [...state.achievements, achievement],
          totalPoints: state.totalPoints + achievement.points
        }
      }),

      checkAchievements: () => {
        const state = get()
        const newAchievements = []
        
        // Check each achievement condition
        if (state.totalTrades >= 1 && !state.unlockedAchievements.includes('first_trade')) {
          newAchievements.push('first_trade')
        }
        
        if (state.questsCompleted >= 1 && !state.unlockedAchievements.includes('quest_master')) {
          newAchievements.push('quest_master')
        }
        
        if (state.perfectQuests >= 1 && !state.unlockedAchievements.includes('efficient_trader')) {
          newAchievements.push('efficient_trader')
        }
        
        if (state.perfectQuests >= 3 && !state.unlockedAchievements.includes('perfectionist')) {
          newAchievements.push('perfectionist')
        }
        
        if (state.questsCompleted >= 4 && !state.unlockedAchievements.includes('trading_legend')) {
          newAchievements.push('trading_legend')
        }
        
        if (state.stats.currentStreak >= 5 && !state.unlockedAchievements.includes('streak_master')) {
          newAchievements.push('streak_master')
        }
        
        // Unlock new achievements
        newAchievements.forEach(achievementId => {
          get().unlockAchievement(achievementId)
        })
        
        return newAchievements
      },

      resetGame: () => set({
        totalPoints: 0,
        level: 1,
        experience: 0,
        experienceToNext: 100,
        currentQuestIndex: 0,
        questsCompleted: 0,
        totalTrades: 0,
        perfectQuests: 0,
        achievements: [],
        unlockedAchievements: [],
        stats: {
          fastestQuestTime: null,
          mostEfficientTrades: null,
          streakRecord: 0,
          currentStreak: 0
        }
      }),

      // Getters
      getPointsForQuest: (tradesUsed, timeElapsed, isPerfect) => {
        let points = 100
        if (isPerfect) points += 100
        if (tradesUsed <= 3) points += 50
        if (timeElapsed < 120) points += 75
        return points
      },

      getCurrentLevelProgress: () => {
        const state = get()
        return (state.experience / state.experienceToNext) * 100
      }
    }),
    {
      name: 'game-storage'
    }
  )
)

export default useGameStore
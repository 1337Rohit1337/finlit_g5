import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useTradingStore = create(
  persist(
    (set, get) => ({
      // Current trading session state
      currentSession: {
        questId: null,
        startTime: null,
        tradeHistory: [],
        selectedNPC: null,
        isThinking: false,
        lastTradeResult: null
      },

      // Character trading reputation
      tradingReputation: {
        level: 1,
        experience: 0,
        confidence: 'neutral',
        successStreak: 0,
        totalTrades: 0,
        excellentTrades: 0,
        perfectQuests: 0
      },

      // Character mood and animation state
      characterState: {
        currentMood: 'neutral',
        currentAnimation: 'idle',
        shouldShowHints: true,
        hintCooldown: 0,
        lastReactionTime: 0
      },

      // Actions
      startTradingSession: (questId) => set((state) => ({
        currentSession: {
          questId,
          startTime: Date.now(),
          tradeHistory: [],
          selectedNPC: null,
          isThinking: false,
          lastTradeResult: null
        }
      })),

      selectNPC: (npc) => set((state) => ({
        currentSession: {
          ...state.currentSession,
          selectedNPC: npc,
          isThinking: false
        }
      })),

      setThinking: (isThinking) => set((state) => ({
        currentSession: {
          ...state.currentSession,
          isThinking
        }
      })),

      recordTrade: (tradeData) => set((state) => {
        const newTradeHistory = [...state.currentSession.tradeHistory, {
          ...tradeData,
          timestamp: Date.now(),
          tradeNumber: state.currentSession.tradeHistory.length + 1
        }]

        return {
          currentSession: {
            ...state.currentSession,
            tradeHistory: newTradeHistory,
            lastTradeResult: tradeData
          },
          tradingReputation: {
            ...state.tradingReputation,
            totalTrades: state.tradingReputation.totalTrades + 1,
            excellentTrades: tradeData.quality === 'excellent' 
              ? state.tradingReputation.excellentTrades + 1 
              : state.tradingReputation.excellentTrades
          }
        }
      }),

      updateCharacterMood: (mood, animation) => set((state) => ({
        characterState: {
          ...state.characterState,
          currentMood: mood,
          currentAnimation: animation,
          lastReactionTime: Date.now()
        }
      })),

      updateTradingReputation: (questResult) => set((state) => {
        const { isPerfect, efficiency, totalScore } = questResult
        const newExperience = state.tradingReputation.experience + totalScore
        const newLevel = Math.floor(newExperience / 1000) + 1

        let newConfidence = state.tradingReputation.confidence
        if (efficiency >= 1.0) newConfidence = 'excellent'
        else if (efficiency >= 0.8) newConfidence = 'confident'
        else if (efficiency >= 0.6) newConfidence = 'good'
        else if (efficiency >= 0.4) newConfidence = 'neutral'
        else newConfidence = 'worried'

        return {
          tradingReputation: {
            ...state.tradingReputation,
            level: newLevel,
            experience: newExperience,
            confidence: newConfidence,
            successStreak: isPerfect 
              ? state.tradingReputation.successStreak + 1 
              : 0,
            perfectQuests: isPerfect 
              ? state.tradingReputation.perfectQuests + 1 
              : state.tradingReputation.perfectQuests
          }
        }
      }),

      enableHints: () => set((state) => ({
        characterState: {
          ...state.characterState,
          shouldShowHints: true
        }
      })),

      disableHints: () => set((state) => ({
        characterState: {
          ...state.characterState,
          shouldShowHints: false
        }
      })),

      setHintCooldown: (seconds) => set((state) => ({
        characterState: {
          ...state.characterState,
          hintCooldown: Date.now() + (seconds * 1000)
        }
      })),

      // Getters
      getSessionDuration: () => {
        const session = get().currentSession
        return session.startTime ? Date.now() - session.startTime : 0
      },

      getTradeEfficiency: () => {
        const session = get().currentSession
        const tradeCount = session.tradeHistory.length
        // This would need the quest's minimum trades to calculate properly
        return tradeCount > 0 ? 1 / tradeCount : 0
      },

      getRecentTradeQuality: () => {
        const session = get().currentSession
        const recentTrades = session.tradeHistory.slice(-3)
        if (recentTrades.length === 0) return 'neutral'
        
        const qualities = recentTrades.map(trade => trade.quality)
        const excellentCount = qualities.filter(q => q === 'excellent').length
        const goodCount = qualities.filter(q => q === 'good').length
        
        if (excellentCount >= 2) return 'excellent'
        if (excellentCount >= 1 || goodCount >= 2) return 'good'
        return 'neutral'
      },

      shouldShowHint: () => {
        const state = get()
        const now = Date.now()
        return state.characterState.shouldShowHints && 
               now > state.characterState.hintCooldown &&
               state.currentSession.isThinking
      },

      resetSession: () => set((state) => ({
        currentSession: {
          questId: null,
          startTime: null,
          tradeHistory: [],
          selectedNPC: null,
          isThinking: false,
          lastTradeResult: null
        },
        characterState: {
          ...state.characterState,
          currentMood: 'neutral',
          currentAnimation: 'idle'
        }
      }))
    }),
    {
      name: 'trading-storage',
      partialize: (state) => ({
        tradingReputation: state.tradingReputation,
        characterState: {
          shouldShowHints: state.characterState.shouldShowHints
        }
      })
    }
  )
)

export default useTradingStore
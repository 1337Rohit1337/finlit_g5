import { useCallback, useRef } from 'react'
import { globalCelebrationQueue, calculatePoints, assessPerformance } from '../utils/celebrationUtils'
import { useSound } from '../components/celebrations/SoundManager'
import useGameStore from '../store/gameStore'

export const useCelebration = () => {
  const { playCelebrationSounds, playPointsSound } = useSound()
  const { addPoints, completeQuest, completeTrade, checkAchievements } = useGameStore()
  const celebrationTimeouts = useRef([])
  
  // Clear all pending celebrations
  const clearCelebrations = useCallback(() => {
    celebrationTimeouts.current.forEach(timeout => clearTimeout(timeout))
    celebrationTimeouts.current = []
    globalCelebrationQueue.clear()
  }, [])
  
  // Trigger trade success celebration
  const celebrateTrade = useCallback((tradeData = {}) => {
    const points = 25 // Base points for trade
    
    // Add points to store
    addPoints(points, 'trade')
    completeTrade()
    
    // Play sound
    playCelebrationSounds('TRADE_SUCCESS')
    
    // Show points display
    if (window.showPointsDisplay) {
      window.showPointsDisplay(
        points,
        window.innerWidth / 2,
        window.innerHeight / 2,
        'points'
      )
    }
    
    // Queue celebration effect
    globalCelebrationQueue.add({
      type: 'TRADE_SUCCESS',
      data: tradeData,
      onStart: () => {
        // Trigger visual effects
        if (window.triggerCelebration) {
          window.triggerCelebration('TRADE_SUCCESS')
        }
      }
    })
    
    // Check for new achievements
    setTimeout(() => {
      const newAchievements = checkAchievements()
      newAchievements.forEach(achievementId => {
        celebrateAchievement(achievementId)
      })
    }, 500)
    
  }, [addPoints, completeTrade, playCelebrationSounds, checkAchievements])
  
  // Trigger quest completion celebration
  const celebrateQuestComplete = useCallback((questData) => {
    const performance = assessPerformance(questData)
    const pointsData = calculatePoints({
      ...questData,
      isPerfect: performance.isPerfect
    })
    
    // Add points to store
    addPoints(pointsData.totalPoints, 'quest_complete')
    completeQuest({
      ...questData,
      isPerfect: performance.isPerfect
    })
    
    // Determine celebration type
    const celebrationType = performance.isPerfect ? 'PERFECT_QUEST' : 'QUEST_COMPLETE'
    
    // Play sounds
    playCelebrationSounds(celebrationType, 300)
    
    // Show points display
    if (window.showPointsDisplay) {
      window.showPointsDisplay(
        pointsData.totalPoints,
        window.innerWidth / 2,
        window.innerHeight / 3,
        'points'
      )
    }
    
    // Queue celebration effect
    globalCelebrationQueue.add({
      type: celebrationType,
      data: { ...questData, performance, pointsData },
      onStart: () => {
        if (window.triggerCelebration) {
          window.triggerCelebration(celebrationType)
        }
      }
    })
    
    // Check for level up
    setTimeout(() => {
      const gameState = useGameStore.getState()
      if (gameState.level > questData.previousLevel) {
        celebrateLevelUp(gameState.level)
      }
    }, 1000)
    
    // Check for new achievements
    setTimeout(() => {
      const newAchievements = checkAchievements()
      newAchievements.forEach(achievementId => {
        celebrateAchievement(achievementId)
      })
    }, 1500)
    
    return {
      performance,
      pointsData,
      celebrationType
    }
  }, [addPoints, completeQuest, playCelebrationSounds, checkAchievements])
  
  // Trigger level up celebration
  const celebrateLevelUp = useCallback((newLevel) => {
    // Play sounds
    playCelebrationSounds('LEVEL_UP', 200)
    
    // Show level up notification
    if (window.showLevelUp) {
      window.showLevelUp(newLevel)
    }
    // Queue celebration effect
    globalCelebrationQueue.add({
      type: 'LEVEL_UP',
      data: { level: newLevel },
      onStart: () => {
        if (window.triggerCelebration) {
          window.triggerCelebration('LEVEL_UP')
        }
      }
    })
    
    // Show XP points display
    if (window.showPointsDisplay) {
      window.showPointsDisplay(
        0, // No points for level up, just notification
        window.innerWidth / 2,
        window.innerHeight / 4,
        'level'
      )
    }
  }, [playCelebrationSounds])
  
  // Trigger achievement unlock celebration
  const celebrateAchievement = useCallback((achievementId) => {
    const gameState = useGameStore.getState()
    const achievement = gameState.availableAchievements.find(a => a.id === achievementId)
    
    if (!achievement) return
    
    // Play sounds
    playCelebrationSounds('ACHIEVEMENT_UNLOCK', 100)
    
    // Show achievement notification
    if (window.showAchievement) {
      window.showAchievement(achievement)
    }
    
    // Show points display for achievement
    if (window.showPointsDisplay) {
      window.showPointsDisplay(
        achievement.points,
        window.innerWidth - 200,
        100,
        'achievement'
      )
    }
    
    // Queue celebration effect
    globalCelebrationQueue.add({
      type: 'ACHIEVEMENT_UNLOCK',
      data: { achievement },
      onStart: () => {
        if (window.triggerCelebration) {
          window.triggerCelebration('ACHIEVEMENT_UNLOCK')
        }
      }
    })
  }, [playCelebrationSounds])
  
  // Trigger game completion celebration
  const celebrateGameComplete = useCallback((gameData = {}) => {
    // Play sounds
    playCelebrationSounds('GAME_COMPLETE', 500)
    
    // Show completion notification
    if (window.showGameComplete) {
      window.showGameComplete(gameData)
    }
    
    // Queue epic celebration effect
    globalCelebrationQueue.add({
      type: 'GAME_COMPLETE',
      data: gameData,
      onStart: () => {
        if (window.triggerCelebration) {
          window.triggerCelebration('GAME_COMPLETE')
        }
      }
    })
    
    // Final achievement check
    setTimeout(() => {
      const newAchievements = checkAchievements()
      newAchievements.forEach(achievementId => {
        setTimeout(() => celebrateAchievement(achievementId), 2000)
      })
    }, 1000)
  }, [playCelebrationSounds, checkAchievements, celebrateAchievement])
  
  // Trigger purchase celebration
  const celebratePurchase = useCallback((item, cost) => {
    // Play sound
    playPointsSound(cost)
    
    // Show points deduction
    if (window.showPointsDisplay) {
      window.showPointsDisplay(
        -cost,
        window.innerWidth / 2,
        window.innerHeight / 2,
        'points'
      )
    }
    
    // Small celebration effect
    globalCelebrationQueue.add({
      type: 'TRADE_SUCCESS', // Reuse trade success for purchases
      data: { item, cost },
      onStart: () => {
        if (window.triggerCelebration) {
          window.triggerCelebration('TRADE_SUCCESS')
        }
      }
    })
  }, [playPointsSound])
  
  // Trigger streak celebration
  const celebrateStreak = useCallback((streakCount) => {
    if (streakCount < 3) return // Only celebrate significant streaks
    
    const points = streakCount * 10 // Bonus points for streak
    addPoints(points, 'streak_bonus')
    
    // Play sound
    playCelebrationSounds('QUEST_COMPLETE')
    
    // Show streak notification
    if (window.showPointsDisplay) {
      window.showPointsDisplay(
        points,
        window.innerWidth / 2,
        window.innerHeight / 2,
        'points'
      )
    }
    
    // Celebration effect based on streak length
    const celebrationType = streakCount >= 5 ? 'PERFECT_QUEST' : 'QUEST_COMPLETE'
    
    globalCelebrationQueue.add({
      type: celebrationType,
      data: { streakCount, bonusPoints: points },
      onStart: () => {
        if (window.triggerCelebration) {
          window.triggerCelebration(celebrationType)
        }
      }
    })
  }, [addPoints, playCelebrationSounds])
  
  // Trigger character animation celebration
  const celebrateCharacter = useCallback((animationType = 'celebrate') => {
    if (window.triggerCharacterAnimation) {
      window.triggerCharacterAnimation(animationType)
    }
  }, [])
  
  // Quick celebration for UI interactions
  const celebrateUIAction = useCallback((action, element) => {
    switch (action) {
      case 'hover':
        if (window.playUISound) {
          window.playUISound('hover')
        }
        break
        
      case 'click':
        if (window.playUISound) {
          window.playUISound('click')
        }
        // Small scale animation
        if (element && element.current) {
          element.current.style.transform = 'scale(0.95)'
          setTimeout(() => {
            element.current.style.transform = 'scale(1)'
          }, 100)
        }
        break
        
      case 'success':
        if (window.playUISound) {
          window.playUISound('success')
        }
        break
        
      case 'error':
        if (window.playUISound) {
          window.playUISound('error')
        }
        break
    }
  }, [])
  
  // Batch celebration for multiple events
  const celebrateMultiple = useCallback((celebrations) => {
    celebrations.forEach((celebration, index) => {
      const timeout = setTimeout(() => {
        switch (celebration.type) {
          case 'trade':
            celebrateTrade(celebration.data)
            break
          case 'quest':
            celebrateQuestComplete(celebration.data)
            break
          case 'level':
            celebrateLevelUp(celebration.data)
            break
          case 'achievement':
            celebrateAchievement(celebration.data)
            break
          case 'purchase':
            celebratePurchase(celebration.data.item, celebration.data.cost)
            break
          case 'streak':
            celebrateStreak(celebration.data)
            break
        }
      }, index * 800) // Stagger celebrations
      
      celebrationTimeouts.current.push(timeout)
    })
  }, [
    celebrateTrade,
    celebrateQuestComplete,
    celebrateLevelUp,
    celebrateAchievement,
    celebratePurchase,
    celebrateStreak
  ])
  
  // Get celebration history
  const getCelebrationHistory = useCallback(() => {
    return globalCelebrationQueue.queue
  }, [])
  
  // Check if celebrations are active
  const isCelebrating = useCallback(() => {
    return globalCelebrationQueue.isProcessing || celebrationTimeouts.current.length > 0
  }, [])
  
  return {
    // Main celebration functions
    celebrateTrade,
    celebrateQuestComplete,
    celebrateLevelUp,
    celebrateAchievement,
    celebrateGameComplete,
    celebratePurchase,
    celebrateStreak,
    celebrateCharacter,
    celebrateUIAction,
    celebrateMultiple,
    
    // Utility functions
    clearCelebrations,
    getCelebrationHistory,
    isCelebrating,
    
    // Direct access to celebration queue
    celebrationQueue: globalCelebrationQueue
  }
}

// Hook for celebration effects integration
export const useCelebrationEffects = () => {
  const [activeCelebrations, setActiveCelebrations] = useState([])
  
  useEffect(() => {
    // Global function to trigger celebrations
    window.triggerCelebration = (type, config = {}) => {
      const celebration = {
        id: Date.now() + Math.random(),
        type,
        config,
        isActive: true
      }
      
      setActiveCelebrations(prev => [...prev, celebration])
      
      // Auto-remove after duration
      const duration = CELEBRATION_TYPES[type]?.duration || 2000
      setTimeout(() => {
        setActiveCelebrations(prev => 
          prev.filter(c => c.id !== celebration.id)
        )
      }, duration)
    }
    
    return () => {
      delete window.triggerCelebration
    }
  }, [])
  
  return {
    activeCelebrations,
    setActiveCelebrations
  }
}

export default useCelebration
    
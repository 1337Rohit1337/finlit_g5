import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { celebrationUtils } from '../../utils/celebrationUtils'

// Floating points animation
const FloatingPoints = ({ 
  points, 
  x, 
  y, 
  isVisible, 
  onComplete,
  type = 'points' 
}) => {
  const formatText = () => {
    switch (type) {
      case 'points':
        return `+${celebrationUtils.formatPoints(points)} Points!`
      case 'xp':
        return `+${points} XP!`
      case 'level':
        return `Level Up! 🎉`
      case 'achievement':
        return `Achievement Unlocked! 🏆`
      default:
        return `+${points}`
    }
  }
  
  const getColor = () => {
    switch (type) {
      case 'points':
        return points > 200 ? 'text-yellow-500' : 'text-green-500'
      case 'xp':
        return 'text-purple-500'
      case 'level':
        return 'text-blue-500'
      case 'achievement':
        return 'text-red-500'
      default:
        return 'text-green-500'
    }
  }
  
  const getSize = () => {
    if (type === 'level' || type === 'achievement') return 'text-2xl'
    return points > 200 ? 'text-xl' : 'text-lg'
  }
  
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className={`
            fixed pointer-events-none z-50 font-bold
            ${getColor()} ${getSize()}
            drop-shadow-lg
          `}
          style={{ left: x, top: y }}
          initial={{ 
            opacity: 0, 
            scale: 0.5, 
            y: 0 
          }}
          animate={{ 
            opacity: [0, 1, 1, 0], 
            scale: [0.5, 1.2, 1, 0.8], 
            y: -100 
          }}
          transition={{ 
            duration: 2, 
            ease: "easeOut" 
          }}
          onAnimationComplete={onComplete}
        >
          {formatText()}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Points display manager
export const PointsDisplayManager = () => {
  const [activeDisplays, setActiveDisplays] = useState([])
  
  const addPointsDisplay = (points, x, y, type = 'points') => {
    const id = Date.now() + Math.random()
    const newDisplay = {
      id,
      points,
      x,
      y,
      type,
      isVisible: true
    }
    
    setActiveDisplays(prev => [...prev, newDisplay])
    
    // Auto-remove after animation
    setTimeout(() => {
      setActiveDisplays(prev => prev.filter(display => display.id !== id))
    }, 2500)
  }
  
  const handleComplete = (id) => {
    setActiveDisplays(prev => 
      prev.map(display => 
        display.id === id 
          ? { ...display, isVisible: false }
          : display
      )
    )
  }
  
  // Expose function globally for easy access
  useEffect(() => {
    window.showPointsDisplay = addPointsDisplay
    return () => {
      delete window.showPointsDisplay
    }
  }, [])
  
  return (
    <>
      {activeDisplays.map(display => (
        <FloatingPoints
          key={display.id}
          points={display.points}
          x={display.x}
          y={display.y}
          type={display.type}
          isVisible={display.isVisible}
          onComplete={() => handleComplete(display.id)}
        />
      ))}
    </>
  )
}

// Achievement notification
export const AchievementNotification = ({ 
  achievement, 
  isVisible, 
  onClose 
}) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 4000)
      return () => clearTimeout(timer)
    }
  }, [isVisible, onClose])
  
  return (
    <AnimatePresence>
      {isVisible && achievement && (
        <motion.div
          className="fixed top-4 right-4 z-50 max-w-sm"
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
        >
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg shadow-lg p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="text-3xl">{achievement.icon}</div>
              <div className="flex-1">
                <div className="font-bold text-lg">Achievement Unlocked!</div>
                <div className="font-semibold">{achievement.name}</div>
                <div className="text-sm opacity-90">{achievement.description}</div>
                <div className="text-sm font-bold mt-1">
                  +{achievement.points} Points!
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-white/80 hover:text-white text-xl"
              >
                ×
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Points counter with animation
export const AnimatedPointsCounter = ({ 
  points, 
  previousPoints = 0, 
  className = '' 
}) => {
  const [displayPoints, setDisplayPoints] = useState(previousPoints)
  
  useEffect(() => {
    if (points !== previousPoints) {
      const difference = points - previousPoints
      const duration = Math.min(Math.abs(difference) * 10, 1000)
      const steps = Math.min(Math.abs(difference), 50)
      const stepValue = difference / steps
      const stepDuration = duration / steps
      
      let currentStep = 0
      const timer = setInterval(() => {
        currentStep++
        setDisplayPoints(prev => {
          const newValue = previousPoints + (stepValue * currentStep)
          return currentStep >= steps ? points : Math.round(newValue)
        })
        
        if (currentStep >= steps) {
          clearInterval(timer)
        }
      }, stepDuration)
      
      return () => clearInterval(timer)
    }
  }, [points, previousPoints])
  
  return (
    <motion.div
      className={`font-bold ${className}`}
      animate={{ 
        scale: points !== previousPoints ? [1, 1.1, 1] : 1 
      }}
      transition={{ duration: 0.3 }}
    >
      💰 {celebrationUtils.formatPoints(displayPoints)}
    </motion.div>
  )
}

// Level up notification
export const LevelUpNotification = ({ 
  newLevel, 
  isVisible, 
  onClose 
}) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl p-8 text-white text-center shadow-2xl"
            initial={{ scale: 0.5, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.5, y: 50 }}
            transition={{ type: "spring", damping: 20, stiffness: 200 }}
          >
            <motion.div
              className="text-6xl mb-4"
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 0.6,
                repeat: 2
              }}
            >
              ⭐
            </motion.div>
            
            <h2 className="text-3xl font-bold mb-2">Level Up!</h2>
            <p className="text-xl mb-4">You reached Level {newLevel}!</p>
            <p className="text-purple-200 mb-6">
              Keep trading to unlock more rewards!
            </p>
            
            <button
              onClick={onClose}
              className="bg-white text-purple-600 px-6 py-2 rounded-lg font-bold hover:bg-purple-50 transition-colors"
            >
              Awesome! 🎉
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Streak counter
export const StreakCounter = ({ 
  streak, 
  maxStreak = 10, 
  className = '' 
}) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="text-sm font-medium text-gray-600">Streak:</span>
      <div className="flex items-center gap-1">
        {Array.from({ length: maxStreak }, (_, i) => (
          <motion.div
            key={i}
            className={`w-2 h-2 rounded-full ${
              i < streak ? 'bg-orange-500' : 'bg-gray-300'
            }`}
            animate={{ 
              scale: i < streak ? [1, 1.2, 1] : 1 
            }}
            transition={{ 
              delay: i * 0.1,
              duration: 0.3
            }}
          />
        ))}
      </div>
      <span className="text-sm font-bold text-orange-600">
        {streak > 0 && `🔥 ${streak}`}
      </span>
    </div>
  )
}

export default PointsDisplayManager
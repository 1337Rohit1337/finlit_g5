import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const ProgressBar = ({ 
  progress = 0, 
  max = 100, 
  label = '', 
  showPercentage = true,
  color = 'emerald',
  size = 'medium',
  animated = true,
  striped = false,
  glowing = false,
  className = ''
}) => {
  const [displayProgress, setDisplayProgress] = useState(0)
  
  useEffect(() => {
    if (animated) {
      const timer = setTimeout(() => {
        setDisplayProgress(progress)
      }, 100)
      return () => clearTimeout(timer)
    } else {
      setDisplayProgress(progress)
    }
  }, [progress, animated])
  
  const percentage = Math.min((displayProgress / max) * 100, 100)
  
  const sizeClasses = {
    small: 'h-2',
    medium: 'h-4',
    large: 'h-6',
    xl: 'h-8'
  }
  
  const colorClasses = {
    emerald: 'bg-emerald-500',
    blue: 'bg-blue-500',
    purple: 'bg-purple-500',
    yellow: 'bg-yellow-500',
    red: 'bg-red-500',
    pink: 'bg-pink-500',
    indigo: 'bg-indigo-500'
  }
  
  const glowClasses = {
    emerald: 'shadow-emerald-500/50',
    blue: 'shadow-blue-500/50',
    purple: 'shadow-purple-500/50',
    yellow: 'shadow-yellow-500/50',
    red: 'shadow-red-500/50',
    pink: 'shadow-pink-500/50',
    indigo: 'shadow-indigo-500/50'
  }
  
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">{label}</span>
          {showPercentage && (
            <span className="text-sm font-bold text-gray-600">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      
      <div className={`
        w-full bg-gray-200 rounded-full overflow-hidden
        ${sizeClasses[size]}
        ${glowing ? 'shadow-lg' : ''}
      `}>
        <motion.div
          className={`
            h-full rounded-full relative overflow-hidden
            ${colorClasses[color]}
            ${glowing ? `shadow-lg ${glowClasses[color]}` : ''}
            ${striped ? 'bg-stripes' : ''}
          `}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ 
            duration: animated ? 0.8 : 0, 
            ease: "easeOut" 
          }}
        >
          {striped && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
          )}
          
          {glowing && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          )}
        </motion.div>
      </div>
      
      {/* Progress indicator dot */}
      {percentage > 0 && (
        <motion.div
          className={`
            absolute w-3 h-3 rounded-full border-2 border-white
            ${colorClasses[color]}
            ${glowing ? `shadow-md ${glowClasses[color]}` : ''}
          `}
          style={{ 
            left: `calc(${percentage}% - 6px)`,
            top: '50%',
            transform: 'translateY(-50%)'
          }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
        />
      )}
    </div>
  )
}

// XP Progress Bar with level display
export const XPProgressBar = ({ 
  currentXP, 
  maxXP, 
  level, 
  className = '' 
}) => {
  return (
    <div className={`bg-white rounded-lg p-4 border border-gray-200 ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl">⭐</span>
          <span className="font-bold text-gray-700">Level {level}</span>
        </div>
        <span className="text-sm text-gray-600">
          {currentXP} / {maxXP} XP
        </span>
      </div>
      
      <ProgressBar
        progress={currentXP}
        max={maxXP}
        color="purple"
        size="medium"
        animated={true}
        glowing={true}
        striped={true}
      />
    </div>
  )
}

// Quest Progress Bar
export const QuestProgressBar = ({ 
  completedQuests, 
  totalQuests, 
  currentQuestProgress = 0,
  className = '' 
}) => {
  const overallProgress = (completedQuests / totalQuests) * 100
  
  return (
    <div className={`bg-white rounded-lg p-4 border border-gray-200 ${className}`}>
      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold text-gray-700">Overall Progress</span>
            <span className="text-sm text-gray-600">
              {completedQuests} / {totalQuests} Quests
            </span>
          </div>
          <ProgressBar
            progress={overallProgress}
            max={100}
            color="emerald"
            size="medium"
            animated={true}
          />
        </div>
        
        {currentQuestProgress > 0 && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-gray-700">Current Quest</span>
              <span className="text-sm text-gray-600">
                {Math.round(currentQuestProgress)}%
              </span>
            </div>
            <ProgressBar
              progress={currentQuestProgress}
              max={100}
              color="blue"
              size="small"
              animated={true}
              striped={true}
            />
          </div>
        )}
      </div>
    </div>
  )
}

// Animated progress ring
export const ProgressRing = ({ 
  progress, 
  max = 100, 
  size = 120, 
  strokeWidth = 8,
  color = '#10B981',
  backgroundColor = '#E5E7EB',
  children 
}) => {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const percentage = Math.min((progress / max) * 100, 100)
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (percentage / 100) * circumference
  
  return (
    <div className="relative inline-flex items-center justify-center">
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        
        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
                    r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={strokeDasharray}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: strokeDashoffset }}
          transition={{ duration: 1, ease: "easeOut" }}
          strokeLinecap="round"
        />
      </svg>
      
      {/* Center content */}
      <div className="absolute inset-0 flex items-center justify-center">
        {children || (
          <span className="text-lg font-bold text-gray-700">
            {Math.round(percentage)}%
          </span>
        )}
      </div>
    </div>
  )
}

export default ProgressBar
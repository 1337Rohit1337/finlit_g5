// Celebration types and their configurations
export const CELEBRATION_TYPES = {
  TRADE_SUCCESS: {
    duration: 800,
    intensity: 'low',
    particles: 15,
    colors: ['#10B981', '#34D399', '#6EE7B7'],
    sounds: ['trade_success'],
    screenEffects: ['pulse']
  },
  QUEST_COMPLETE: {
    duration: 2000,
    intensity: 'medium',
    particles: 50,
    colors: ['#3B82F6', '#60A5FA', '#93C5FD'],
    sounds: ['quest_complete', 'fanfare'],
    screenEffects: ['flash', 'confetti']
  },
  PERFECT_QUEST: {
    duration: 3000,
    intensity: 'high',
    particles: 100,
    colors: ['#F59E0B', '#FBBF24', '#FCD34D'],
    sounds: ['perfect', 'applause'],
    screenEffects: ['flash', 'confetti', 'shake']
  },
  LEVEL_UP: {
    duration: 2500,
    intensity: 'high',
    particles: 75,
    colors: ['#8B5CF6', '#A78BFA', '#C4B5FD'],
    sounds: ['level_up', 'magical'],
    screenEffects: ['glow', 'sparkles']
  },
  ACHIEVEMENT_UNLOCK: {
    duration: 2000,
    intensity: 'medium',
    particles: 60,
    colors: ['#EF4444', '#F87171', '#FCA5A5'],
    sounds: ['achievement', 'chime'],
    screenEffects: ['badge_popup']
  },
  GAME_COMPLETE: {
    duration: 4000,
    intensity: 'epic',
    particles: 200,
    colors: ['#10B981', '#3B82F6', '#F59E0B', '#8B5CF6', '#EF4444'],
    sounds: ['victory', 'fireworks', 'applause'],
    screenEffects: ['fireworks', 'confetti', 'flash', 'shake']
  }
}

// Point calculation utilities
export const calculatePoints = (questData) => {
  const { tradesUsed, timeElapsed, maxTrades, isPerfect, questIndex } = questData
  
  let basePoints = 100
  let bonusPoints = 0
  let multiplier = 1
  
  // Base points increase with quest difficulty
  basePoints += questIndex * 25
  
  // Efficiency bonus
  if (maxTrades && tradesUsed <= Math.ceil(maxTrades * 0.6)) {
    bonusPoints += 50
  }
  
  // Speed bonus (under 2 minutes)
  if (timeElapsed < 120) {
    bonusPoints += 75
  }
  
  // Perfect completion bonus
  if (isPerfect) {
    bonusPoints += 100
    multiplier = 1.5
  }
  
  // Streak multiplier
  const currentStreak = questData.currentStreak || 0
  if (currentStreak > 0) {
    multiplier += currentStreak * 0.1
  }
  
  const totalPoints = Math.round((basePoints + bonusPoints) * multiplier)
  
  return {
    basePoints,
    bonusPoints,
    multiplier,
    totalPoints,
    breakdown: {
      base: basePoints,
      efficiency: tradesUsed <= Math.ceil(maxTrades * 0.6) ? 50 : 0,
      speed: timeElapsed < 120 ? 75 : 0,
      perfect: isPerfect ? 100 : 0,
      streak: currentStreak > 0 ? Math.round((basePoints + bonusPoints) * (multiplier - 1)) : 0
    }
  }
}

// Celebration timing utilities
export const celebrationTimings = {
  // Delay between multiple celebrations
  celebrationGap: 500,
  
  // Stagger particle bursts
  particleBurstDelay: 200,
  
  // Screen effect timings
  flashDuration: 300,
  shakeDuration: 600,
  pulseDuration: 400,
  
  // Sound effect delays
  soundDelay: 100,
  
  // Animation durations
  pointsPopupDuration: 1500,
  achievementPopupDuration: 3000,
  characterCelebrationDuration: 2000
}

// Performance level assessment
export const assessPerformance = (questData) => {
  const { tradesUsed, timeElapsed, maxTrades, questIndex } = questData
  
  let score = 100
  let performance = 'good'
  let feedback = []
  
  // Efficiency scoring
  if (maxTrades) {
    const efficiency = (maxTrades - tradesUsed) / maxTrades
    if (efficiency >= 0.5) {
      feedback.push('Excellent efficiency! 🎯')
      score += 20
    } else if (efficiency >= 0.2) {
      feedback.push('Good trade management! 👍')
      score += 10
    } else {
      feedback.push('Try to use fewer trades next time! 💡')
      score -= 10
    }
  }
  
  // Speed scoring
  const expectedTime = 180 + (questIndex * 60) // More time for harder quests
  if (timeElapsed < expectedTime * 0.6) {
    feedback.push('Lightning fast! ⚡')
    score += 25
  } else if (timeElapsed < expectedTime) {
    feedback.push('Great timing! ⏰')
    score += 10
  } else {
    feedback.push('Take your time to plan better! 🤔')
    score -= 5
  }
  
  // Determine performance level
  if (score >= 130) {
    performance = 'perfect'
  } else if (score >= 110) {
    performance = 'excellent'
  } else if (score >= 90) {
    performance = 'good'
  } else {
    performance = 'needs_improvement'
  }
  
  return {
    score,
    performance,
    feedback,
    isPerfect: performance === 'perfect'
  }
}

// Celebration queue manager
export class CelebrationQueue {
  constructor() {
    this.queue = []
    this.isProcessing = false
  }
  
  add(celebration) {
    this.queue.push({
      ...celebration,
      id: Date.now() + Math.random(),
      timestamp: Date.now()
    })
    
    if (!this.isProcessing) {
      this.process()
    }
  }
  
  async process() {
    this.isProcessing = true
    
    while (this.queue.length > 0) {
      const celebration = this.queue.shift()
      await this.executeCelebration(celebration)
      
      // Wait between celebrations
      if (this.queue.length > 0) {
        await this.delay(celebrationTimings.celebrationGap)
      }
    }
    
    this.isProcessing = false
  }
  
  async executeCelebration(celebration) {
    const config = CELEBRATION_TYPES[celebration.type]
    if (!config) return
    
    // Trigger celebration effects
    if (celebration.onStart) {
      celebration.onStart(celebration, config)
    }
    
    // Wait for celebration duration
    await this.delay(config.duration)
    
    // Cleanup
    if (celebration.onComplete) {
      celebration.onComplete(celebration)
    }
  }
  
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
  }
  
  clear() {
    this.queue = []
  }
}

// Global celebration queue instance
export const globalCelebrationQueue = new CelebrationQueue()

// Utility functions
export const celebrationUtils = {
  // Generate random particle positions
  generateParticlePositions: (count, bounds) => {
    const positions = []
    for (let i = 0; i < count; i++) {
      positions.push({
        x: Math.random() * bounds.width,
                y: Math.random() * bounds.height,
        rotation: Math.random() * 360,
        scale: 0.5 + Math.random() * 0.5,
        velocity: {
          x: (Math.random() - 0.5) * 200,
          y: (Math.random() - 0.5) * 200
        }
      })
    }
    return positions
  },

  // Get random color from celebration config
  getRandomColor: (colors) => {
    return colors[Math.floor(Math.random() * colors.length)]
  },

  // Create particle burst pattern
  createBurstPattern: (centerX, centerY, particleCount, radius = 100) => {
    const particles = []
    const angleStep = (Math.PI * 2) / particleCount
    
    for (let i = 0; i < particleCount; i++) {
      const angle = i * angleStep
      const distance = radius * (0.5 + Math.random() * 0.5)
      
      particles.push({
        x: centerX + Math.cos(angle) * distance,
        y: centerY + Math.sin(angle) * distance,
        angle,
        distance,
        velocity: {
          x: Math.cos(angle) * (50 + Math.random() * 100),
          y: Math.sin(angle) * (50 + Math.random() * 100)
        }
      })
    }
    
    return particles
  },

  // Screen shake effect
  createScreenShake: (intensity = 10, duration = 600) => {
    return {
      intensity,
      duration,
      startTime: Date.now(),
      getOffset: () => {
        const elapsed = Date.now() - Date.now()
        const progress = Math.min(elapsed / duration, 1)
        const currentIntensity = intensity * (1 - progress)
        
        return {
          x: (Math.random() - 0.5) * currentIntensity,
          y: (Math.random() - 0.5) * currentIntensity
        }
      }
    }
  },

  // Flash effect
  createFlashEffect: (color = '#FFFFFF', opacity = 0.8, duration = 300) => {
    return {
      color,
      opacity,
      duration,
      startTime: Date.now(),
      getOpacity: () => {
        const elapsed = Date.now() - Date.now()
        const progress = Math.min(elapsed / duration, 1)
        return opacity * (1 - progress)
      }
    }
  },

  // Confetti physics
  updateConfettiPhysics: (particles, deltaTime, gravity = 500) => {
    return particles.map(particle => ({
      ...particle,
      x: particle.x + particle.velocity.x * deltaTime,
      y: particle.y + particle.velocity.y * deltaTime,
      rotation: particle.rotation + particle.rotationSpeed * deltaTime,
      velocity: {
        x: particle.velocity.x * 0.98, // Air resistance
        y: particle.velocity.y + gravity * deltaTime // Gravity
      },
      life: particle.life - deltaTime
    })).filter(particle => particle.life > 0)
  },

  // Easing functions for animations
  easing: {
    easeOut: (t) => 1 - Math.pow(1 - t, 3),
    easeIn: (t) => t * t * t,
    easeInOut: (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
    bounce: (t) => {
      const n1 = 7.5625
      const d1 = 2.75
      
      if (t < 1 / d1) {
        return n1 * t * t
      } else if (t < 2 / d1) {
        return n1 * (t -= 1.5 / d1) * t + 0.75
      } else if (t < 2.5 / d1) {
        return n1 * (t -= 2.25 / d1) * t + 0.9375
      } else {
        return n1 * (t -= 2.625 / d1) * t + 0.984375
      }
    },
    elastic: (t) => {
      const c4 = (2 * Math.PI) / 3
      return t === 0 ? 0 : t === 1 ? 1 : -Math.pow(2, 10 * t - 10) * Math.sin((t * 10 - 10.75) * c4)
    }
  },

  // Format points display
  formatPoints: (points) => {
    if (points >= 1000) {
      return `${(points / 1000).toFixed(1)}k`
    }
    return points.toString()
  },

  // Get celebration emoji based on type
  getCelebrationEmoji: (type) => {
    const emojiMap = {
      TRADE_SUCCESS: '🤝',
      QUEST_COMPLETE: '🎯',
      PERFECT_QUEST: '⭐',
      LEVEL_UP: '📈',
      ACHIEVEMENT_UNLOCK: '🏆',
      GAME_COMPLETE: '👑'
    }
    return emojiMap[type] || '🎉'
  },

  // Calculate celebration intensity based on achievement
  calculateIntensity: (achievementData) => {
    const { points, isRecord, streakLength } = achievementData
    let intensity = 1
    
    if (points > 200) intensity += 0.5
    if (points > 500) intensity += 0.5
    if (isRecord) intensity += 0.3
    if (streakLength > 3) intensity += 0.2
    
    return Math.min(intensity, 2) // Cap at 2x intensity
  }
}

// Export default object with all utilities
export default {
  CELEBRATION_TYPES,
  calculatePoints,
  celebrationTimings,
  assessPerformance,
  CelebrationQueue,
  globalCelebrationQueue,
  celebrationUtils
}
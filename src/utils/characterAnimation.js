// Animation definitions for the trading character
export const TRADING_ANIMATIONS = {
  // Basic states
  idle: {
    duration: 2000,
    loop: true,
    keyframes: {
      body: { y: [0, 0.02, 0], rotation: [0, 0.01, 0] },
      head: { rotation: [0, 0.05, 0] }
    }
  },

  // Positive reactions
  excited: {
    duration: 1500,
    loop: false,
    keyframes: {
      body: { 
        y: [0, 0.3, 0.2, 0.4, 0], 
        scale: [1, 1.05, 1.02, 1.08, 1] 
      },
      arms: { 
        rotation: [0, -0.5, 0.5, -0.3, 0],
        y: [0, 0.2, 0.1, 0.25, 0]
      },
      head: { rotation: [0, 0.1, -0.1, 0.05, 0] }
    }
  },

  thumbsUp: {
    duration: 2000,
    loop: false,
    keyframes: {
      rightArm: { 
        rotation: [-0.5, -0.5, -0.5],
        y: [0, 0.2, 0.2]
      },
      body: { y: [0, 0.05, 0] },
      head: { rotation: [0, 0.1, 0] }
    }
  },

  clapping: {
    duration: 1000,
    loop: true,
    keyframes: {
      leftArm: { rotation: [0, -0.8, 0, -0.8] },
      rightArm: { rotation: [0, -0.8, 0, -0.8] },
      body: { y: [0, 0.02, 0, 0.02] }
    }
  },

  // Negative reactions
  headShake: {
    duration: 1500,
    loop: false,
    keyframes: {
      head: { 
        rotation: [0, 0.3, -0.3, 0.2, -0.2, 0],
        y: [0, -0.02, -0.02, -0.02, -0.02, 0]
      },
      body: { rotation: [0, -0.05, 0.05, 0] }
    }
  },

  facepalm: {
    duration: 2500,
    loop: false,
    keyframes: {
      rightArm: { 
        rotation: [0, -1.2, -1.2, -1.2, 0],
        y: [0, 0.3, 0.3, 0.3, 0]
      },
      head: { 
        rotation: [0, -0.3, -0.3, -0.3, 0],
        y: [0, -0.05, -0.05, -0.05, 0]
      },
      body: { y: [0, -0.1, -0.1, -0.1, 0] }
    }
  },

  disappointed: {
    duration: 2000,
    loop: false,
    keyframes: {
      body: { 
        y: [0, -0.05, -0.05, 0],
        rotation: [0, -0.1, -0.1, 0]
      },
      head: { rotation: [0, -0.2, -0.2, 0] },
      arms: { y: [0, -0.1, -0.1, 0] }
    }
  },

  // Neutral/thinking states
  thinking: {
    duration: 3000,
    loop: true,
    keyframes: {
      head: { 
        rotation: [0, -0.2, -0.1, -0.2],
        y: [0, 0.01, 0.02, 0.01]
      },
      rightArm: { 
        rotation: [0, -0.5, -0.4, -0.5],
        y: [0, 0.1, 0.15, 0.1]
      },
      body: { y: [0, 0.01, 0.02, 0.01] }
    }
  },

  pointing: {
    duration: 2000,
    loop: true,
    keyframes: {
      rightArm: { 
        rotation: [0, -0.8, -0.7, -0.8],
        y: [0, 0.2, 0.25, 0.2]
      },
      body: { rotation: [0, 0.1, 0.05, 0.1] },
      head: { rotation: [0, 0.1, 0.05, 0.1] }
    }
  },

  // Confidence states
  confident: {
    duration: 2500,
    loop: true,
    keyframes: {
      body: { 
        y: [0, 0.03, 0.01, 0.03],
        rotation: [0, 0.05, 0, 0.05]
      },
      head: { rotation: [0, 0.1, 0.05, 0.1] },
      arms: { y: [0, 0.02, 0, 0.02] }
    }
  },

  worried: {
    duration: 2000,
    loop: true,
    keyframes: {
      body: { 
        y: [0, -0.02, -0.01, -0.02],
        rotation: [0, -0.02, 0, -0.02]
      },
      head: { 
        rotation: [0, -0.1, -0.05, -0.1],
        y: [0, -0.01, 0, -0.01]
      },
      arms: { y: [0, -0.01, 0, -0.01] }
    }
  }
}

// Animation transition rules
export const ANIMATION_TRANSITIONS = {
  idle: ['excited', 'thumbsUp', 'thinking', 'pointing', 'confident', 'worried'],
  excited: ['idle', 'confident', 'clapping'],
  thumbsUp: ['idle', 'confident'],
  clapping: ['excited', 'idle'],
  headShake: ['idle', 'disappointed', 'worried'],
  facepalm: ['idle', 'disappointed'],
  disappointed: ['idle', 'worried', 'thinking'],
  thinking: ['idle', 'pointing', 'excited', 'worried'],
  pointing: ['idle', 'excited', 'thinking'],
  confident: ['idle', 'excited', 'thumbsUp'],
  worried: ['idle', 'thinking', 'disappointed']
}

// Animation priorities (higher number = higher priority)
export const ANIMATION_PRIORITIES = {
  idle: 1,
  thinking: 2,
  worried: 3,
  confident: 3,
  pointing: 4,
  thumbsUp: 5,
  headShake: 5,
  disappointed: 6,
  excited: 7,
  clapping: 7,
  facepalm: 8
}

// Helper function to get valid transitions
export const getValidTransitions = (currentAnimation) => {
  return ANIMATION_TRANSITIONS[currentAnimation] || ['idle']
}

// Helper function to check if transition is allowed
export const canTransitionTo = (from, to) => {
  const validTransitions = ANIMATION_TRANSITIONS[from] || []
  return validTransitions.includes(to)
}

// Helper function to get animation priority
export const getAnimationPriority = (animation) => {
  return ANIMATION_PRIORITIES[animation] || 1
}

// Helper function to determine if new animation should override current
export const shouldOverrideAnimation = (currentAnimation, newAnimation) => {
  const currentPriority = getAnimationPriority(currentAnimation)
  const newPriority = getAnimationPriority(newAnimation)
  
  // Higher priority animations can always override
  if (newPriority > currentPriority) return true
  
  // Same priority animations can override if transition is valid
  if (newPriority === currentPriority) {
    return canTransitionTo(currentAnimation, newAnimation)
  }
  
  // Lower priority animations cannot override
  return false
}

// Animation easing functions
export const EASING_FUNCTIONS = {
  linear: (t) => t,
  easeInOut: (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
  easeOut: (t) => t * (2 - t),
  easeIn: (t) => t * t,
  bounce: (t) => {
    if (t < 1 / 2.75) {
      return 7.5625 * t * t
    } else if (t < 2 / 2.75) {
      return 7.5625 * (t -= 1.5 / 2.75) * t + 0.75
    } else if (t < 2.5 / 2.75) {
      return 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375
    } else {
      return 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375
    }
  },
  elastic: (t) => {
    return t === 0 ? 0 : t === 1 ? 1 : -Math.pow(2, 10 * (t - 1)) * Math.sin((t - 1.1) * 5 * Math.PI)
  }
}

// Animation controller class
export class AnimationController {
  constructor() {
    this.currentAnimation = 'idle'
    this.animationStartTime = 0
    this.isPlaying = false
    this.onAnimationComplete = null
  }

  startAnimation(animationName, onComplete = null) {
    if (!TRADING_ANIMATIONS[animationName]) {
      console.warn(`Animation ${animationName} not found`)
      return false
    }

    // Check if we can transition to this animation
    if (!shouldOverrideAnimation(this.currentAnimation, animationName)) {
      return false
    }

    this.currentAnimation = animationName
    this.animationStartTime = Date.now()
    this.isPlaying = true
    this.onAnimationComplete = onComplete

    return true
  }

  update() {
    if (!this.isPlaying) return null

    const animation = TRADING_ANIMATIONS[this.currentAnimation]
    if (!animation) return null

    const elapsed = Date.now() - this.animationStartTime
    const progress = Math.min(elapsed / animation.duration, 1)

    // Check if animation is complete
    if (progress >= 1 && !animation.loop) {
      this.isPlaying = false
      if (this.onAnimationComplete) {
        this.onAnimationComplete()
      }
      // Auto-transition to idle
      this.startAnimation('idle')
    }

    return {
      animation: this.currentAnimation,
      progress,
      keyframes: animation.keyframes,
      isComplete: progress >= 1 && !animation.loop
    }
  }

  stopAnimation() {
    this.isPlaying = false
    this.currentAnimation = 'idle'
  }

  getCurrentAnimation() {
    return this.currentAnimation
  }

  isAnimationPlaying() {
    return this.isPlaying
  }
}

// Utility function to interpolate between keyframe values
export const interpolateKeyframe = (keyframe, progress, easingFunction = 'easeInOut') => {
  if (!keyframe || keyframe.length === 0) return 0

  const easing = EASING_FUNCTIONS[easingFunction] || EASING_FUNCTIONS.easeInOut
  const easedProgress = easing(progress)

  if (keyframe.length === 1) return keyframe[0]

  const segmentCount = keyframe.length - 1
  const segmentProgress = easedProgress * segmentCount
  const segmentIndex = Math.floor(segmentProgress)
  const localProgress = segmentProgress - segmentIndex

  if (segmentIndex >= segmentCount) {
    return keyframe[keyframe.length - 1]
  }

  const startValue = keyframe[segmentIndex]
  const endValue = keyframe[segmentIndex + 1]

  return startValue + (endValue - startValue) * localProgress
}

// Utility function to apply animation to character parts
export const applyAnimationToCharacter = (characterRefs, animationData) => {
  if (!animationData || !characterRefs) return

  const { keyframes, progress } = animationData

  Object.entries(keyframes).forEach(([partName, partKeyframes]) => {
    const partRef = characterRefs[partName]
    if (!partRef || !partRef.current) return

    // Apply position changes
    if (partKeyframes.y) {
      const y = interpolateKeyframe(partKeyframes.y, progress)
      partRef.current.position.y = y
    }
    if (partKeyframes.x) {
      const x = interpolateKeyframe(partKeyframes.x, progress)
      partRef.current.position.x = x
    }
    if (partKeyframes.z) {
      const z = interpolateKeyframe(partKeyframes.z, progress)
      partRef.current.position.z = z
    }

    // Apply rotation changes
    if (partKeyframes.rotation) {
      if (Array.isArray(partKeyframes.rotation)) {
        const rotation = interpolateKeyframe(partKeyframes.rotation, progress)
        partRef.current.rotation.y = rotation
      } else {
        if (partKeyframes.rotation.x) {
          const rotX = interpolateKeyframe(partKeyframes.rotation.x, progress)
          partRef.current.rotation.x = rotX
        }
        if (partKeyframes.rotation.y) {
          const rotY = interpolateKeyframe(partKeyframes.rotation.y, progress)
          partRef.current.rotation.y = rotY
        }
        if (partKeyframes.rotation.z) {
          const rotZ = interpolateKeyframe(partKeyframes.rotation.z, progress)
          partRef.current.rotation.z = rotZ
        }
      }
    }

    // Apply scale changes
    if (partKeyframes.scale) {
      if (Array.isArray(partKeyframes.scale)) {
        const scale = interpolateKeyframe(partKeyframes.scale, progress)
        partRef.current.scale.setScalar(scale)
      } else {
        if (partKeyframes.scale.x) {
          const scaleX = interpolateKeyframe(partKeyframes.scale.x, progress)
          partRef.current.scale.x = scaleX
        }
        if (partKeyframes.scale.y) {
          const scaleY = interpolateKeyframe(partKeyframes.scale.y, progress)
          partRef.current.scale.y = scaleY
        }
        if (partKeyframes.scale.z) {
          const scaleZ = interpolateKeyframe(partKeyframes.scale.z, progress)
          partRef.current.scale.z = scaleZ
        }
      }
    }
  })
}

export default {
  TRADING_ANIMATIONS,
  ANIMATION_TRANSITIONS,
  ANIMATION_PRIORITIES,
  AnimationController,
  interpolateKeyframe,
  applyAnimationToCharacter,
  getValidTransitions,
  canTransitionTo,
  shouldOverrideAnimation
}
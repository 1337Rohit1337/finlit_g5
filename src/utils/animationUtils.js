import * as THREE from 'three'
import { ANIMATION_SPEEDS } from '../constants/characterConstants'

// Easing functions
export const easing = {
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

// Animation state manager
export class AnimationController {
  constructor() {
    this.animations = new Map()
    this.activeAnimations = new Set()
  }

  // Register an animation
  registerAnimation(name, config) {
    this.animations.set(name, {
      duration: config.duration || 1000,
      easing: config.easing || easing.easeInOut,
      loop: config.loop || false,
      yoyo: config.yoyo || false,
      ...config
    })
  }

  // Start an animation
  startAnimation(name, target, onUpdate, onComplete) {
    if (!this.animations.has(name)) {
      console.warn(`Animation ${name} not found`)
      return
    }

    const config = this.animations.get(name)
    const startTime = Date.now()
    const animationId = `${name}_${startTime}`

    const animate = () => {
      const elapsed = Date.now() - startTime
      let progress = Math.min(elapsed / config.duration, 1)

      // Apply easing
      const easedProgress = config.easing(progress)

      // Call update function
      if (onUpdate) {
        onUpdate(easedProgress, progress)
      }

      // Check if animation is complete
      if (progress >= 1) {
        this.activeAnimations.delete(animationId)
        if (onComplete) onComplete()
        
        // Handle looping
        if (config.loop) {
          this.startAnimation(name, target, onUpdate, onComplete)
        }
      } else {
        this.activeAnimations.add(animationId)
        requestAnimationFrame(animate)
      }
    }

    animate()
    return animationId
  }

  // Stop an animation
  stopAnimation(animationId) {
    this.activeAnimations.delete(animationId)
  }

  // Stop all animations
  stopAllAnimations() {
    this.activeAnimations.clear()
  }
}

// Pre-defined character animations
export const characterAnimations = {
  idle: {
    duration: 2000,
    easing: easing.easeInOut,
    loop: true,
    update: (progress, group) => {
      if (group.current) {
        group.current.position.y = Math.sin(progress * Math.PI * 2) * 0.02
        group.current.rotation.y = Math.sin(progress * Math.PI * 2) * 0.05
      }
    }
  },

  celebrate: {
    duration: 1000,
    easing: easing.bounce,
    loop: false,
    update: (progress, group) => {
      if (group.current) {
        // Jumping motion
        group.current.position.y = Math.sin(progress * Math.PI) * 0.3
        // Spinning
        group.current.rotation.y = progress * Math.PI * 2
        // Scale effect
        const scale = 1 + Math.sin(progress * Math.PI) * 0.1
        group.current.scale.set(scale, scale, scale)
      }
    }
  },

  victory: {
    duration: 2000,
    easing: easing.easeOut,
    loop: false,
    update: (progress, group) => {
      if (group.current) {
        // Arms up motion (simulated by slight scale change)
        const armScale = 1 + progress * 0.2
        group.current.scale.set(armScale, 1, 1)
        
        // Gentle bounce
        group.current.position.y = Math.sin(progress * Math.PI * 4) * 0.05
      }
    }
  },

  levelUp: {
    duration: 1500,
    easing: easing.elastic,
    loop: false,
    update: (progress, group) => {
      if (group.current) {
        // Growing effect
        const scale = 1 + Math.sin(progress * Math.PI) * 0.3
        group.current.scale.set(scale, scale, scale)
        
        // Rotation
        group.current.rotation.y = progress * Math.PI * 4
        
        // Floating
        group.current.position.y = progress * 0.2
      }
    }
  },

  purchase: {
    duration: 800,
    easing: easing.bounce,
    loop: false,
    update: (progress, group) => {
      if (group.current) {
        // Quick scale pulse
        const scale = 1 + Math.sin(progress * Math.PI * 2) * 0.15
        group.current.scale.set(scale, scale, scale)
      }
    }
  },

  walking: {
    duration: 1000,
    easing: easing.linear,
    loop: true,
    update: (progress, group) => {
      if (group.current) {
        // Walking bob
        group.current.position.y = Math.sin(progress * Math.PI * 4) * 0.03
        // Slight sway
        group.current.rotation.z = Math.sin(progress * Math.PI * 8) * 0.02
      }
    }
  }
}

// Animation utility functions
export const animationUtils = {
  // Smooth transition between two values
  lerp: (start, end, progress) => {
    return start + (end - start) * progress
  },

  // Smooth transition between two Vector3 positions
  lerpVector3: (start, end, progress, target) => {
    target.x = animationUtils.lerp(start.x, end.x, progress)
    target.y = animationUtils.lerp(start.y, end.y, progress)
    target.z = animationUtils.lerp(start.z, end.z, progress)
    return target
  },

  // Create a spring animation
  createSpring: (stiffness = 100, damping = 10) => {
    return {
      stiffness,
      damping,
      update: (current, target, velocity, deltaTime) => {
        const force = (target - current) * stiffness
        velocity += force * deltaTime
        velocity *= Math.pow(damping, deltaTime)
        return {
          position: current + velocity * deltaTime,
          velocity
        }
      }
    }
  },

  // Shake effect for celebrations
  createShake: (intensity = 0.1, duration = 500) => {
    return {
      duration,
      update: (progress, group) => {
        if (group.current && progress < 1) {
          const shakeAmount = intensity * (1 - progress)
          group.current.position.x += (Math.random() - 0.5) * shakeAmount
          group.current.position.z += (Math.random() - 0.5) * shakeAmount
        }
      }
    }
  },

  // Pulse effect for UI elements
  createPulse: (minScale = 0.9, maxScale = 1.1, speed = 2) => {
    return {
      update: (time, element) => {
        const scale = minScale + (maxScale - minScale) * (Math.sin(time * speed) + 1) / 2
        if (element.current) {
          element.current.scale.set(scale, scale, scale)
        }
      }
    }
  }
}

// Global animation controller instance
export const globalAnimationController = new AnimationController()

// Register default character animations
Object.entries(characterAnimations).forEach(([name, config]) => {
  globalAnimationController.registerAnimation(name, config)
})

// Hook for using animations in React components
export const useAnimation = () => {
  const startCharacterAnimation = (animationType, characterRef, onComplete) => {
    const animation = characterAnimations[animationType]
    if (!animation || !characterRef.current) return

    return globalAnimationController.startAnimation(
      animationType,
      characterRef,
      (progress) => animation.update(progress, characterRef),
      onComplete
    )
  }

  const stopCharacterAnimation = (animationId) => {
    globalAnimationController.stopAnimation(animationId)
  }

  return {
    startCharacterAnimation,
    stopCharacterAnimation,
    animationController: globalAnimationController
  }
}
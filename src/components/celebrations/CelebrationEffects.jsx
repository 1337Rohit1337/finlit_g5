import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { celebrationUtils, CELEBRATION_TYPES } from '../../utils/celebrationUtils'

// Particle component
const Particle = ({ particle, type }) => {
  const config = CELEBRATION_TYPES[type]
  const color = celebrationUtils.getRandomColor(config.colors)
  
  return (
    <motion.div
      className="absolute pointer-events-none"
      initial={{
        x: particle.x,
        y: particle.y,
        scale: particle.scale,
        rotate: particle.rotation,
        opacity: 1
      }}
      animate={{
        x: particle.x + particle.velocity.x,
        y: particle.y + particle.velocity.y,
        scale: 0,
        rotate: particle.rotation + 360,
        opacity: 0
      }}
      transition={{
        duration: config.duration / 1000,
        ease: "easeOut"
      }}
      style={{
        backgroundColor: color,
        width: '8px',
        height: '8px',
        borderRadius: type === 'CONFETTI' ? '2px' : '50%'
      }}
    />
  )
}

// Confetti burst effect
const ConfettiBurst = ({ centerX, centerY, particleCount = 50, type = 'QUEST_COMPLETE' }) => {
  const particles = celebrationUtils.createBurstPattern(centerX, centerY, particleCount, 150)
  
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {particles.map((particle, index) => (
        <Particle key={index} particle={particle} type={type} />
      ))}
    </div>
  )
}

// Fireworks effect
const Fireworks = ({ count = 5, type = 'GAME_COMPLETE' }) => {
  const [bursts, setBursts] = useState([])
  
  useEffect(() => {
    const createBurst = () => {
      const newBurst = {
        id: Date.now() + Math.random(),
        x: Math.random() * window.innerWidth,
        y: Math.random() * (window.innerHeight * 0.6) + 100,
        particles: celebrationUtils.createBurstPattern(0, 0, 30, 100)
      }
      setBursts(prev => [...prev, newBurst])
      
      // Remove burst after animation
      setTimeout(() => {
        setBursts(prev => prev.filter(burst => burst.id !== newBurst.id))
      }, 3000)
    }
    
    // Create initial bursts
    for (let i = 0; i < count; i++) {
      setTimeout(createBurst, i * 300)
    }
  }, [count])
  
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {bursts.map(burst => (
        <div key={burst.id} style={{ left: burst.x, top: burst.y, position: 'absolute' }}>
          {burst.particles.map((particle, index) => (
            <Particle key={index} particle={particle} type={type} />
          ))}
        </div>
      ))}
    </div>
  )
}

// Screen flash effect
const ScreenFlash = ({ color = '#FFFFFF', opacity = 0.3, duration = 300 }) => {
  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-40"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, opacity, 0] }}
      transition={{ duration: duration / 1000, ease: "easeInOut" }}
      style={{ backgroundColor: color }}
    />
  )
}

// Screen shake effect
const ScreenShake = ({ intensity = 10, duration = 600, children }) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const startTime = useRef(Date.now())
  
  useEffect(() => {
    const animate = () => {
      const elapsed = Date.now() - startTime.current
      const progress = Math.min(elapsed / duration, 1)
      
      if (progress < 1) {
        const currentIntensity = intensity * (1 - progress)
        setOffset({
          x: (Math.random() - 0.5) * currentIntensity,
          y: (Math.random() - 0.5) * currentIntensity
        })
        requestAnimationFrame(animate)
      } else {
        setOffset({ x: 0, y: 0 })
      }
    }
    
    animate()
  }, [intensity, duration])
  
  return (
    <div
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        transition: 'transform 0.1s ease-out'
      }}
    >
      {children}
    </div>
  )
}

// Sparkles effect
const Sparkles = ({ count = 20, duration = 2000 }) => {
  const [sparkles, setSparkles] = useState([])
  
  useEffect(() => {
    const newSparkles = []
    for (let i = 0; i < count; i++) {
      newSparkles.push({
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        delay: Math.random() * 1000,
        scale: 0.5 + Math.random() * 0.5
      })
    }
    setSparkles(newSparkles)
  }, [count])
  
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {sparkles.map(sparkle => (
        <motion.div
          key={sparkle.id}
          className="absolute text-yellow-400"
          style={{
            left: sparkle.x,
            top: sparkle.y,
            fontSize: `${sparkle.scale * 20}px`
          }}
          initial={{ scale: 0, rotate: 0, opacity: 0 }}
          animate={{ 
            scale: [0, sparkle.scale, 0],
            rotate: [0, 180, 360],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: duration / 1000,
            delay: sparkle.delay / 1000,
            ease: "easeInOut"
          }}
        >
          ✨
        </motion.div>
      ))}
    </div>
  )
}

// Glow effect
const GlowEffect = ({ color = '#FFD700', intensity = 0.8, duration = 2000 }) => {
  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-30"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, intensity, 0] }}
      transition={{ duration: duration / 1000, ease: "easeInOut" }}
      style={{
        background: `radial-gradient(circle at center, ${color}20 0%, transparent 70%)`,
        mixBlendMode: 'screen'
      }}
    />
  )
}

// Main celebration effects component
const CelebrationEffects = ({ 
  type, 
  isActive, 
  onComplete,
  customConfig = {} 
}) => {
  const [effects, setEffects] = useState([])
  const config = { ...CELEBRATION_TYPES[type], ...customConfig }
  
  useEffect(() => {
    if (!isActive) return
    
    const newEffects = []
    
    // Add screen effects based on type
    if (config.screenEffects.includes('flash')) {
      newEffects.push({ type: 'flash', id: 'flash' })
    }
    
    if (config.screenEffects.includes('confetti')) {
      newEffects.push({ 
        type: 'confetti', 
        id: 'confetti',
        centerX: window.innerWidth / 2,
        centerY: window.innerHeight / 2,
        particleCount: config.particles
      })
    }
    
    if (config.screenEffects.includes('fireworks')) {
      newEffects.push({ type: 'fireworks', id: 'fireworks' })
    }
    
    if (config.screenEffects.includes('sparkles')) {
      newEffects.push({ type: 'sparkles', id: 'sparkles' })
    }
    
    if (config.screenEffects.includes('glow')) {
      newEffects.push({ type: 'glow', id: 'glow' })
    }
    
    if (config.screenEffects.includes('shake')) {
      newEffects.push({ type: 'shake', id: 'shake' })
    }
    
    setEffects(newEffects)
    
    // Clear effects after duration
    const timeout = setTimeout(() => {
      setEffects([])
      if (onComplete) onComplete()
    }, config.duration)
    
    return () => clearTimeout(timeout)
  }, [isActive, type, config, onComplete])
  
  if (!isActive) return null
  
  const renderEffect = (effect) => {
    switch (effect.type) {
      case 'flash':
        return <ScreenFlash key={effect.id} color={config.colors[0]} />
      
      case 'confetti':
        return (
          <ConfettiBurst
            key={effect.id}
            centerX={effect.centerX}
            centerY={effect.centerY}
            particleCount={effect.particleCount}
            type={type}
          />
        )
      
      case 'fireworks':
        return <Fireworks key={effect.id} type={type} />
      
      case 'sparkles':
        return <Sparkles key={effect.id} count={config.particles / 2} />
      
      case 'glow':
        return <GlowEffect key={effect.id} color={config.colors[0]} />
      
      case 'shake':
        return null // Shake is handled by wrapper
      
      default:
        return null
    }
  }
  
  const hasShake = effects.some(effect => effect.type === 'shake')
  const otherEffects = effects.filter(effect => effect.type !== 'shake')
  
  const content = (
    <>
      {otherEffects.map(renderEffect)}
    </>
  )
  
  return hasShake ? (
    <ScreenShake intensity={15} duration={600}>
      {content}
    </ScreenShake>
  ) : content
}

// Celebration trigger component
export const CelebrationTrigger = ({ 
  children, 
  type, 
  trigger, 
  onCelebrationComplete 
}) => {
  const [isActive, setIsActive] = useState(false)
  
  useEffect(() => {
    if (trigger) {
      setIsActive(true)
    }
  }, [trigger])
  
  const handleComplete = () => {
    setIsActive(false)
    if (onCelebrationComplete) {
      onCelebrationComplete()
    }
  }
  
  return (
    <>
      {children}
      <CelebrationEffects
        type={type}
        isActive={isActive}
        onComplete={handleComplete}
      />
    </>
  )
}

// Celebration overlay for full-screen effects
export const CelebrationOverlay = ({ celebrations }) => {
  return (
    <AnimatePresence>
      {celebrations.map(celebration => (
        <CelebrationEffects
          key={celebration.id}
          type={celebration.type}
          isActive={celebration.isActive}
          onComplete={celebration.onComplete}
          customConfig={celebration.config}
        />
      ))}
    </AnimatePresence>
  )
}

export default CelebrationEffects
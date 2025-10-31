import React, { createContext, useContext, useRef, useState, useEffect } from 'react'

// Sound files mapping (you'll need to add actual sound files to public/sounds/)
const SOUND_FILES = {
  trade_success: '/sounds/trade-success.mp3',
  quest_complete: '/sounds/quest-complete.mp3',
  fanfare: '/sounds/fanfare.mp3',
  perfect: '/sounds/perfect.mp3',
  applause: '/sounds/applause.mp3',
  level_up: '/sounds/level-up.mp3',
  magical: '/sounds/magical.mp3',
  achievement: '/sounds/achievement.mp3',
  chime: '/sounds/chime.mp3',
  victory: '/sounds/victory.mp3',
  fireworks: '/sounds/fireworks.mp3',
  coin: '/sounds/coin.mp3',
  whoosh: '/sounds/whoosh.mp3',
  pop: '/sounds/pop.mp3'
}

// Create audio context
const SoundContext = createContext()

// Sound manager component
export const SoundManager = ({ children }) => {
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const audioRefs = useRef({})
  const [isLoaded, setIsLoaded] = useState(false)
  
  // Preload all sounds
  useEffect(() => {
    const loadSounds = async () => {
      const loadPromises = Object.entries(SOUND_FILES).map(([key, src]) => {
        return new Promise((resolve, reject) => {
          const audio = new Audio(src)
          audio.preload = 'auto'
          audio.volume = volume
          
          audio.addEventListener('canplaythrough', () => {
            audioRefs.current[key] = audio
            resolve()
          })
          
          audio.addEventListener('error', () => {
            // Create silent audio for missing files
            audioRefs.current[key] = {
              play: () => Promise.resolve(),
              pause: () => {},
              currentTime: 0,
              volume: 0
            }
            resolve()
          })
          
          audio.load()
        })
      })
      
      try {
        await Promise.all(loadPromises)
        setIsLoaded(true)
      } catch (error) {
        console.warn('Some sounds failed to load:', error)
        setIsLoaded(true)
      }
    }
    
    loadSounds()
  }, [volume])
  
  // Update volume for all sounds
  useEffect(() => {
    Object.values(audioRefs.current).forEach(audio => {
      if (audio.volume !== undefined) {
        audio.volume = isMuted ? 0 : volume
      }
    })
  }, [volume, isMuted])
  
  const playSound = (soundKey, options = {}) => {
    if (!isLoaded || isMuted) return
    
    const audio = audioRefs.current[soundKey]
    if (!audio) {
      console.warn(`Sound not found: ${soundKey}`)
      return
    }
    
    try {
      // Reset audio to beginning
      audio.currentTime = 0
      
      // Apply options
      if (options.volume !== undefined) {
        audio.volume = options.volume * (isMuted ? 0 : volume)
      }
      
      if (options.playbackRate !== undefined) {
        audio.playbackRate = options.playbackRate
      }
      
      // Play sound
      const playPromise = audio.play()
      
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.warn('Sound play failed:', error)
        })
      }
      
      // Handle loop
      if (options.loop) {
        audio.loop = true
      } else {
        audio.loop = false
      }
            // Auto-stop after duration if specified
      if (options.duration) {
        setTimeout(() => {
          audio.pause()
          audio.currentTime = 0
        }, options.duration)
      }
      
    } catch (error) {
      console.warn('Error playing sound:', error)
    }
  }
  
  const stopSound = (soundKey) => {
    const audio = audioRefs.current[soundKey]
    if (audio && audio.pause) {
      audio.pause()
      audio.currentTime = 0
    }
  }
  
  const stopAllSounds = () => {
    Object.values(audioRefs.current).forEach(audio => {
      if (audio.pause) {
        audio.pause()
        audio.currentTime = 0
      }
    })
  }
  
  // Play celebration sounds based on type
  const playCelebrationSounds = (celebrationType, delay = 0) => {
    setTimeout(() => {
      switch (celebrationType) {
        case 'TRADE_SUCCESS':
          playSound('trade_success', { volume: 0.6 })
          break
          
        case 'QUEST_COMPLETE':
          playSound('quest_complete')
          setTimeout(() => playSound('fanfare', { volume: 0.8 }), 500)
          break
          
        case 'PERFECT_QUEST':
          playSound('perfect')
          setTimeout(() => playSound('applause', { volume: 0.7 }), 800)
          break
          
        case 'LEVEL_UP':
          playSound('level_up')
          setTimeout(() => playSound('magical', { volume: 0.5 }), 600)
          break
          
        case 'ACHIEVEMENT_UNLOCK':
          playSound('achievement')
          setTimeout(() => playSound('chime', { volume: 0.6 }), 400)
          break
          
        case 'GAME_COMPLETE':
          playSound('victory')
          setTimeout(() => playSound('fireworks', { volume: 0.8 }), 1000)
          setTimeout(() => playSound('applause', { volume: 0.9 }), 1500)
          break
          
        default:
          playSound('chime')
      }
    }, delay)
  }
  
  // Quick sound effects
  const playPointsSound = (points) => {
    if (points > 200) {
      playSound('coin', { playbackRate: 1.2, volume: 0.7 })
    } else {
      playSound('pop', { volume: 0.5 })
    }
  }
  
  const playUISound = (type) => {
    switch (type) {
      case 'hover':
        playSound('whoosh', { volume: 0.3, playbackRate: 1.5 })
        break
      case 'click':
        playSound('pop', { volume: 0.4 })
        break
      case 'success':
        playSound('chime', { volume: 0.6 })
        break
      case 'error':
        playSound('pop', { volume: 0.3, playbackRate: 0.8 })
        break
    }
  }
  
  const contextValue = {
    playSound,
    stopSound,
    stopAllSounds,
    playCelebrationSounds,
    playPointsSound,
    playUISound,
    isMuted,
    setIsMuted,
    volume,
    setVolume,
    isLoaded
  }
  
  return (
    <SoundContext.Provider value={contextValue}>
      {children}
    </SoundContext.Provider>
  )
}

// Hook to use sound context
export const useSound = () => {
  const context = useContext(SoundContext)
  if (!context) {
    throw new Error('useSound must be used within a SoundManager')
  }
  return context
}

// Sound control component
export const SoundControls = ({ className = '' }) => {
  const { isMuted, setIsMuted, volume, setVolume, isLoaded } = useSound()
  
  if (!isLoaded){
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <div className="text-sm text-gray-500">Loading sounds...</div>
      </div>
    )
  }
  
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <button
        onClick={() => setIsMuted(!isMuted)}
        className={`p-2 rounded-lg transition-colors ${
          isMuted 
            ? 'bg-red-100 text-red-600 hover:bg-red-200' 
            : 'bg-green-100 text-green-600 hover:bg-green-200'
        }`}
        title={isMuted ? 'Unmute sounds' : 'Mute sounds'}
      >
        {isMuted ? '🔇' : '🔊'}
      </button>
      
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">🔉</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="w-20 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          disabled={isMuted}
        />
        <span className="text-sm text-gray-600">🔊</span>
      </div>
      
      <span className="text-xs text-gray-500">
        {Math.round(volume * 100)}%
      </span>
    </div>
  )
}

// Web Audio API fallback for better performance (optional)
export class WebAudioManager {
  constructor() {
    this.audioContext = null
    this.buffers = {}
    this.gainNode = null
    this.isInitialized = false
  }
  
  async initialize() {
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)()
      this.gainNode = this.audioContext.createGain()
      this.gainNode.connect(this.audioContext.destination)
      this.isInitialized = true
    } catch (error) {
      console.warn('Web Audio API not supported:', error)
    }
  }
  
  async loadSound(key, url) {
    if (!this.isInitialized) return
    
    try {
      const response = await fetch(url)
      const arrayBuffer = await response.arrayBuffer()
      const audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer)
      this.buffers[key] = audioBuffer
    } catch (error) {
      console.warn(`Failed to load sound ${key}:`, error)
    }
  }
  
  playSound(key, options = {}) {
    if (!this.isInitialized || !this.buffers[key]) return
    
    const source = this.audioContext.createBufferSource()
    const gainNode = this.audioContext.createGain()
    
    source.buffer = this.buffers[key]
    source.connect(gainNode)
    gainNode.connect(this.gainNode)
    
    // Apply options
    gainNode.gain.value = options.volume || 1
    source.playbackRate.value = options.playbackRate || 1
    
    source.start(0)
    
    // Auto-stop
    if (options.duration) {
      source.stop(this.audioContext.currentTime + options.duration / 1000)
    }
  }
  
  setMasterVolume(volume) {
    if (this.gainNode) {
      this.gainNode.gain.value = volume
    }
  }
}

export default SoundManager
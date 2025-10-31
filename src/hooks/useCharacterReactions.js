import { useState, useEffect, useCallback, useRef } from 'react'

export const useCharacterReactions = ({
  selectedNPC,
  lastTradeResult,
  currentInventory,
  availableNPCs,
  isThinking,
  questIndex
}) => {
  const [currentAnimation, setCurrentAnimation] = useState('idle')
  const [currentMood, setCurrentMood] = useState('neutral')
  const [shouldShowHint, setShouldShowHint] = useState(false)
  const [hintTarget, setHintTarget] = useState(null)
  const [reactionHistory, setReactionHistory] = useState([])
  const animationTimeoutRef = useRef(null) // Changed from useState to useRef

  // RESET CHARACTER STATE WHEN QUEST CHANGES
  useEffect(() => {
    console.log('🔄 Character state reset for quest:', questIndex);
    
    // Clear any existing animation timeout
    if (animationTimeoutRef.current) {
      clearTimeout(animationTimeoutRef.current);
      animationTimeoutRef.current = null;
    }
    
    // Reset all character states
    setCurrentAnimation('idle');
    setCurrentMood('neutral');
    setShouldShowHint(false);
    setHintTarget(null);
    setReactionHistory([]);
    
    console.log('✅ Character state reset complete');
  }, [questIndex]);

  // React to trade results
  useEffect(() => {
    if (lastTradeResult && lastTradeResult.quality) {
      console.log('Character reacting to trade:', lastTradeResult.quality);
      triggerReaction(lastTradeResult.quality);
    }
  }, [lastTradeResult]);

  // Trigger reaction to trade results
const triggerReaction = useCallback((tradeQuality) => {
  console.log('Triggering reaction for:', tradeQuality);
  
  // Clear any existing timeout first
  if (animationTimeoutRef.current) {
    clearTimeout(animationTimeoutRef.current);
  }
  
  let animation = 'idle'
  let mood = 'neutral'
  let duration = 3000 // default
  
  if (tradeQuality === 'excellent' || tradeQuality === 'good') {
    animation = 'excited'
    mood = 'excited'
    duration = 2400 // 3 complete jump cycles
    console.log('Character is jumping with excitement!');
  } else {
    animation = 'happy'
    mood = 'happy'
    duration = 2000 // 3 complete bounce cycles
    console.log('Character giving thumbs up!');
  }
  
  setCurrentAnimation(animation)
  setCurrentMood(mood)
  
  // Record reaction history
  setReactionHistory(prev => [...prev, {
    timestamp: Date.now(),
    tradeQuality,
    animation,
    mood
  }].slice(-10))
  
  // Return to idle after reaction with proper timing
  animationTimeoutRef.current = setTimeout(() => {
    setCurrentAnimation('idle')
    setCurrentMood('neutral')
    animationTimeoutRef.current = null
  }, duration)
}, [])

// Show hints when thinking
useEffect(() => {
  if (isThinking) {
    setShouldShowHint(true)
    setHintTarget({ type: 'npc', name: 'someone' })
    setCurrentAnimation('thinking')
  } else {
    setShouldShowHint(false)
    setHintTarget(null)
  }
}, [isThinking])

// React to NPC selection
useEffect(() => {
  if (selectedNPC) {
    console.log('Character reacting to NPC selection:', selectedNPC.name);
    setCurrentAnimation('thinking')
    setCurrentMood('thinking')
    
    // Clear any existing timeout
    if (animationTimeoutRef.current) {
      clearTimeout(animationTimeoutRef.current);
    }
    
    animationTimeoutRef.current = setTimeout(() => {
      setCurrentAnimation('idle')
      setCurrentMood('neutral')
      animationTimeoutRef.current = null
    }, 1800) // Slightly shorter for thinking animation
  }
}, [selectedNPC])

// Cleanup on unmount
useEffect(() => {
  return () => {
    if (animationTimeoutRef.current) {
      clearTimeout(animationTimeoutRef.current);
    }
  };
}, []);

  return {
    currentAnimation,
    currentMood,
    shouldShowHint,
    hintTarget,
    triggerReaction,
    reactionHistory
  }
}

export default useCharacterReactions
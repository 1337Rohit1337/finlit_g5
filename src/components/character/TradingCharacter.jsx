import React, { useRef, useEffect, useState } from 'react'
import CharacterModel from './CharacterModel'
import { useCharacterReactions } from '../../hooks/useCharacterReactions'

const TradingCharacter = ({ 
  selectedNPC = null,
  lastTradeResult = null,
  currentInventory = {},
  availableNPCs = [],
  isThinking = false,
  questIndex = 0,
}) => {
  // Default character data - you can customize this
  const [character] = useState({
    skinTone: '#FDBCB4',
    hairColor: '#8B4513',
    eyeColor: '#4169E1',
    hairStyle: 'short',
    faceType: 'round',
    bodyType: 'medium'
  });

  const [equippedItems] = useState({
    shirt: 'basic-tshirt',
    pants: 'basic-jeans',
    shoes: 'basic-sneakers',
    hat: null
  });

  const [accessories, setAccessories] = useState({});

  const {
    currentAnimation,
    currentMood,
    shouldShowHint,
    hintTarget,
    triggerReaction
  } = useCharacterReactions({
    selectedNPC,
    lastTradeResult,
    currentInventory,
    availableNPCs,
    isThinking,
    questIndex,
  });

  // Update accessories based on progress
  useEffect(() => {
    const completedQuests = parseInt(localStorage.getItem('completedQuests') || '0');
    
    setAccessories({
      glasses: completedQuests > 1,
      lensType: completedQuests > 4 ? 'sunglasses' : 'regular',
      glassesColor: completedQuests > 4 ? '#2F2F2F' : '#4169E1',
      earrings: completedQuests > 2,
      earringColor: '#FFD700',
      necklace: completedQuests > 3,
      necklaceColor: '#C0C0C0',
      watch: completedQuests > 5,
      watchColor: '#2F2F2F'
    });
  }, []);

  // Trigger reactions based on trade results
  useEffect(() => {
    if (lastTradeResult) {
      triggerReaction(lastTradeResult.quality);
    }
  }, [lastTradeResult, triggerReaction]);

  return (
    <div className="relative w-full h-80 bg-gradient-to-b from-blue-100 to-green-100 rounded-lg overflow-hidden border-2 border-blue-200">
      {/* Character Display - Single Canvas */}
      <CharacterModel
        character={character}
        equippedItems={equippedItems}
        accessories={accessories}
        animationState={currentAnimation}
        enableControls={false}
        cameraPosition={[0, 1.8, 2.5]}
        size={{ width: '100%', height: 320 }}
      />
      
      {/* Character Status Overlay */}
      <div className="absolute bottom-2 left-2 bg-white bg-opacity-90 rounded-lg p-2">
        <div className="flex items-center gap-2">
          <div className="text-sm font-medium">
            {getMoodEmoji(currentMood)} {getMoodText(currentMood)}
          </div>
        </div>
      </div>
      
      {/* Hint Bubble */}
      {shouldShowHint && hintTarget && (
        <div className="absolute top-2 right-2 bg-yellow-100 border border-yellow-300 rounded-lg p-2 max-w-32">
          <div className="text-xs text-yellow-800">
            💡 {getHintText(hintTarget)}
          </div>
        </div>
      )}

      {/* Animation State Indicator */}
{/* Animation State Indicator */}
    <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium shadow-lg border border-white/20">
      {currentAnimation === 'excited' && <span className="text-yellow-500">🎉 Amazing Trade!</span>}
      {currentAnimation === 'happy' && <span className="text-green-500">👍 Nice Work!</span>}
      {currentAnimation === 'thinking' && <span className="text-blue-500">💭 Thinking</span>}
      {currentAnimation === 'idle' && <span className="text-gray-500">😌 Ready</span>}
    </div>
    </div>
  )
}

// Helper functions
const getMoodEmoji = (mood) => {
  const moodEmojis = {
    excited: '🎉', // For jumping
    happy: '👍',   // For thumbs up
    thinking: '🤔',
    neutral: '😐'
  }
  return moodEmojis[mood] || '😐'
}

const getMoodText = (mood) => {
  const moodTexts = {
    excited: 'Excellent!', // For jumping
    happy: 'Good job!',    // For thumbs up
    thinking: 'Thinking...',
    neutral: 'Ready'
  }
  return moodTexts[mood] || 'Ready'
}

const getHintText = (target) => {
  if (target && target.type === 'npc') {
    return `Try ${target.name}!`
  }
  if (target && target.type === 'trade') {
    return 'Good deal here!'
  }
  return 'Look here!'
}

export default TradingCharacter
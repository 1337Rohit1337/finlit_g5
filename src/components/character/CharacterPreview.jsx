import React from 'react'
import CharacterModel from './CharacterModel'

const CharacterPreview = ({ 
  character, 
  equippedItems, 
  accessories = {},
  animationState = 'idle',
  size = { width: 200, height: 250 },
  showControls = false 
}) => {
  return (
    <div className="character-preview bg-gradient-to-b from-blue-100 to-blue-50 rounded-lg border-2 border-blue-200 overflow-hidden">
      <CharacterModel
        character={character}
        equippedItems={equippedItems}
        animationState={animationState}
        accessories={accessories}
        enableControls={showControls}
        cameraPosition={[0, 1, 2.5]}
        size={size}
      />
      
      {/* Character info overlay */}
      <div className="p-2 bg-white bg-opacity-90">
        <div className="text-xs text-gray-600 space-y-1">
          <div className="flex justify-between">
            <span>Shirt:</span>
            <span className="font-medium">{getItemDisplayName(equippedItems.shirt)}</span>
          </div>
          <div className="flex justify-between">
            <span>Pants:</span>
            <span className="font-medium">{getItemDisplayName(equippedItems.pants)}</span>
          </div>
          {equippedItems.hat && (
            <div className="flex justify-between">
              <span>Hat:</span>
              <span className="font-medium">{getItemDisplayName(equippedItems.hat)}</span>
            </div>
          )}

          {accessories.glasses && (
            <div className="flex justify-between">
              <span>Glasses:</span>
              <span className="font-medium">👓</span>
            </div>
          )}
          {accessories.earrings && (
            <div className="flex justify-between">
              <span>Earrings:</span>
              <span className="font-medium">💎</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Helper function to get display names
const getItemDisplayName = (itemId) => {
  const displayNames = {
    'basic-tshirt': 'Basic T-Shirt',
    'basic-jeans': 'Basic Jeans',
    'basic-sneakers': 'Basic Sneakers',
    'polo': 'Polo Shirt',
    'hoodie': 'Hoodie',
    'suit-jacket': 'Suit Jacket',
    'royal-robe': 'Royal Robe',
    'shorts': 'Shorts',
    'khakis': 'Khakis',
    'suit-pants': 'Suit Pants',
    'royal-pants': 'Royal Pants',
    'sandals': 'Sandals',
    'boots': 'Boots',
    'dress-shoes': 'Dress Shoes',
    'golden-boots': 'Golden Boots',
    'cap': 'Baseball Cap',
    'beanie': 'Beanie',
    'fedora': 'Fedora',
    'crown': 'Golden Crown'
  }
  return displayNames[itemId] || itemId
}

export default CharacterPreview
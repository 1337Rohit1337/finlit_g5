import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCharacter } from './CharacterContext'
import CharacterPreview from './CharacterPreview'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const UpgradeShop = ({ onClose }) => {
  const { 
    points, 
    shopItems, 
    inventory, 
    equippedItems, 
    character,
    purchaseItem, 
    equipItem,
    canPurchaseItem 
  } = useCharacter()
  
  const [selectedCategory, setSelectedCategory] = useState('shirts')
  const [previewItem, setPreviewItem] = useState(null)
  const [showPurchaseEffect, setShowPurchaseEffect] = useState(false)
  
  const categories = [
    { id: 'shirts', name: 'Shirts', icon: '👕' },
    { id: 'pants', name: 'Pants', icon: '👖' },
    { id: 'hats', name: 'Hats', icon: '🎩' },
    { id: 'shoes', name: 'Shoes', icon: '👟' }
  ]

  const tierColors = {
    common: 'from-gray-100 to-gray-50 border-gray-300',
    rare: 'from-blue-100 to-blue-50 border-blue-300',
    epic: 'from-purple-100 to-purple-50 border-purple-300',
    legendary: 'from-yellow-100 to-yellow-50 border-yellow-300'
  }

  const tierTextColors = {
    common: 'text-gray-700',
    rare: 'text-blue-700',
    epic: 'text-purple-700',
    legendary: 'text-yellow-700'
  }

  const handlePurchase = (category, item) => {
    if (canPurchaseItem(item)) {
      purchaseItem(category, item)
      setShowPurchaseEffect(true)
      setTimeout(() => setShowPurchaseEffect(false), 1000)
      
      // Auto-equip if it's the first item of this type
      const categoryKey = category.slice(0, -1) // Remove 's' from category
      if (!equippedItems[categoryKey] || equippedItems[categoryKey] === null) {
        equipItem(categoryKey, item.id)
      }
    }
  }

  const handleEquip = (category, itemId) => {
    const categoryKey = category.slice(0, -1)
    equipItem(categoryKey, itemId)
  }

  const getPreviewEquippedItems = () => {
    if (!previewItem) return equippedItems
    
    const categoryKey = selectedCategory.slice(0, -1)
    return {
      ...equippedItems,
      [categoryKey]: previewItem.id
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-bold">Upgrade Shop</h2>
              <p className="text-purple-100">Customize your character with new items!</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">💰 {points} Points</div>
              <Button 
                onClick={onClose}
                variant="outline"
                className="mt-2 bg-white text-purple-600 hover:bg-purple-50"
              >
                Close Shop
              </Button>
            </div>
          </div>
        </div>

        <div className="flex h-[calc(90vh-120px)]">
          {/* Categories Sidebar */}
          <div className="w-48 bg-gray-50 p-4 border-r">
            <h3 className="font-bold text-gray-700 mb-4">Categories</h3>
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => {
                  setSelectedCategory(category.id)
                  setPreviewItem(null)
                }}
                className={`w-full text-left p-3 rounded-lg mb-2 transition-colors ${
                  selectedCategory === category.id 
                    ? 'bg-purple-100 text-purple-700 border-2 border-purple-300' 
                    : 'hover:bg-gray-100'
                }`}
              >
                <span className="text-xl mr-2">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>

          {/* Items Grid */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {shopItems[selectedCategory]?.map(item => {
                const isOwned = inventory.includes(item.id)
                const isEquipped = equippedItems[selectedCategory.slice(0, -1)] === item.id
                
                return (
                  <Card 
                    key={item.id}
                    className={`relative overflow-hidden transition-all duration-300 hover:scale-105 bg-gradient-to-br ${tierColors[item.tier]} border-2`}
                    onMouseEnter={() => setPreviewItem(item)}
                    onMouseLeave={() => setPreviewItem(null)}
                  >
                    <CardContent className="p-4">
                      {/* Tier badge */}
                      <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-bold ${tierTextColors[item.tier]} bg-white bg-opacity-80`}>
                        {item.tier.toUpperCase()}
                      </div>
                      
                      {/* Item preview icon */}
                      <div className="w-16 h-16 mx-auto mb-3 bg-white rounded-lg flex items-center justify-center text-3xl">
                        {categories.find(c => c.id === selectedCategory)?.icon}
                      </div>
                      
                      <h4 className="font-bold text-center mb-2">{item.name}</h4>
                      <p className="text-center text-2xl font-bold text-green-600 mb-3">
                        💰 {item.price}
                      </p>
                      
                      {isOwned ? (
                        <div className="space-y-2">
                          <div className="text-center text-green-600 font-medium">✓ Owned</div>
                          {isEquipped ? (
                            <div className="text-center text-blue-600 font-medium">👤 Equipped</div>
                          ) : (
                            <Button 
                              onClick={() => handleEquip(selectedCategory, item.id)}
                              className="w-full bg-blue-600 hover:bg-blue-700"
                            >
                              Equip
                            </Button>
                          )}
                        </div>
                      ) : (
                        <Button 
                          onClick={() => handlePurchase(selectedCategory, item)}
                          disabled={!canPurchaseItem(item)}
                          className={`w-full ${
                            canPurchaseItem(item) 
                              ? 'bg-green-600 hover:bg-green-700' 
                              : 'bg-gray-400 cursor-not-allowed'
                          }`}
                        >
                          {canPurchaseItem(item) ? 'Buy Now' : 'Not Enough Points'}
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Character Preview */}
          <div className="w-80 bg-gray-50 p-6 border-l">
            <h3 className="font-bold text-gray-700 mb-4 text-center">Preview</h3>
            <div className="flex justify-center">
              <CharacterPreview
                character={character}
                equippedItems={getPreviewEquippedItems()}
                animationState={previewItem ? 'celebrate' : 'idle'}
                size={{ width: 250, height: 300 }}
                showControls={true}
              />
            </div>
            
            {previewItem && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-3 bg-white rounded-lg border"
              >
                <h4 className="font-bold">{previewItem.name}</h4>
                <p className="text-sm text-gray-600">Tier: {previewItem.tier}</p>
                <p className="text-lg font-bold text-green-600">💰 {previewItem.price} Points</p>
              </motion.div>
            )}
          </div>
        </div>

        {/* Purchase Effect */}
        <AnimatePresence>
          {showPurchaseEffect && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="fixed inset-0 flex items-center justify-center pointer-events-none z-60"
            >
              <div className="text-6xl">🎉</div>
              <div className="text-4xl font-bold text-green-600 ml-4">Purchase Successful!</div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

export default UpgradeShop
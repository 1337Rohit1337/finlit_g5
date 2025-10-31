import React, { createContext, useContext } from 'react'
import useCharacterStore from '../../store/characterStore'

const CharacterContext = createContext()

export const CharacterProvider = ({ children }) => {
  const characterStore = useCharacterStore()

  const contextValue = {
    ...characterStore,
    
    // Helper functions
    canPurchaseItem: (item) => {
      return characterStore.points >= item.price && 
             !characterStore.inventory.includes(item.id)
    },

    getEquippedItemName: (category) => {
      const itemId = characterStore.equippedItems[category]
      if (!itemId) return null
      
      const categoryItems = characterStore.shopItems[category + 's'] || []
      const item = categoryItems.find(item => item.id === itemId)
      return item ? item.name : itemId
    },

    getTotalItemsOwned: () => {
      return characterStore.inventory.length
    },

    getItemsByTier: (tier) => {
      const allItems = []
      Object.values(characterStore.shopItems).forEach(category => {
        allItems.push(...category.filter(item => item.tier === tier))
      })
      return allItems
    }
  }

  return (
    <CharacterContext.Provider value={contextValue}>
      {children}
    </CharacterContext.Provider>
  )
}

export const useCharacter = () => {
  const context = useContext(CharacterContext)
  if (!context) {
    throw new Error('useCharacter must be used within a CharacterProvider')
  }
  return context
}
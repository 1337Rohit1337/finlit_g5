import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useCharacterStore = create(
  persist(
    (set, get) => ({
      // Character appearance
      character: {
        skinTone: '#FDBCB4',
        hairColor: '#8B4513',
        eyeColor: '#4A4A4A',
        hairStyle: 'short',
        faceType: 'round',
        bodyType: 'medium'
      },

      // Currently equipped items
      equippedItems: {
        hat: null,
        shirt: 'basic-tshirt',
        pants: 'basic-jeans',
        shoes: 'basic-sneakers',
        accessories: []
      },

    accessories: {
      glasses: false,
      glassesColor: '#2F2F2F',
      lensType: 'clear',
      earrings: false,
      earringColor: '#FFD700',
      necklace: false,
      necklaceColor: '#C0C0C0',
      watch: false,
      watchColor: '#2F2F2F',
      watchBand: '#8B4513',
      hairAccessory: null,
      hairAccessoryColor: '#ff69b407',
      facialHair: null,
      facialHairColor: '#8B4513'
    },

      // Available items in inventory
      inventory: [
        'basic-tshirt',
        'basic-jeans', 
        'basic-sneakers'
      ],

      // Game currency
      points: 0,

      // Available items in shop
      shopItems: {
        hats: [
          { id: 'cap', name: 'Baseball Cap', price: 50, tier: 'common' },
          { id: 'beanie', name: 'Beanie', price: 75, tier: 'common' },
          { id: 'fedora', name: 'Fedora', price: 150, tier: 'rare' },
          { id: 'crown', name: 'Golden Crown', price: 500, tier: 'legendary' }
        ],
        shirts: [
          { id: 'polo', name: 'Polo Shirt', price: 100, tier: 'common' },
          { id: 'hoodie', name: 'Hoodie', price: 125, tier: 'common' },
          { id: 'suit-jacket', name: 'Suit Jacket', price: 300, tier: 'epic' },
          { id: 'royal-robe', name: 'Royal Robe', price: 750, tier: 'legendary' }
        ],
        pants: [
          { id: 'shorts', name: 'Shorts', price: 60, tier: 'common' },
          { id: 'khakis', name: 'Khakis', price: 90, tier: 'common' },
          { id: 'suit-pants', name: 'Suit Pants', price: 200, tier: 'rare' },
          { id: 'royal-pants', name: 'Royal Pants', price: 400, tier: 'epic' }
        ],
        shoes: [
          { id: 'sandals', name: 'Sandals', price: 40, tier: 'common' },
          { id: 'boots', name: 'Boots', price: 120, tier: 'common' },
          { id: 'dress-shoes', name: 'Dress Shoes', price: 180, tier: 'rare' },
          { id: 'golden-boots', name: 'Golden Boots', price: 600, tier: 'legendary' }
        ]
      },

      // Actions
      updateCharacter: (updates) => set((state) => ({
        character: { ...state.character, ...updates }
      })),

      updateAccessories: (updates) => set((state) => ({
  accessories: { ...state.accessories, ...updates }
})),

      equipItem: (category, itemId) => set((state) => ({
        equippedItems: { ...state.equippedItems, [category]: itemId }
      })),

      addPoints: (amount) => set((state) => ({
        points: state.points + amount
      })),

      purchaseItem: (category, item) => set((state) => {
        if (state.points >= item.price && !state.inventory.includes(item.id)) {
          return {
            points: state.points - item.price,
            inventory: [...state.inventory, item.id]
          }
        }
        return state
      }),

      resetCharacter: () => set({
        character: {
          skinTone: '#FDBCB4',
          hairColor: '#8B4513',
          eyeColor: '#4A4A4A',
          hairStyle: 'short',
          faceType: 'round',
          bodyType: 'medium'
        },
        equippedItems: {
          hat: null,
          shirt: 'basic-tshirt',
          pants: 'basic-jeans',
          shoes: 'basic-sneakers',
          accessories: []
        },
        inventory: ['basic-tshirt', 'basic-jeans', 'basic-sneakers'],
        points: 0
      })
    }),
    {
      name: 'character-storage'
    }
  )
)

export default useCharacterStore
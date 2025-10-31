import { useCallback } from 'react'
import useCharacterStore from '../store/characterStore'

export const useCharacterOperations = () => {
  const store = useCharacterStore()

  const saveCharacterToLocal = useCallback(() => {
    const characterData = {
      character: store.character,
      equippedItems: store.equippedItems,
      inventory: store.inventory,
      points: store.points,
    
    }
    localStorage.setItem('savedCharacter', JSON.stringify(characterData))
  }, [store])

  const loadCharacterFromLocal = useCallback(() => {
    const saved = localStorage.getItem('savedCharacter')
    if (saved) {
      const data = JSON.parse(saved)
      store.updateCharacter(data.character)
      Object.keys(data.equippedItems).forEach(category => {
        store.equipItem(category, data.equippedItems[category])
      })
      // Note: inventory and points are handled by zustand persist
    }
  }, [store])

  const validateCharacterData = useCallback((characterData) => {
    const required = ['skinTone', 'hairColor', 'eyeColor', 'hairStyle']
    return required.every(field => characterData[field])
  }, [])

  const getCharacterPreset = useCallback((presetName) => {
    const presets = {
      casual: {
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
        }
      },
      formal: {
        character: {
          skinTone: '#F5DEB3',
          hairColor: '#2F1B14',
          eyeColor: '#654321',
          hairStyle: 'slicked',
          faceType: 'oval',
          bodyType: 'tall'
        },
        equippedItems: {
          hat: null,
          shirt: 'suit-jacket',
          pants: 'suit-pants',
          shoes: 'dress-shoes',
          accessories: []
        }
      }
    }
    return presets[presetName] || presets.casual
  }, [])

  return {
    saveCharacterToLocal,
    loadCharacterFromLocal,
    validateCharacterData,
    getCharacterPreset,
    ...store
  }
}
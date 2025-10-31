import { useState, useEffect, useRef, useCallback } from 'react'
import { createHeadGeometry, createBodyGeometry, createLegsGeometry } from '../utils/characterGeometry'
import { createShirtGeometry, createPantsGeometry, createShoesGeometry, createHatGeometry } from '../utils/clothingGeometry'

export const useModelLoader = () => {
  const [loadingState, setLoadingState] = useState({
    isLoading: false,
    progress: 0,
    error: null
  })
  
  const geometryCache = useRef(new Map())
  const materialCache = useRef(new Map())

  // Cache key generator
  const generateCacheKey = (type, config) => {
    return `${type}_${JSON.stringify(config)}`
  }

  // Load and cache character geometry
  const loadCharacterGeometry = useCallback(async (character, equippedItems) => {
    setLoadingState({ isLoading: true, progress: 0, error: null })
    
    try {
      const geometries = {
        head: [],
        body: [],
        legs: [],
        clothing: []
      }

      // Load head geometry
      const headKey = generateCacheKey('head', character)
      if (geometryCache.current.has(headKey)) {
        geometries.head = geometryCache.current.get(headKey)
      } else {
        geometries.head = createHeadGeometry(character)
        geometryCache.current.set(headKey, geometries.head)
      }
      setLoadingState(prev => ({ ...prev, progress: 25 }))

      // Load body geometry
      const bodyKey = generateCacheKey('body', character)
      if (geometryCache.current.has(bodyKey)) {
        geometries.body = geometryCache.current.get(bodyKey)
      } else {
        geometries.body = createBodyGeometry(character)
        geometryCache.current.set(bodyKey, geometries.body)
      }
      setLoadingState(prev => ({ ...prev, progress: 50 }))

      // Load legs geometry
      const legsKey = generateCacheKey('legs', character)
      if (geometryCache.current.has(legsKey)) {
        geometries.legs = geometryCache.current.get(legsKey)
      } else {
        geometries.legs = createLegsGeometry(character)
        geometryCache.current.set(legsKey, geometries.legs)
      }
      setLoadingState(prev => ({ ...prev, progress: 75 }))

      // Load clothing geometry
      const clothingKey = generateCacheKey('clothing', equippedItems)
      if (geometryCache.current.has(clothingKey)) {
        geometries.clothing = geometryCache.current.get(clothingKey)
      } else {
        const clothingGeometries = []
        
        if (equippedItems.shirt) {
          clothingGeometries.push(...createShirtGeometry(equippedItems.shirt, character))
        }
        if (equippedItems.pants) {
          clothingGeometries.push(...createPantsGeometry(equippedItems.pants, character))
        }
        if (equippedItems.shoes) {
          clothingGeometries.push(...createShoesGeometry(equippedItems.shoes, character))
        }
        if (equippedItems.hat) {
          clothingGeometries.push(...createHatGeometry(equippedItems.hat, character))
        }
        
        geometries.clothing = clothingGeometries
        geometryCache.current.set(clothingKey, clothingGeometries)
      }

      setLoadingState({ isLoading: false, progress: 100, error: null })
      return geometries

    } catch (error) {
      setLoadingState({ isLoading: false, progress: 0, error: error.message })
      throw error
    }
  }, [])

  // Preload common geometries
  const preloadGeometries = useCallback(async () => {
    const commonCharacters = [
      {
        skinTone: '#FDBCB4',
        hairColor: '#8B4513',
        eyeColor: '#4A4A4A',
        hairStyle: 'short',
        faceType: 'round',
        bodyType: 'medium'
      }
    ]

    const commonItems = [
      { shirt: 'basic-tshirt', pants: 'basic-jeans', shoes: 'basic-sneakers', hat: null }
    ]

    for (const character of commonCharacters) {
      for (const items of commonItems) {
        await loadCharacterGeometry(character, items)
      }
    }
  }, [loadCharacterGeometry])

  // Clear cache
  const clearCache = useCallback(() => {
    geometryCache.current.clear()
    materialCache.current.clear()
  }, [])

  // Get cache stats
  const getCacheStats = useCallback(() => {
    return {
      geometryCount: geometryCache.current.size,
      materialCount: materialCache.current.size,
      memoryUsage: `${Math.round(geometryCache.current.size * 0.1)}MB (estimated)`
    }
  }, [])

  return {
    loadCharacterGeometry,
    preloadGeometries,
    clearCache,
    getCacheStats,
    loadingState,
    isLoading: loadingState.isLoading,
    progress: loadingState.progress,
    error: loadingState.error
  }
}

// Hook for managing individual clothing items
export const useClothingLoader = () => {
  const [loadedItems, setLoadedItems] = useState(new Set())
  const clothingCache = useRef(new Map())

  const loadClothingItem = useCallback(async (itemType, itemId, character) => {
    const cacheKey = `${itemType}_${itemId}_${character.bodyType}`
    
    if (clothingCache.current.has(cacheKey)) {
      return clothingCache.current.get(cacheKey)
    }

    let geometry
    switch (itemType) {
      case 'shirt':
        geometry = createShirtGeometry(itemId, character)
        break
      case 'pants':
                geometry = createPantsGeometry(itemId, character)
        break
      case 'shoes':
        geometry = createShoesGeometry(itemId, character)
        break
      case 'hat':
        geometry = createHatGeometry(itemId, character)
        break
      default:
        throw new Error(`Unknown item type: ${itemType}`)
    }

    clothingCache.current.set(cacheKey, geometry)
    setLoadedItems(prev => new Set([...prev, `${itemType}_${itemId}`]))
    
    return geometry
  }, [])

  const isItemLoaded = useCallback((itemType, itemId) => {
    return loadedItems.has(`${itemType}_${itemId}`)
  }, [loadedItems])

  const preloadClothingSet = useCallback(async (items, character) => {
    const promises = []
    
    if (items.shirt) promises.push(loadClothingItem('shirt', items.shirt, character))
    if (items.pants) promises.push(loadClothingItem('pants', items.pants, character))
    if (items.shoes) promises.push(loadClothingItem('shoes', items.shoes, character))
    if (items.hat) promises.push(loadClothingItem('hat', items.hat, character))
    
    return Promise.all(promises)
  }, [loadClothingItem])

  return {
    loadClothingItem,
    isItemLoaded,
    preloadClothingSet,
    loadedItems: Array.from(loadedItems),
    cacheSize: clothingCache.current.size
  }
}

// Hook for performance monitoring
export const usePerformanceMonitor = () => {
  const [metrics, setMetrics] = useState({
    frameRate: 0,
    renderTime: 0,
    geometryCount: 0,
    triangleCount: 0
  })

  const frameCount = useRef(0)
  const lastTime = useRef(performance.now())

  const updateMetrics = useCallback((renderer, scene) => {
    frameCount.current++
    const currentTime = performance.now()
    
    if (currentTime - lastTime.current >= 1000) {
      const fps = Math.round((frameCount.current * 1000) / (currentTime - lastTime.current))
      
      // Count geometries and triangles
      let geometryCount = 0
      let triangleCount = 0
      
      scene.traverse((object) => {
        if (object.geometry) {
          geometryCount++
          if (object.geometry.index) {
            triangleCount += object.geometry.index.count / 3
          } else if (object.geometry.attributes.position) {
            triangleCount += object.geometry.attributes.position.count / 3
          }
        }
      })

      setMetrics({
        frameRate: fps,
        renderTime: renderer.info.render.frame,
        geometryCount,
        triangleCount: Math.round(triangleCount)
      })

      frameCount.current = 0
      lastTime.current = currentTime
    }
  }, [])

  return {
    metrics,
    updateMetrics
  }
}
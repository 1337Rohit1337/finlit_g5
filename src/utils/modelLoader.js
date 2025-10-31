import * as THREE from 'three'

// Geometry optimization utilities
export const geometryOptimizer = {
  // Merge multiple geometries into one for better performance
  mergeGeometries: (geometries) => {
    if (geometries.length === 0) return null
    if (geometries.length === 1) return geometries[0]

    const mergedGeometry = new THREE.BufferGeometry()
    const positions = []
    const normals = []
    const uvs = []
    const indices = []
    
    let indexOffset = 0

    geometries.forEach(geometry => {
      const positionAttribute = geometry.attributes.position
      const normalAttribute = geometry.attributes.normal
      const uvAttribute = geometry.attributes.uv
      const indexAttribute = geometry.index

      if (positionAttribute) {
        positions.push(...positionAttribute.array)
      }
      if (normalAttribute) {
        normals.push(...normalAttribute.array)
      }
      if (uvAttribute) {
        uvs.push(...uvAttribute.array)
      }
      if (indexAttribute) {
        const indexArray = Array.from(indexAttribute.array)
        indices.push(...indexArray.map(index => index + indexOffset))
        indexOffset += positionAttribute.count
      }
    })

    mergedGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    if (normals.length > 0) {
      mergedGeometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3))
    }
    if (uvs.length > 0) {
      mergedGeometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
    }
    if (indices.length > 0) {
      mergedGeometry.setIndex(indices)
    }

    mergedGeometry.computeBoundingSphere()
    return mergedGeometry
  },

  // Optimize geometry for better performance
  optimizeGeometry: (geometry) => {
    // Remove duplicate vertices
    geometry.mergeVertices()
    
    // Compute normals if missing
    if (!geometry.attributes.normal) {
      geometry.computeVertexNormals()
    }
    
    // Compute bounding sphere for frustum culling
    geometry.computeBoundingSphere()
    
    return geometry
  },

  // Create LOD (Level of Detail) versions
  createLOD: (geometry, levels = [1, 0.5, 0.25]) => {
    const lodGeometries = []
    
    levels.forEach(level => {
      const lodGeometry = geometry.clone()
      
      if (level < 1) {
        // Simplify geometry for lower LOD levels
        const simplifiedGeometry = this.simplifyGeometry(lodGeometry, level)
        lodGeometries.push(simplifiedGeometry)
      } else {
        lodGeometries.push(lodGeometry)
      }
    })
    
    return lodGeometries
  },

  // Simple geometry simplification
  simplifyGeometry: (geometry, factor) => {
    // Basic simplification by reducing vertex count
    const positionAttribute = geometry.attributes.position
    const originalCount = positionAttribute.count
    const newCount = Math.floor(originalCount * factor)
    
    if (newCount >= originalCount) return geometry
    
    const newPositions = new Float32Array(newCount * 3)
    const step = originalCount / newCount
    
    for (let i = 0; i < newCount; i++) {
      const sourceIndex = Math.floor(i * step) * 3
      newPositions[i * 3] = positionAttribute.array[sourceIndex]
      newPositions[i * 3 + 1] = positionAttribute.array[sourceIndex + 1]
      newPositions[i * 3 + 2] = positionAttribute.array[sourceIndex + 2]
    }
    
    const simplifiedGeometry = new THREE.BufferGeometry()
    simplifiedGeometry.setAttribute('position', new THREE.BufferAttribute(newPositions, 3))
    simplifiedGeometry.computeVertexNormals()
    
    return simplifiedGeometry
  }
}

// Material management utilities
export const materialManager = {
  // Material cache
  cache: new Map(),

  // Get or create material
  getMaterial: (config) => {
    const key = JSON.stringify(config)
    
    if (materialManager.cache.has(key)) {
      return materialManager.cache.get(key)
    }

    const material = new THREE.MeshStandardMaterial(config)
    materialManager.cache.set(key, material)
    return material
  },

  // Create optimized materials for character parts
  createCharacterMaterials: () => {
    return {
      skin: materialManager.getMaterial({
        color: '#FDBCB4',
        roughness: 0.8,
        metalness: 0.1
      }),
      hair: materialManager.getMaterial({
        color: '#8B4513',
        roughness: 0.9,
        metalness: 0.0
      }),
      clothing: materialManager.getMaterial({
        color: '#4A90E2',
        roughness: 0.7,
        metalness: 0.0
      }),
      metal: materialManager.getMaterial({
        color: '#C0C0C0',
        roughness: 0.2,
        metalness: 0.8
      }),
      gold: materialManager.getMaterial({
        color: '#FFD700',
        roughness: 0.1,
        metalness: 0.9
      })
    }
  },

  // Clear material cache
  clearCache: () => {
    materialManager.cache.forEach(material => {
      material.dispose()
    })
    materialManager.cache.clear()
  },

  // Get cache stats
  getCacheStats: () => {
    return {
      count: materialManager.cache.size,
      materials: Array.from(materialManager.cache.keys())
    }
  }
}

// Asset preloader
export const assetPreloader = {
  // Preload common geometries
  preloadGeometries: async () => {
    const geometries = {
      sphere: new THREE.SphereGeometry(1, 16, 16),
      box: new THREE.BoxGeometry(1, 1, 1),
      cylinder: new THREE.CylinderGeometry(1, 1, 1, 16),
      cone: new THREE.ConeGeometry(1, 1, 8),
      torus: new THREE.TorusGeometry(1, 0.3, 8, 16)
    }

    // Optimize all geometries
    Object.values(geometries).forEach(geometry => {
      geometryOptimizer.optimizeGeometry(geometry)
    })

    return geometries
  },

  // Preload materials
  preloadMaterials: () => {
    return materialManager.createCharacterMaterials()
  }
}

// Performance utilities
export const performanceUtils = {
  // Monitor render performance
  createPerformanceMonitor: () => {
    let frameCount = 0
    let lastTime = performance.now()
    let fps = 0

    return {
      update: () => {
        frameCount++
        const currentTime = performance.now()
        
        if (currentTime - lastTime >= 1000) {
          fps = Math.round((frameCount * 1000) / (currentTime - lastTime))
          frameCount = 0
          lastTime = currentTime
        }
        
        return fps
      },
      getFPS: () => fps
    }
  },

  // Memory usage tracker
  getMemoryUsage: () => {
    if (performance.memory) {
      return {
        used: Math.round(performance.memory.usedJSHeapSize / 1048576),
        total: Math.round(performance.memory.totalJSHeapSize / 1048576),
        limit: Math.round(performance.memory.jsHeapSizeLimit / 1048576)
      }
    }
    return null
  },

  // Cleanup utilities
  disposeObject: (object) => {
    if (object.geometry) {
      object.geometry.dispose()
    }
    if (object.material) {
      if (Array.isArray(object.material)) {
        object.material.forEach(material => material.dispose())
      } else {
        object.material.dispose()
      }
    }
    if (object.texture) {
      object.texture.dispose()
    }
  },

  // Scene cleanup
  cleanupScene: (scene) => {
    scene.traverse((object) => {
      performanceUtils.disposeObject(object)
    })
    
    // Clear caches
    materialManager.clearCache()
  }
}

// Export all utilities
export default {
  geometryOptimizer,
  materialManager,
  assetPreloader,
  performanceUtils
}
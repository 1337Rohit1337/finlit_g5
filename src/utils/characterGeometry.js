import * as THREE from 'three'
import { BODY_PROPORTIONS, HAIR_STYLES, FACE_FEATURES, BODY_TYPE_MODIFIERS } from '../constants/characterConstants'

export const createHeadGeometry = (character) => {
  const geometries = []
  
  // Main head
  const headGeometry = new THREE.SphereGeometry(
    BODY_PROPORTIONS.head.radius, 
    16, 
    16
  )
  geometries.push({
    geometry: headGeometry,
    material: new THREE.MeshStandardMaterial({ color: character.skinTone }),
    position: BODY_PROPORTIONS.head.position
  })
  
  // Hair
  if (character.hairStyle && character.hairStyle !== 'bald') {
    const hairStyle = HAIR_STYLES[character.hairStyle]
    let hairGeometry
    
    switch (hairStyle.type) {
      case 'sphere':
        hairGeometry = new THREE.SphereGeometry(hairStyle.radius, 16, 16)
        break
      case 'box':
        hairGeometry = new THREE.BoxGeometry(...hairStyle.size)
        break
      case 'cone':
        hairGeometry = new THREE.ConeGeometry(
          hairStyle.radiusBottom, 
          hairStyle.height, 
          8
        )
        break
      default:
        hairGeometry = new THREE.SphereGeometry(hairStyle.radius, 16, 16)
    }
    
    geometries.push({
      geometry: hairGeometry,
      material: new THREE.MeshStandardMaterial({ color: character.hairColor }),
      position: hairStyle.position,
      scale: hairStyle.scale || [1, 1, 1]
    })
  }
  
  // Eyes
  const eyeGeometry = new THREE.SphereGeometry(0.02, 8, 8)
  geometries.push(
    {
      geometry: eyeGeometry,
      material: new THREE.MeshStandardMaterial({ color: character.eyeColor }),
      position: [-0.05, 1.65, 0.12]
    },
    {
      geometry: eyeGeometry,
      material: new THREE.MeshStandardMaterial({ color: character.eyeColor }),
      position: [0.05, 1.65, 0.12]
    }
  )
  
  // Nose
  const noseGeometry = new THREE.BoxGeometry(...FACE_FEATURES.nose.size)
  geometries.push({
    geometry: noseGeometry,
    material: new THREE.MeshStandardMaterial({ color: character.skinTone }),
    position: FACE_FEATURES.nose.position
  })
  
  // Mouth
  const mouthGeometry = new THREE.BoxGeometry(...FACE_FEATURES.mouth.size)
  geometries.push({
    geometry: mouthGeometry,
    material: new THREE.MeshStandardMaterial({ color: '#8B4513' }),
    position: FACE_FEATURES.mouth.position
  })
  
  return geometries
}

export const createBodyGeometry = (character) => {
  const geometries = []
  const modifier = BODY_TYPE_MODIFIERS[character.bodyType] || BODY_TYPE_MODIFIERS.medium
  
  // Torso
  const torsoGeometry = new THREE.BoxGeometry(...BODY_PROPORTIONS.torso.size)
  geometries.push({
    geometry: torsoGeometry,
    material: new THREE.MeshStandardMaterial({ color: character.skinTone }),
    position: BODY_PROPORTIONS.torso.position,
    scale: [modifier.scale, 1, 1]
  })
  
  // Arms
  const armGeometry = new THREE.BoxGeometry(...BODY_PROPORTIONS.arms.size)
  geometries.push(
    {
      geometry: armGeometry,
      material: new THREE.MeshStandardMaterial({ color: character.skinTone }),
      position: [-modifier.armOffset, 1.1, 0]
    },
    {
      geometry: armGeometry,
      material: new THREE.MeshStandardMaterial({ color: character.skinTone }),
      position: [modifier.armOffset, 1.1, 0]
    }
  )
  
  // Hands
  const handGeometry = new THREE.SphereGeometry(0.04, 8, 8)
  geometries.push(
    {
      geometry: handGeometry,
      material: new THREE.MeshStandardMaterial({ color: character.skinTone }),
      position: [-modifier.armOffset, 0.8, 0]
    },
    {
      geometry: handGeometry,
      material: new THREE.MeshStandardMaterial({ color: character.skinTone }),
      position: [modifier.armOffset, 0.8, 0]
    }
  )
  
  return geometries
}

export const createLegsGeometry = (character) => {
  const geometries = []
  
  // Legs
  const legGeometry = new THREE.BoxGeometry(...BODY_PROPORTIONS.legs.size)
  geometries.push(
    {
      geometry: legGeometry,
      material: new THREE.MeshStandardMaterial({ color: character.skinTone }),
      position: BODY_PROPORTIONS.legs.leftPosition
    },
    {
      geometry: legGeometry,
      material: new THREE.MeshStandardMaterial({ color: character.skinTone }),
      position: BODY_PROPORTIONS.legs.rightPosition
    }
  )
  
  // Feet
  const footGeometry = new THREE.BoxGeometry(0.12, 0.05, 0.2)
  geometries.push(
    {
      geometry: footGeometry,
      material: new THREE.MeshStandardMaterial({ color: character.skinTone }),
      position: [-0.1, 0.02, 0.05]
    },
    {
      geometry: footGeometry,
      material: new THREE.MeshStandardMaterial({ color: character.skinTone }),
      position: [0.1, 0.02, 0.05]
    }
  )
  
  return geometries
}

export const createAccessoryGeometry = (accessoryType, character) => {
  const geometries = []
  
  switch (accessoryType) {
    case 'glasses':
      // Frame
      const frameGeometry = new THREE.TorusGeometry(0.04, 0.005, 8, 16)
      geometries.push(
        {
          geometry: frameGeometry,
          material: new THREE.MeshStandardMaterial({ color: '#2F2F2F' }),
          position: [-0.04, 1.65, 0.11]
        },
        {
          geometry: frameGeometry,
          material: new THREE.MeshStandardMaterial({ color: '#2F2F2F' }),
          position: [0.04, 1.65, 0.11]
        }
      )
      
      // Bridge
      const bridgeGeometry = new THREE.BoxGeometry(0.02, 0.005, 0.01)
      geometries.push({
        geometry: bridgeGeometry,
        material: new THREE.MeshStandardMaterial({ color: '#2F2F2F' }),
        position: [0, 1.65, 0.11]
      })
      break
      
    case 'earrings':
      const earringGeometry = new THREE.SphereGeometry(0.01, 8, 8)
      geometries.push(
        {
          geometry: earringGeometry,
          material: new THREE.MeshStandardMaterial({ color: '#FFD700' }),
          position: [-0.16, 1.6, 0]
        },
        {
          geometry: earringGeometry,
          material: new THREE.MeshStandardMaterial({ color: '#FFD700' }),
          position: [0.16, 1.6, 0]
        }
      )
      break
  }
  
  return geometries
}
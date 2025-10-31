import * as THREE from 'three'
import { CLOTHING_OFFSETS, CLOTHING_COLORS, BODY_TYPE_MODIFIERS } from '../constants/characterConstants'

export const createShirtGeometry = (shirtType, character) => {
  const geometries = []
  const modifier = BODY_TYPE_MODIFIERS[character.bodyType] || BODY_TYPE_MODIFIERS.medium
  const color = CLOTHING_COLORS[shirtType] || '#4A90E2'
  
  switch (shirtType) {
    case 'basic-tshirt':
      const tshirtGeometry = new THREE.BoxGeometry(...CLOTHING_OFFSETS.shirt.size)
      geometries.push({
        geometry: tshirtGeometry,
        material: new THREE.MeshStandardMaterial({ 
          color, 
          transparent: true, 
          opacity: 0.9 
        }),
        position: CLOTHING_OFFSETS.shirt.position,
        scale: [modifier.scale, 1, 1]
      })
      break
      
    case 'hoodie':
      // Main hoodie body
      const hoodieGeometry = new THREE.BoxGeometry(...CLOTHING_OFFSETS.shirt.size)
      geometries.push({
        geometry: hoodieGeometry,
        material: new THREE.MeshStandardMaterial({ 
          color, 
          transparent: true, 
          opacity: 0.9 
        }),
        position: CLOTHING_OFFSETS.shirt.position,
        scale: [modifier.scale, 1, 1]
      })
      
      // Hood
      const hoodGeometry = new THREE.SphereGeometry(0.2, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2)
      geometries.push({
        geometry: hoodGeometry,
        material: new THREE.MeshStandardMaterial({ color }),
        position: [0, 1.7, -0.1]
      })
      break
      
    case 'suit-jacket':
      // Jacket body
      const jacketGeometry = new THREE.BoxGeometry(
        CLOTHING_OFFSETS.shirt.size[0] + 0.02,
        CLOTHING_OFFSETS.shirt.size[1],
        CLOTHING_OFFSETS.shirt.size[2]
      )
      geometries.push({
        geometry: jacketGeometry,
        material: new THREE.MeshStandardMaterial({ color }),
        position: CLOTHING_OFFSETS.shirt.position,
        scale: [modifier.scale, 1, 1]
      })
      
      // Lapels
      const lapelGeometry = new THREE.BoxGeometry(0.08, 0.2, 0.01)
      geometries.push(
        {
          geometry: lapelGeometry,
          material: new THREE.MeshStandardMaterial({ color }),
          position: [-0.1 * modifier.scale, 1.2, 0.12]
        },
        {
          geometry: lapelGeometry,
          material: new THREE.MeshStandardMaterial({ color }),
          position: [0.1 * modifier.scale, 1.2, 0.12]
        }
      )
      break
      
    case 'royal-robe':
      // Robe body (longer and wider)
      const robeGeometry = new THREE.BoxGeometry(
        CLOTHING_OFFSETS.shirt.size[0] + 0.1,
                CLOTHING_OFFSETS.shirt.size[1] + 0.3,
        CLOTHING_OFFSETS.shirt.size[2]
      )
      geometries.push({
        geometry: robeGeometry,
        material: new THREE.MeshStandardMaterial({ 
          color, 
          transparent: true, 
          opacity: 0.95 
        }),
        position: [0, 0.85, 0.01],
        scale: [modifier.scale, 1, 1]
      })
      
      // Royal collar
      const collarGeometry = new THREE.CylinderGeometry(0.25, 0.2, 0.05, 16)
      geometries.push({
        geometry: collarGeometry,
        material: new THREE.MeshStandardMaterial({ color: '#FFD700' }),
        position: [0, 1.35, 0]
      })
      break
      
    default:
      const defaultGeometry = new THREE.BoxGeometry(...CLOTHING_OFFSETS.shirt.size)
      geometries.push({
        geometry: defaultGeometry,
        material: new THREE.MeshStandardMaterial({ 
          color, 
          transparent: true, 
          opacity: 0.9 
        }),
        position: CLOTHING_OFFSETS.shirt.position,
        scale: [modifier.scale, 1, 1]
      })
  }
  
  return geometries
}

export const createPantsGeometry = (pantsType, character) => {
  const geometries = []
  const color = CLOTHING_COLORS[pantsType] || '#2E4A6B'
  
  switch (pantsType) {
    case 'basic-jeans':
      const jeansGeometry = new THREE.BoxGeometry(...CLOTHING_OFFSETS.pants.size)
      geometries.push({
        geometry: jeansGeometry,
        material: new THREE.MeshStandardMaterial({ 
          color, 
          transparent: true, 
          opacity: 0.9 
        }),
        position: CLOTHING_OFFSETS.pants.position
      })
      break
      
    case 'shorts':
      const shortsGeometry = new THREE.BoxGeometry(
        CLOTHING_OFFSETS.pants.size[0],
        0.3,
        CLOTHING_OFFSETS.pants.size[2]
      )
      geometries.push({
        geometry: shortsGeometry,
        material: new THREE.MeshStandardMaterial({ 
          color, 
          transparent: true, 
          opacity: 0.9 
        }),
        position: [0, 0.55, 0.01]
      })
      break
      
    case 'suit-pants':
      const suitPantsGeometry = new THREE.BoxGeometry(
        CLOTHING_OFFSETS.pants.size[0] - 0.02,
        CLOTHING_OFFSETS.pants.size[1],
        CLOTHING_OFFSETS.pants.size[2]
      )
      geometries.push({
        geometry: suitPantsGeometry,
        material: new THREE.MeshStandardMaterial({ 
          color, 
          transparent: true, 
          opacity: 0.9 
        }),
        position: CLOTHING_OFFSETS.pants.position
      })
      
      // Crease lines
      const creaseGeometry = new THREE.BoxGeometry(0.005, 0.6, 0.01)
      geometries.push(
        {
          geometry: creaseGeometry,
          material: new THREE.MeshStandardMaterial({ color: '#1A1A1A' }),
          position: [-0.08, 0.4, 0.11]
        },
        {
          geometry: creaseGeometry,
          material: new THREE.MeshStandardMaterial({ color: '#1A1A1A' }),
          position: [0.08, 0.4, 0.11]
        }
      )
      break
      
    case 'royal-pants':
      const royalPantsGeometry = new THREE.BoxGeometry(
        CLOTHING_OFFSETS.pants.size[0] + 0.05,
        CLOTHING_OFFSETS.pants.size[1],
        CLOTHING_OFFSETS.pants.size[2]
      )
      geometries.push({
        geometry: royalPantsGeometry,
        material: new THREE.MeshStandardMaterial({ 
          color, 
          transparent: true, 
          opacity: 0.95 
        }),
        position: CLOTHING_OFFSETS.pants.position
      })
      
      // Gold trim
      const trimGeometry = new THREE.BoxGeometry(
        CLOTHING_OFFSETS.pants.size[0] + 0.06,
        0.02,
        CLOTHING_OFFSETS.pants.size[2] + 0.01
      )
      geometries.push({
        geometry: trimGeometry,
        material: new THREE.MeshStandardMaterial({ color: '#FFD700' }),
        position: [0, 0.69, 0.01]
      })
      break
      
    default:
      const defaultPantsGeometry = new THREE.BoxGeometry(...CLOTHING_OFFSETS.pants.size)
      geometries.push({
        geometry: defaultPantsGeometry,
        material: new THREE.MeshStandardMaterial({ 
          color, 
          transparent: true, 
          opacity: 0.9 
        }),
        position: CLOTHING_OFFSETS.pants.position
      })
  }
  
  return geometries
}

export const createShoesGeometry = (shoesType, character) => {
  const geometries = []
  const color = CLOTHING_COLORS[shoesType] || '#FFFFFF'
  
  switch (shoesType) {
    case 'basic-sneakers':
      const sneakerGeometry = new THREE.BoxGeometry(...CLOTHING_OFFSETS.shoes.size)
      geometries.push(
        {
          geometry: sneakerGeometry,
          material: new THREE.MeshStandardMaterial({ color }),
          position: CLOTHING_OFFSETS.shoes.leftPosition
        },
        {
          geometry: sneakerGeometry,
          material: new THREE.MeshStandardMaterial({ color }),
          position: CLOTHING_OFFSETS.shoes.rightPosition
        }
      )
      
      // Shoe laces
      const laceGeometry = new THREE.BoxGeometry(0.12, 0.005, 0.005)
      geometries.push(
        {
          geometry: laceGeometry,
          material: new THREE.MeshStandardMaterial({ color: '#2F2F2F' }),
          position: [-0.1, 0.08, 0.2]
        },
        {
          geometry: laceGeometry,
          material: new THREE.MeshStandardMaterial({ color: '#2F2F2F' }),
          position: [0.1, 0.08, 0.2]
        }
      )
      break
      
    case 'boots':
      const bootGeometry = new THREE.BoxGeometry(
        CLOTHING_OFFSETS.shoes.size[0],
        CLOTHING_OFFSETS.shoes.size[1] + 0.1,
        CLOTHING_OFFSETS.shoes.size[2]
      )
      geometries.push(
        {
          geometry: bootGeometry,
          material: new THREE.MeshStandardMaterial({ color }),
          position: [-0.1, 0.1, 0.1]
        },
        {
          geometry: bootGeometry,
          material: new THREE.MeshStandardMaterial({ color }),
          position: [0.1, 0.1, 0.1]
        }
      )
      break
      
    case 'dress-shoes':
      const dressShoeGeometry = new THREE.BoxGeometry(
        CLOTHING_OFFSETS.shoes.size[0] - 0.02,
        CLOTHING_OFFSETS.shoes.size[1],
        CLOTHING_OFFSETS.shoes.size[2] + 0.05
      )
      geometries.push(
        {
          geometry: dressShoeGeometry,
          material: new THREE.MeshStandardMaterial({ 
            color, 
            shininess: 100 
          }),
          position: [-0.1, 0.05, 0.125]
        },
        {
          geometry: dressShoeGeometry,
          material: new THREE.MeshStandardMaterial({ 
            color, 
            shininess: 100 
          }),
          position: [0.1, 0.05, 0.125]
        }
      )
      break
      
    case 'golden-boots':
      const goldenBootGeometry = new THREE.BoxGeometry(
        CLOTHING_OFFSETS.shoes.size[0] + 0.02,
        CLOTHING_OFFSETS.shoes.size[1] + 0.15,
        CLOTHING_OFFSETS.shoes.size[2]
      )
      geometries.push(
        {
          geometry: goldenBootGeometry,
          material: new THREE.MeshStandardMaterial({ 
            color, 
            metalness: 0.8,
            roughness: 0.2 
          }),
          position: [-0.1, 0.125, 0.1]
        },
        {
          geometry: goldenBootGeometry,
          material: new THREE.MeshStandardMaterial({ 
            color, 
            metalness: 0.8,
            roughness: 0.2 
          }),
          position: [0.1, 0.125, 0.1]
        }
      )
      break
      
    default:
      const defaultShoeGeometry = new THREE.BoxGeometry(...CLOTHING_OFFSETS.shoes.size)
      geometries.push(
        {
          geometry: defaultShoeGeometry,
          material: new THREE.MeshStandardMaterial({ color }),
          position: CLOTHING_OFFSETS.shoes.leftPosition
        },
        {
          geometry: defaultShoeGeometry,
          material: new THREE.MeshStandardMaterial({ color }),
          position: CLOTHING_OFFSETS.shoes.rightPosition
        }
      )
  }
  
  return geometries
}

export const createHatGeometry = (hatType, character) => {
  const geometries = []
  const color = CLOTHING_COLORS[hatType] || '#FF6347'
  
  switch (hatType) {
    case 'cap':
      // Cap base
      const capGeometry = new THREE.CylinderGeometry(
        CLOTHING_OFFSETS.hat.radius,
        CLOTHING_OFFSETS.hat.radius,
        CLOTHING_OFFSETS.hat.height,
        16
      )
      geometries.push({
        geometry: capGeometry,
        material: new THREE.MeshStandardMaterial({ color }),
        position: CLOTHING_OFFSETS.hat.position
      })
      
      // Visor
      const visorGeometry = new THREE.BoxGeometry(0.3, 0.02, 0.15)
      geometries.push({
        geometry: visorGeometry,
        material: new THREE.MeshStandardMaterial({ color }),
        position: [0, 1.82, 0.15]
      })
      break
      
    case 'beanie':
      const beanieGeometry = new THREE.SphereGeometry(0.17, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2)
      geometries.push({
        geometry: beanieGeometry,
        material: new THREE.MeshStandardMaterial({ color }),
        position: [0, 1.75, 0]
      })
      break
      
    case 'fedora':
      // Hat crown
      const fedoraCrownGeometry = new THREE.CylinderGeometry(0.15, 0.15, 0.12, 16)
      geometries.push({
        geometry: fedoraCrownGeometry,
        material: new THREE.MeshStandardMaterial({ color }),
        position: [0, 1.87, 0]
      })
      
      // Hat brim
      const fedoraBrimGeometry = new THREE.CylinderGeometry(0.25, 0.25, 0.02, 16)
      geometries.push({
        geometry: fedoraBrimGeometry,
        material: new THREE.MeshStandardMaterial({ color }),
        position: [0, 1.82, 0]
      })
      break
      
    case 'crown':
      // Crown base
      const crownBaseGeometry = new THREE.CylinderGeometry(0.18, 0.16, 0.08, 8)
      geometries.push({
        geometry: crownBaseGeometry,
        material: new THREE.MeshStandardMaterial({ 
          color, 
          metalness: 0.9,
          roughness: 0.1 
        }),
        position: [0, 1.87, 0]
      })
      
      // Crown spikes
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2
        const spikeGeometry = new THREE.ConeGeometry(0.02, 0.1, 4)
        geometries.push({
          geometry: spikeGeometry,
          material: new THREE.MeshStandardMaterial({ 
            color, 
            metalness: 0.9,
            roughness: 0.1 
          }),
          position: [
            Math.cos(angle) * 0.16,
            1.96,
            Math.sin(angle) * 0.16
          ]
        })
      }
      break
      
    default:
      const defaultHatGeometry = new THREE.CylinderGeometry(
        CLOTHING_OFFSETS.hat.radius,
        CLOTHING_OFFSETS.hat.radius,
        CLOTHING_OFFSETS.hat.height,
        16
      )
      geometries.push({
        geometry: defaultHatGeometry,
        material: new THREE.MeshStandardMaterial({ color }),
        position: CLOTHING_OFFSETS.hat.position
      })
  }
  
  return geometries
}
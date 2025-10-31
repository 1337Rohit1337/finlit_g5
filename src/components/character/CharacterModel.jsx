import React, { useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'
import * as THREE from 'three'

// Individual body part components
const CharacterHead = ({ skinTone, hairColor, eyeColor, hairStyle, faceType }) => {
  const headRef = useRef()
  
  // Face shape variations
  const getFaceGeometry = () => {
    switch (faceType) {
      case 'round':
        return <sphereGeometry args={[0.15, 16, 16]} />
      case 'oval':
        return <sphereGeometry args={[0.14, 16, 20]} />
      case 'square':
        return <boxGeometry args={[0.26, 0.26, 0.26]} />
      default:
        return <sphereGeometry args={[0.15, 16, 16]} />
    }
  }
  
  // Hair style variations
  const renderHair = () => {
    if (hairStyle === 'bald') return null
    
    switch (hairStyle) {
      case 'short':
        return (
          <mesh position={[0, 1.75, 0]}>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshStandardMaterial color={hairColor} />
          </mesh>
        )
      
      case 'long':
        return (
          <group>
            <mesh position={[0, 1.75, 0]}>
              <sphereGeometry args={[0.16, 16, 16]} />
              <meshStandardMaterial color={hairColor} />
            </mesh>
            <mesh position={[-0.12, 1.5, 0]}>
              <boxGeometry args={[0.08, 0.4, 0.15]} />
              <meshStandardMaterial color={hairColor} />
            </mesh>
            <mesh position={[0.12, 1.5, 0]}>
              <boxGeometry args={[0.08, 0.4, 0.15]} />
              <meshStandardMaterial color={hairColor} />
            </mesh>
            <mesh position={[0, 1.5, -0.1]}>
              <boxGeometry args={[0.2, 0.4, 0.08]} />
              <meshStandardMaterial color={hairColor} />
            </mesh>
          </group>
        )
      
      case 'curly':
        return (
          <group>
            <mesh position={[0, 1.75, 0]}>
              <sphereGeometry args={[0.18, 8, 8]} />
              <meshStandardMaterial color={hairColor} />
            </mesh>
            <mesh position={[-0.1, 1.8, 0.05]}>
              <sphereGeometry args={[0.06, 6, 6]} />
              <meshStandardMaterial color={hairColor} />
            </mesh>
            <mesh position={[0.1, 1.8, 0.05]}>
              <sphereGeometry args={[0.06, 6, 6]} />
              <meshStandardMaterial color={hairColor} />
            </mesh>
            <mesh position={[0, 1.85, -0.08]}>
              <sphereGeometry args={[0.07, 6, 6]} />
              <meshStandardMaterial color={hairColor} />
            </mesh>
          </group>
        )
      
      case 'spiky':
        return (
          <group>
            <mesh position={[0, 1.72, 0]}>
              <sphereGeometry args={[0.15, 16, 16]} />
              <meshStandardMaterial color={hairColor} />
            </mesh>
            <mesh position={[0, 1.9, 0]} rotation={[0, 0, 0]}>
              <coneGeometry args={[0.03, 0.15, 6]} />
              <meshStandardMaterial color={hairColor} />
            </mesh>
            <mesh position={[-0.08, 1.88, 0]} rotation={[0, 0, 0.3]}>
              <coneGeometry args={[0.025, 0.12, 6]} />
              <meshStandardMaterial color={hairColor} />
            </mesh>
            <mesh position={[0.08, 1.88, 0]} rotation={[0, 0, -0.3]}>
              <coneGeometry args={[0.025, 0.12, 6]} />
              <meshStandardMaterial color={hairColor} />
            </mesh>
            <mesh position={[0, 1.85, 0.08]} rotation={[0.4, 0, 0]}>
              <coneGeometry args={[0.025, 0.1, 6]} />
              <meshStandardMaterial color={hairColor} />
            </mesh>
            <mesh position={[0, 1.85, -0.08]} rotation={[-0.4, 0, 0]}>
              <coneGeometry args={[0.025, 0.1, 6]} />
              <meshStandardMaterial color={hairColor} />
            </mesh>
          </group>
        )
      
      default:
        return (
          <mesh position={[0, 1.75, 0]}>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshStandardMaterial color={hairColor} />
          </mesh>
        )
    }
  }
  
  return (
    <group ref={headRef}>
      {/* Head mesh with face shape */}
      <mesh position={[0, 1.6, 0]}>
        {getFaceGeometry()}
        <meshStandardMaterial color={skinTone} />
      </mesh>
      
      {/* Hair */}
      {renderHair()}
      
      {/* Enhanced Eyes */}
      <group>
        {/* Eye whites */}
        <mesh position={[-0.05, 1.65, 0.12]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
        <mesh position={[0.05, 1.65, 0.12]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
        
        {/* Iris */}
        <mesh position={[-0.05, 1.65, 0.135]}>
          <sphereGeometry args={[0.015, 8, 8]} />
          <meshStandardMaterial color={eyeColor} />
        </mesh>
        <mesh position={[0.05, 1.65, 0.135]}>
          <sphereGeometry args={[0.015, 8, 8]} />
          <meshStandardMaterial color={eyeColor} />
        </mesh>
        
        {/* Pupils */}
        <mesh position={[-0.05, 1.65, 0.145]}>
          <sphereGeometry args={[0.008, 6, 6]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
        <mesh position={[0.05, 1.65, 0.145]}>
          <sphereGeometry args={[0.008, 6, 6]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
        
        {/* Eye highlights */}
        <mesh position={[-0.048, 1.655, 0.15]}>
          <sphereGeometry args={[0.003, 4, 4]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[0.052, 1.655, 0.15]}>
          <sphereGeometry args={[0.003, 4, 4]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={0.3} />
        </mesh>
      </group>
      
      {/* Eyebrows */}
      <mesh position={[-0.05, 1.7, 0.11]} rotation={[0, 0, 0.1]}>
        <boxGeometry args={[0.04, 0.008, 0.015]} />
        <meshStandardMaterial color={hairColor} />
      </mesh>
      <mesh position={[0.05, 1.7, 0.11]} rotation={[0, 0, -0.1]}>
        <boxGeometry args={[0.04, 0.008, 0.015]} />
        <meshStandardMaterial color={hairColor} />
      </mesh>
      
      {/* Enhanced Nose */}
      <group>
        {/* Nose bridge */}
        <mesh position={[0, 1.62, 0.125]}>
          <boxGeometry args={[0.015, 0.06, 0.02]} />
          <meshStandardMaterial color={skinTone} />
        </mesh>
        {/* Nose tip */}
        <mesh position={[0, 1.58, 0.135]}>
          <sphereGeometry args={[0.012, 6, 6]} />
          <meshStandardMaterial color={skinTone} />
        </mesh>
        {/* Nostrils */}
        <mesh position={[-0.008, 1.575, 0.14]}>
          <sphereGeometry args={[0.003, 4, 4]} />
          <meshStandardMaterial color="#8B4513" />
        </mesh>
        <mesh position={[0.008, 1.575, 0.14]}>
          <sphereGeometry args={[0.003, 4, 4]} />
          <meshStandardMaterial color="#8B4513" />
        </mesh>
      </group>
      
      {/* Enhanced Mouth */}
      <group>
        {/* Upper lip */}
        <mesh position={[0, 1.545, 0.125]} rotation={[0.1, 0, 0]}>
          <boxGeometry args={[0.035, 0.008, 0.015]} />
          <meshStandardMaterial color="#CD5C5C" />
        </mesh>
        {/* Lower lip */}
        <mesh position={[0, 1.535, 0.125]} rotation={[-0.1, 0, 0]}>
          <boxGeometry args={[0.04, 0.012, 0.018]} />
          <meshStandardMaterial color="#CD5C5C" />
        </mesh>
      </group>
      
      {/* Ears */}
      <mesh position={[-0.15, 1.6, 0]} rotation={[0, 0, 0.3]}>
        <cylinderGeometry args={[0.025, 0.02, 0.06, 8]} />
        <meshStandardMaterial color={skinTone} />
      </mesh>
      <mesh position={[0.15, 1.6, 0]} rotation={[0, 0, -0.3]}>
        <cylinderGeometry args={[0.025, 0.02, 0.06, 8]} />
        <meshStandardMaterial color={skinTone} />
      </mesh>
    </group>
  )
}

const CharacterAccessories = ({ accessories = {} }) => {
const renderGlasses = () => {
  if (!accessories.glasses) return null
  
  const glassesColor = accessories.glassesColor || '#2F2F2F'
  const isSunglasses = accessories.lensType === 'sunglasses'
  const lensColor = isSunglasses ? '#000000' : '#E6F3FF' // Pure black for sunglasses
  const lensOpacity = isSunglasses ? 1.0 : 0.2 // Fully opaque for sunglasses
  
  return (
    <group>
      {/* Left lens - rectangular and fully black */}
      <mesh position={[-0.04, 1.65, 0.16]} rotation={[0, 0, 0]}>
        <planeGeometry args={[0.06, 0.04]} />
        <meshStandardMaterial 
          color={lensColor} 
          transparent={!isSunglasses}
          opacity={lensOpacity}
          metalness={isSunglasses ? 0.2 : 0.0}
          roughness={isSunglasses ? 0.1 : 0.9}
          side={2}
        />
      </mesh>
      
      {/* Right lens - rectangular and fully black */}
      <mesh position={[0.04, 1.65, 0.16]} rotation={[0, 0, 0]}>
        <planeGeometry args={[0.06, 0.04]} />
        <meshStandardMaterial 
          color={lensColor} 
          transparent={!isSunglasses}
          opacity={lensOpacity}
          metalness={isSunglasses ? 0.2 : 0.0}
          roughness={isSunglasses ? 0.1 : 0.9}
          side={2}
        />
      </mesh>
      
      {/* Bridge - positioned properly */}
      <mesh position={[0, 1.65, 0.155]}>
        <boxGeometry args={[0.015, 0.008, 0.008]} />
        <meshStandardMaterial color={glassesColor} metalness={0.6} roughness={0.3} />
      </mesh>
      
      {/* Left frame - rectangular outline */}
      <group position={[-0.04, 1.65, 0.155]}>
        {/* Top frame */}
        <mesh position={[0, 0.02, 0]}>
          <boxGeometry args={[0.062, 0.003, 0.003]} />
          <meshStandardMaterial color={glassesColor} metalness={0.6} roughness={0.3} />
        </mesh>
        {/* Bottom frame */}
        <mesh position={[0, -0.02, 0]}>
          <boxGeometry args={[0.062, 0.003, 0.003]} />
          <meshStandardMaterial color={glassesColor} metalness={0.6} roughness={0.3} />
        </mesh>
        {/* Left frame */}
        <mesh position={[-0.03, 0, 0]}>
          <boxGeometry args={[0.003, 0.043, 0.003]} />
          <meshStandardMaterial color={glassesColor} metalness={0.6} roughness={0.3} />
        </mesh>
        {/* Right frame */}
        <mesh position={[0.03, 0, 0]}>
          <boxGeometry args={[0.003, 0.043, 0.003]} />
          <meshStandardMaterial color={glassesColor} metalness={0.6} roughness={0.3} />
        </mesh>
      </group>
      
      {/* Right frame - rectangular outline */}
      <group position={[0.04, 1.65, 0.155]}>
        {/* Top frame */}
        <mesh position={[0, 0.02, 0]}>
          <boxGeometry args={[0.062, 0.003, 0.003]} />
          <meshStandardMaterial color={glassesColor} metalness={0.6} roughness={0.3} />
        </mesh>
        {/* Bottom frame */}
        <mesh position={[0, -0.02, 0]}>
          <boxGeometry args={[0.062, 0.003, 0.003]} />
          <meshStandardMaterial color={glassesColor} metalness={0.6} roughness={0.3} />
        </mesh>
        {/* Left frame */}
        <mesh position={[-0.03, 0, 0]}>
          <boxGeometry args={[0.003, 0.043, 0.003]} />
          <meshStandardMaterial color={glassesColor} metalness={0.6} roughness={0.3} />
        </mesh>
        {/* Right frame */}
        <mesh position={[0.03, 0, 0]}>
          <boxGeometry args={[0.003, 0.043, 0.003]} />
          <meshStandardMaterial color={glassesColor} metalness={0.6} roughness={0.3} />
        </mesh>
      </group>
      
      {/* Left temple - angled properly to go to ear */}
      <mesh position={[-0.075, 1.65, 0.12]} rotation={[0, -0.3, 0]}>
        <boxGeometry args={[0.06, 0.003, 0.003]} />
        <meshStandardMaterial color={glassesColor} metalness={0.6} roughness={0.3} />
      </mesh>
      
      {/* Right temple - angled properly to go to ear */}
      <mesh position={[0.075, 1.65, 0.12]} rotation={[0, 0.3, 0]}>
        <boxGeometry args={[0.06, 0.003, 0.003]} />
        <meshStandardMaterial color={glassesColor} metalness={0.6} roughness={0.3} />
      </mesh>
      
      {/* Temple ends that curve behind ears */}
      <mesh position={[-0.12, 1.65, 0.08]} rotation={[0, -0.7, 0]}>
        <boxGeometry args={[0.02, 0.003, 0.003]} />
        <meshStandardMaterial color={glassesColor} metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0.12, 1.65, 0.08]} rotation={[0, 0.7, 0]}>
        <boxGeometry args={[0.02, 0.003, 0.003]} />
        <meshStandardMaterial color={glassesColor} metalness={0.6} roughness={0.3} />
      </mesh>
      
      {/* Nose pads - positioned to sit on nose */}
      <mesh position={[-0.015, 1.635, 0.165]}>
        <sphereGeometry args={[0.003, 6, 6]} />
        <meshStandardMaterial color="#F0F0F0" transparent opacity={0.8} />
      </mesh>
      <mesh position={[0.015, 1.635, 0.165]}>
        <sphereGeometry args={[0.003, 6, 6]} />
        <meshStandardMaterial color="#F0F0F0" transparent opacity={0.8} />
      </mesh>
      
      {/* Add subtle reflection effect for sunglasses */}
      {isSunglasses && (
        <group>
          {/* Left lens reflection */}
          <mesh position={[-0.04, 1.66, 0.162]} rotation={[0, 0, 0]}>
            <planeGeometry args={[0.02, 0.015]} />
            <meshStandardMaterial 
              color="#FFFFFF" 
              transparent 
              opacity={0.2}
              emissive="#FFFFFF"
              emissiveIntensity={0.05}
            />
          </mesh>
          {/* Right lens reflection */}
          <mesh position={[0.04, 1.66, 0.162]} rotation={[0, 0, 0]}>
            <planeGeometry args={[0.02, 0.015]} />
            <meshStandardMaterial 
              color="#FFFFFF" 
              transparent 
              opacity={0.2}
              emissive="#FFFFFF"
              emissiveIntensity={0.05}
            />
          </mesh>
        </group>
      )}
    </group>
  )
}
  
  const renderEarrings = () => {
    if (!accessories.earrings) return null
    
    const earringColor = accessories.earringColor || '#FFD700'
    
    return (
      <group>
        {/* Left earring */}
        <mesh position={[-0.15, 1.55, 0]}>
          <sphereGeometry args={[0.008, 6, 6]} />
          <meshStandardMaterial color={earringColor} metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Right earring */}
        <mesh position={[0.15, 1.55, 0]}>
          <sphereGeometry args={[0.008, 6, 6]} />
          <meshStandardMaterial color={earringColor} metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    )
  }
  
  const renderNecklace = () => {
    if (!accessories.necklace) return null
    
    const necklaceColor = accessories.necklaceColor || '#C0C0C0'
    
    return (
      <group>
        {/* Chain */}
        <mesh position={[0, 1.35, 0.1]}>
          <torusGeometry args={[0.12, 0.002, 8, 32]} />
          <meshStandardMaterial color={necklaceColor} metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Pendant */}
        <mesh position={[0, 1.25, 0.12]}>
                    <sphereGeometry args={[0.015, 8, 8]} />
          <meshStandardMaterial color={necklaceColor} metalness={0.9} roughness={0.1} />
        </mesh>
      </group>
    )
  }
  
  const renderWatch = () => {
    if (!accessories.watch) return null
    
    const watchColor = accessories.watchColor || '#2F2F2F'
    const bandColor = accessories.watchBand || '#8B4513'
    
    return (
      <group>
        {/* Watch face */}
        <mesh position={[0.25, 0.9, 0]} rotation={[0, 0, Math.PI/2]}>
          <cylinderGeometry args={[0.025, 0.025, 0.01, 16]} />
          <meshStandardMaterial color={watchColor} metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Watch band */}
        <mesh position={[0.25, 0.9, 0]} rotation={[0, 0, Math.PI/2]}>
          <torusGeometry args={[0.035, 0.008, 8, 16]} />
          <meshStandardMaterial color={bandColor} />
        </mesh>
      </group>
    )
  }
  
  const renderHairAccessory = () => {
    if (!accessories.hairAccessory) return null
    
    const accessoryColor = accessories.hairAccessoryColor || '#FF69B4'
    
    switch (accessories.hairAccessory) {
      case 'headband':
        return (
          <mesh position={[0, 1.7, 0]} rotation={[0.1, 0, 0]}>
            <torusGeometry args={[0.16, 0.008, 8, 32]} />
            <meshStandardMaterial color={accessoryColor} />
          </mesh>
        )
      
      case 'bow':
        return (
          <group position={[0, 1.8, 0]}>
            {/* Left bow */}
            <mesh position={[-0.02, 0, 0]} rotation={[0, 0, 0.3]}>
              <boxGeometry args={[0.03, 0.02, 0.01]} />
              <meshStandardMaterial color={accessoryColor} />
            </mesh>
            {/* Right bow */}
            <mesh position={[0.02, 0, 0]} rotation={[0, 0, -0.3]}>
              <boxGeometry args={[0.03, 0.02, 0.01]} />
              <meshStandardMaterial color={accessoryColor} />
            </mesh>
            {/* Center knot */}
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.008, 0.015, 0.008]} />
              <meshStandardMaterial color={accessoryColor} />
            </mesh>
          </group>
        )
      
      case 'clip':
        return (
          <mesh position={[0.08, 1.75, 0]} rotation={[0, 0, -0.2]}>
            <boxGeometry args={[0.025, 0.008, 0.005]} />
            <meshStandardMaterial color={accessoryColor} metalness={0.6} roughness={0.3} />
          </mesh>
        )
      
      default:
        return null
    }
  }
  
  const renderFacialHair = () => {
    if (!accessories.facialHair) return null
    
    const hairColor = accessories.facialHairColor || '#8B4513'
    
    switch (accessories.facialHair) {
      case 'mustache':
        return (
          <mesh position={[0, 1.55, 0.13]} rotation={[0.2, 0, 0]}>
            <boxGeometry args={[0.06, 0.01, 0.02]} />
            <meshStandardMaterial color={hairColor} />
          </mesh>
        )
      
      case 'goatee':
        return (
          <group>
            {/* Mustache */}
            <mesh position={[0, 1.55, 0.13]} rotation={[0.2, 0, 0]}>
              <boxGeometry args={[0.06, 0.01, 0.02]} />
              <meshStandardMaterial color={hairColor} />
            </mesh>
            {/* Goatee */}
            <mesh position={[0, 1.48, 0.12]} rotation={[0.1, 0, 0]}>
              <boxGeometry args={[0.04, 0.08, 0.015]} />
              <meshStandardMaterial color={hairColor} />
            </mesh>
          </group>
        )
      
      case 'beard':
        return (
          <group>
            {/* Mustache */}
            <mesh position={[0, 1.55, 0.13]} rotation={[0.2, 0, 0]}>
              <boxGeometry args={[0.06, 0.01, 0.02]} />
              <meshStandardMaterial color={hairColor} />
            </mesh>
            {/* Full beard */}
            <mesh position={[0, 1.45, 0.1]} rotation={[0.1, 0, 0]}>
              <boxGeometry args={[0.12, 0.15, 0.08]} />
              <meshStandardMaterial color={hairColor} />
            </mesh>
          </group>
        )
      
      default:
        return null
    }
  }
  
  return (
    <group>
      {renderGlasses()}
      {renderEarrings()}
      {renderNecklace()}
      {renderWatch()}
      {renderHairAccessory()}
      {renderFacialHair()}
    </group>
  )
}

const CharacterBody = ({ skinTone, bodyType }) => {
  const bodyRef = useRef()
  
  const getBodyScale = () => {
    switch (bodyType) {
      case 'thin':
        return [0.7, 1, 0.8]
      case 'wide':
        return [1.3, 1, 1.2]
      case 'medium':
      default:
        return [1, 1, 1]
    }
  }
  
  const bodyScale = getBodyScale()
  const armOffset = bodyType === 'thin' ? 0.25 : bodyType === 'wide' ? 0.35 : 0.3
  
  return (
    <group ref={bodyRef}>
      {/* Torso */}
      <mesh position={[0, 1, 0]} scale={bodyScale}>
        <boxGeometry args={[0.4, 0.6, 0.2]} />
        <meshStandardMaterial color={skinTone} />
      </mesh>
      
      {/* Arms - positioned based on body type */}
      <mesh position={[-armOffset, 1.1, 0]}>
        <boxGeometry args={[0.1, 0.5, 0.1]} />
        <meshStandardMaterial color={skinTone} />
      </mesh>
      <mesh position={[armOffset, 1.1, 0]}>
        <boxGeometry args={[0.1, 0.5, 0.1]} />
        <meshStandardMaterial color={skinTone} />
      </mesh>
      
      {/* Hands */}
      <mesh position={[-armOffset, 0.8, 0]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color={skinTone} />
      </mesh>
      <mesh position={[armOffset, 0.8, 0]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color={skinTone} />
      </mesh>
    </group>
  )
}

const CharacterClothing = ({ equippedItems }) => {
  return (
    <group>
      {/* Shirt */}
      {equippedItems.shirt && (
        <mesh position={[0, 1, 0.01]}>
          <boxGeometry args={[0.42, 0.62, 0.22]} />
          <meshStandardMaterial 
            color={getClothingColor(equippedItems.shirt)} 
            transparent 
            opacity={0.9}
          />
        </mesh>
      )}
      
      {/* Pants */}
      {equippedItems.pants && (
        <mesh position={[0, 0.4, 0.01]}>
          <boxGeometry args={[0.35, 0.6, 0.2]} />
          <meshStandardMaterial 
            color={getClothingColor(equippedItems.pants)} 
            transparent 
            opacity={0.9}
          />
        </mesh>
      )}
      
      {/* Hat */}
      {equippedItems.hat && (
        <mesh position={[0, 1.85, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.1, 16]} />
          <meshStandardMaterial color={getClothingColor(equippedItems.hat)} />
        </mesh>
      )}
      
      {/* Shoes */}
      {equippedItems.shoes && (
        <>
          <mesh position={[-0.1, 0.05, 0.1]}>
            <boxGeometry args={[0.15, 0.1, 0.25]} />
            <meshStandardMaterial color={getClothingColor(equippedItems.shoes)} />
          </mesh>
          <mesh position={[0.1, 0.05, 0.1]}>
            <boxGeometry args={[0.15, 0.1, 0.25]} />
            <meshStandardMaterial color={getClothingColor(equippedItems.shoes)} />
          </mesh>
        </>
      )}
    </group>
  )
}

const CharacterLegs = ({ skinTone }) => {
  return (
    <group>
      {/* Legs */}
      <mesh position={[-0.1, 0.3, 0]}>
        <boxGeometry args={[0.12, 0.6, 0.12]} />
        <meshStandardMaterial color={skinTone} />
      </mesh>
      <mesh position={[0.1, 0.3, 0]}>
        <boxGeometry args={[0.12, 0.6, 0.12]} />
        <meshStandardMaterial color={skinTone} />
      </mesh>
    </group>
  )
}

const AnimatedCharacter = ({ character, equippedItems, accessories = {}, animationState = 'idle' }) => {
  const groupRef = useRef()
  const headRef = useRef()
  const bodyRef = useRef()
  
  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.elapsedTime;

      switch (animationState) {
        case 'idle':
          // Ensure character returns to exact base position
          groupRef.current.position.y = Math.sin(time * 2) * 0.02
          groupRef.current.rotation.y = 0 // Force reset rotation
          groupRef.current.rotation.z = 0 // Force reset any tilting
          
          // Also reset head and body refs if they exist
          if (headRef.current) {
            headRef.current.rotation.x = 0
            headRef.current.rotation.y = 0
            headRef.current.rotation.z = 0
            headRef.current.position.x = 0
            headRef.current.position.z = 0
          }
          
          if (bodyRef.current) {
            bodyRef.current.rotation.x = 0
            bodyRef.current.rotation.y = 0
            bodyRef.current.rotation.z = 0
          }
          break;
        case 'excited':
          groupRef.current.position.y = Math.abs(Math.sin(time * 8)) * 0.4
          groupRef.current.rotation.y = Math.sin(time * 6) * 0.2
          if (bodyRef.current) {
            bodyRef.current.rotation.z = Math.sin(time * 10) * 0.1
          }
          break;
        case 'happy':
          groupRef.current.position.y = Math.sin(time * 4) * 0.05
          if (bodyRef.current) {
            bodyRef.current.rotation.y = Math.sin(time * 2) * 0.05
          }
          break;
        case 'thinking':
          groupRef.current.position.y = Math.sin(time * 1) * 0.01
          if (headRef.current) {
            headRef.current.rotation.x = Math.sin(time * 0.8) * 0.1 - 0.1
          }
          break;
        default:
          groupRef.current.position.y = 0
          groupRef.current.rotation.y = 0
      }
    }
  })
  
  return (
    <group ref={groupRef} position={[0, -1.6, 0]}>
      <group ref={headRef}>
        <CharacterHead 
          skinTone={character.skinTone}
          hairColor={character.hairColor}
          eyeColor={character.eyeColor}
          hairStyle={character.hairStyle}
          faceType={character.faceType}
        />
      </group>
      <group ref={bodyRef}>
        <CharacterBody 
          skinTone={character.skinTone}
          bodyType={character.bodyType}
        />
        <CharacterLegs skinTone={character.skinTone} />
        <CharacterClothing equippedItems={equippedItems} />
        <CharacterAccessories accessories={accessories} />
      </group>
    </group>
  )
}
// Helper function to get clothing colors
const getClothingColor = (itemId) => {
  const colorMap = {
    'basic-tshirt': '#4A90E2',
    'basic-jeans': '#2E4A6B',
    'basic-sneakers': '#FFFFFF',
    'polo': '#228B22',
    'hoodie': '#8B0000',
    'suit-jacket': '#2F2F2F',
    'royal-robe': '#800080',
    'shorts': '#F4A460',
    'khakis': '#C3B091',
    'suit-pants': '#2F2F2F',
    'royal-pants': '#4B0082',
    'sandals': '#D2691E',
    'boots': '#8B4513',
    'dress-shoes': '#000000',
    'golden-boots': '#FFD700',
    'cap': '#FF6347',
    'beanie': '#708090',
    'fedora': '#2F4F4F',
    'crown': '#FFD700'
  }
  return colorMap[itemId] || '#CCCCCC'
}

// Main CharacterModel component
const CharacterModel = ({ 
  character, 
  equippedItems, 
  accessories = {},
  animationState = 'idle', 
  enableControls = true,
  cameraPosition = [0, 1.5, 3.5],
  size = { width: 300, height: 400 }
}) => {
  return (
    <div style={{ width: size.width, height: size.height }}>
      <Canvas
        camera={{ 
          position: cameraPosition, 
          fov:70,
          near: 0.1,
          far: 1000
        }}
        style={{ background: 'linear-gradient(to bottom, #87CEEB, #E0F6FF)' }}
        onCreated={({ camera }) => {
          // Look at the center of the lowered character
          camera.lookAt(0, 0.8, 0) // Look at center since character is now at -1.0
        }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.3} />
        
        <AnimatedCharacter 
          character={character}
          equippedItems={equippedItems}
          accessories={accessories}
          animationState={animationState}
        />
        
        {enableControls && (
          <OrbitControls 
            enablePan={false}
            enableZoom={true}
            minDistance={1}
            maxDistance={2}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 6}
            target={[0, 0.8, 0]}
          />
        )}
      </Canvas>
    </div>
  )
}

export default CharacterModel
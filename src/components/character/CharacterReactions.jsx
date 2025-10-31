import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const CharacterReactions = ({ 
  character, 
  equippedItems, 
  accessories, 
  animationState,
  mood = 'neutral',
  intensity = 1.0 
}) => {
  const groupRef = useRef()
  const headRef = useRef()
  const bodyRef = useRef()
  const armsRef = useRef()
  
  useFrame((state) => {
    if (!groupRef.current) return
    
    const time = state.clock.elapsedTime
    
    switch (animationState) {
      case 'excited':
        // Jumping and clapping
        groupRef.current.position.y = Math.abs(Math.sin(time * 8)) * 0.3 * intensity
        if (armsRef.current) {
          armsRef.current.rotation.z = Math.sin(time * 10) * 0.5
        }
        break
        
      case 'thumbsUp':
        // Thumbs up gesture
        if (armsRef.current) {
          armsRef.current.rotation.x = -0.5 * intensity
          armsRef.current.position.y = 0.2 * intensity
        }
        break
        
      case 'headShake':
        // Disappointed head shake
        if (headRef.current) {
          headRef.current.rotation.y = Math.sin(time * 6) * 0.3 * intensity
        }
        break
        
      case 'facepalm':
        // Facepalm gesture
        if (armsRef.current && headRef.current) {
          armsRef.current.rotation.x = -1.2 * intensity
          headRef.current.rotation.x = -0.3 * intensity
        }
        break
        
      case 'pointing':
        // Pointing gesture
        if (armsRef.current) {
          armsRef.current.rotation.x = -0.8 * intensity
          armsRef.current.rotation.y = 0.5 * intensity
        }
        break
        
      case 'thinking':
        // Thinking pose
        if (headRef.current && armsRef.current) {
          headRef.current.rotation.x = -0.2 * intensity
          armsRef.current.rotation.x = -0.5 * intensity
        }
        groupRef.current.position.y = Math.sin(time * 1) * 0.02
        break
        
      case 'confident':
        // Confident posture
        if (bodyRef.current) {
          bodyRef.current.rotation.x = 0.1 * intensity
        }
        groupRef.current.position.y = Math.sin(time * 1.5) * 0.03
        break
        
      case 'worried':
        // Worried posture
        if (headRef.current && bodyRef.current) {
          headRef.current.rotation.x = -0.1 * intensity
          bodyRef.current.rotation.x = -0.1 * intensity
        }
        groupRef.current.position.y = Math.sin(time * 3) * 0.01
        break
        
      default:
        // Idle animation
        groupRef.current.position.y = Math.sin(time * 2) * 0.02
    }
  })
  
  return (
    <group ref={groupRef}>
      <group ref={headRef}>
        {/* Character head components */}
      </group>
      <group ref={bodyRef}>
        {/* Character body components */}
      </group>
      <group ref={armsRef}>
        {/* Character arms components */}
      </group>
      {/* Include your existing CharacterModel components here */}
    </group>
  )
}

export default CharacterReactions
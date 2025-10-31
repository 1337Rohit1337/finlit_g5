import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const MerchantStall = ({ level = 1 }) => {
  const stallRef = useRef()
  
  // Gentle swaying animation
  useFrame((state) => {
    if (stallRef.current) {
      stallRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.02
    }
  })
  
  const getStallConfig = (level) => {
    if (level >= 15) return 'luxury'
    if (level >= 10) return 'professional'
    if (level >= 5) return 'improved'
    return 'basic'
  }
  
  const stallType = getStallConfig(level)
  
  return (
    <group ref={stallRef} position={[0, 0, -1]}>
      {stallType === 'basic' && <BasicStall />}
      {stallType === 'improved' && <ImprovedStall />}
      {stallType === 'professional' && <ProfessionalStall />}
      {stallType === 'luxury' && <LuxuryStall />}
    </group>
  )
}

const BasicStall = () => (
  <group>
    {/* Simple wooden table */}
    <mesh position={[0, 0.4, 0]}>
      <boxGeometry args={[1.5, 0.05, 0.8]} />
      <meshStandardMaterial color="#8B4513" />
    </mesh>
    
    {/* Table legs */}
    {[-0.6, 0.6].map((x, i) => 
      [-0.3, 0.3].map((z, j) => (
        <mesh key={`${i}-${j}`} position={[x, 0.2, z]}>
          <boxGeometry args={[0.05, 0.4, 0.05]} />
          <meshStandardMaterial color="#654321" />
        </mesh>
      ))
    )}
    
    {/* Simple cloth */}
    <mesh position={[0, 0.43, 0]}>
      <boxGeometry args={[1.4, 0.01, 0.7]} />
      <meshStandardMaterial color="#DEB887" />
    </mesh>
  </group>
)

const ImprovedStall = () => (
  <group>
    <BasicStall />
    
    {/* Canopy */}
    <mesh position={[0, 1.2, 0]}>
      <boxGeometry args={[1.8, 0.02, 1.2]} />
      <meshStandardMaterial color="#228B22" />
    </mesh>
    
    {/* Canopy poles */}
    {[-0.8, 0.8].map((x, i) => 
      [-0.5, 0.5].map((z, j) => (
        <mesh key={`pole-${i}-${j}`} position={[x, 0.8, z]}>
          <boxGeometry args={[0.03, 1.6, 0.03]} />
          <meshStandardMaterial color="#8B4513" />
        </mesh>
      ))
    )}
    
    {/* Small decorative items */}
    <mesh position={[-0.5, 0.5, 0.2]}>
      <boxGeometry args={[0.1, 0.1, 0.1]} />
      <meshStandardMaterial color="#FFD700" />
    </mesh>
  </group>
)

const ProfessionalStall = () => (
  <group>
    <ImprovedStall />
    
    {/* Better canopy with patterns */}
    <mesh position={[0, 1.2, 0]}>
      <boxGeometry args={[1.8, 0.02, 1.2]} />
      <meshStandardMaterial color="#4169E1" />
    </mesh>
    
    {/* Display cases */}
    <mesh position={[-0.6, 0.55, 0]}>
      <boxGeometry args={[0.3, 0.2, 0.3]} />
      <meshStandardMaterial color="#F5F5DC" transparent opacity={0.7} />
    </mesh>
    
    <mesh position={[0.6, 0.55, 0]}>
      <boxGeometry args={[0.3, 0.2, 0.3]} />
      <meshStandardMaterial color="#F5F5DC" transparent opacity={0.7} />
    </mesh>
    
    {/* Professional sign */}
    <mesh position={[0, 1.5, -0.6]}>
      <boxGeometry args={[0.8, 0.3, 0.05]} />
      <meshStandardMaterial color="#8B4513" />
    </mesh>
  </group>
)

const LuxuryStall = () => (
  <group>
    <ProfessionalStall />
    
    {/* Luxury decorations */}
    <mesh position={[0, 1.2, 0]}>
      <boxGeometry args={[1.8, 0.02, 1.2]} />
      <meshStandardMaterial color="#800080" />
    </mesh>
    
    {/* Golden accents */}
    {[-0.8, 0, 0.8].map((x, i) => (
      <mesh key={`accent-${i}`} position={[x, 1.3, 0]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
      </mesh>
    ))}
    
    {/* Luxury carpet */}
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[2.5, 2]} />
            <meshStandardMaterial color="#8B0000" />
    </mesh>
    
    {/* Ornate pillars */}
    {[-1, 1].map((x, i) => (
      <group key={`pillar-${i}`} position={[x, 0, -0.8]}>
        <mesh position={[0, 0.8, 0]}>
          <cylinderGeometry args={[0.08, 0.1, 1.6, 8]} />
          <meshStandardMaterial color="#FFD700" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Pillar capital */}
        <mesh position={[0, 1.6, 0]}>
          <cylinderGeometry args={[0.12, 0.08, 0.1, 8]} />
          <meshStandardMaterial color="#FFD700" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>
    ))}
    
    {/* Luxury display pedestals */}
    {[-0.4, 0.4].map((x, i) => (
      <mesh key={`pedestal-${i}`} position={[x, 0.6, 0.3]}>
        <cylinderGeometry args={[0.1, 0.12, 0.3, 8]} />
        <meshStandardMaterial color="#2F2F2F" metalness={0.7} roughness={0.3} />
      </mesh>
    ))}
    
    {/* Hanging lanterns */}
    {[-0.6, 0.6].map((x, i) => (
      <group key={`lantern-${i}`} position={[x, 1.4, 0.4]}>
        <mesh>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial 
            color="#FFA500" 
            emissive="#FFA500" 
            emissiveIntensity={0.3}
            transparent 
            opacity={0.8} 
          />
        </mesh>
        {/* Lantern chain */}
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.005, 0.005, 0.2, 4]} />
          <meshStandardMaterial color="#FFD700" metalness={0.8} />
        </mesh>
      </group>
    ))}
  </group>
)

export default MerchantStall
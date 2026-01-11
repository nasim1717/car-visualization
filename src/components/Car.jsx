import React, { useEffect, useMemo, useState } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { PartNameMapping } from '../constants/partMappings'

export function Car({ exploded, setExploded, selectedParts, onTogglePart, ...props }) {
  const { scene: originalScene } = useGLTF('/models/RangeRover/scene.gltf')
  const scene = useMemo(() => originalScene.clone(), [originalScene])
  const [hovered, setHovered] = useState(null)

  // Store original materials to restore them later? 
  // actually, we can just toggle emissive on the existing material if it's standard.
  // We need to ensure we don't permanently mutate the shared material if multiple parts share it.
  // So we clone materials on first pass.

  const partData = useMemo(() => {
    const data = new Map()
    const box = new THREE.Box3().setFromObject(scene)
    const center = box.getCenter(new THREE.Vector3())

    scene.traverse((obj) => {
      if (obj.isMesh) {
        // Clone material to allow individual highlighting
        obj.material = obj.material.clone()
        
        const meshCenter = new THREE.Box3().setFromObject(obj).getCenter(new THREE.Vector3())
        const direction = meshCenter.clone().sub(center)
        
        if (direction.lengthSq() < 0.0001) {
          direction.set(0, 1, 0)
        } else {
          direction.normalize()
        }

        data.set(obj.uuid, {
          originalPos: obj.position.clone(),
          direction: direction,
          originalEmissive: obj.material.emissive ? obj.material.emissive.clone() : new THREE.Color(0,0,0)
        })
      }
    })
    return data
  }, [scene])

  // Handle Selection Highlighting
  useEffect(() => {
     scene.traverse((obj) => {
        if (obj.isMesh && partData.has(obj.uuid)) {
            const isSelected = selectedParts && selectedParts.find(p => p.id === obj.uuid)
            const { originalEmissive } = partData.get(obj.uuid)

            if (isSelected) {
                obj.material.emissive.set('#ff4400')
                obj.material.emissiveIntensity = 0.5
            } else {
                obj.material.emissive.copy(originalEmissive)
                obj.material.emissiveIntensity = 0 // Assuming original was 0. simple reset.
            }
        }
     })
  }, [selectedParts, scene, partData])

  useFrame((state, delta) => {
    const expansionVar = exploded ? 1.5 : 0
    
    scene.traverse((obj) => {
      if (obj.isMesh && partData.has(obj.uuid)) {
        const { originalPos, direction } = partData.get(obj.uuid)
        const target = originalPos.clone().add(direction.clone().multiplyScalar(expansionVar))
        obj.position.lerp(target, 0.1)
      }
    })
  })

  // Highlight logic for hovered part
  useFrame(() => {
     // Cursor change handled by useEffect below
  })

  const handleClick = (e) => {
    e.stopPropagation()
    if (exploded) {
      if (onTogglePart) {
          const originalName = e.object.name || 'Unknown Part'
          // Use mapped name if available, otherwise fallback to original
          const displayName = PartNameMapping[originalName] || originalName
          
          console.log(`Clicked Part - Original Name: "${originalName}" | Mapped Name: "${displayName}"`)
          
          onTogglePart({ name: displayName, id: e.object.uuid, originalName: originalName })
      }
    } else {
      setExploded(true)
    }
  }

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto'
  }, [hovered])

  return (
    <primitive 
      object={scene} 
      {...props}
      onClick={handleClick}
      onPointerOver={(e) => { 
        e.stopPropagation()
        setHovered(e.object.name) 
      }}
      onPointerOut={(e) => { 
        e.stopPropagation()
        setHovered(null) 
      }}
    />
  )
}

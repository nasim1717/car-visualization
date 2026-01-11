import { OrbitControls, Center, Resize } from '@react-three/drei'
import { Car } from './Car'

export const Experience = ({ exploded, setExploded, selectedParts, onTogglePart }) => {
  return (
    <>
      <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 1.9} />
      
      {/* Manual Lighting (No Network Dependencies) */}
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
      <directionalLight position={[-10, 10, -5]} intensity={1} />
      <group position={[0, -0.5, 0]}>
        {/* Resize ensures the car is normalized to a visible size (e.g. 2 units) */}
        <Resize scale={3}>
            <Center top>
                <Car 
                  exploded={exploded} 
                  setExploded={setExploded} 
                  selectedParts={selectedParts}
                  onTogglePart={onTogglePart}
                />
            </Center>
        </Resize>
      </group>
    </>
  )
}

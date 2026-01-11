import { Canvas } from '@react-three/fiber'
import { Suspense, useState } from 'react'
import { Experience } from './components/Experience'
import { Loader } from '@react-three/drei'

function App() {
  const [exploded, setExploded] = useState(false)
  const [selectedParts, setSelectedParts] = useState([])

  const togglePart = (part) => {
    setSelectedParts(prev => {
      const exists = prev.find(p => p.id === part.id)
      if (exists) {
        return prev.filter(p => p.id !== part.id)
      }
      return [...prev, part]
    })
  }

  return (
    <>
      <Canvas
        shadows
        camera={{ position: [4, 2, 5], fov: 30 }}
        gl={{ preserveDrawingBuffer: true }}
      >
        <color attach="background" args={['#f5f5f5']} />
        <Suspense fallback={null}>
          <Experience 
            exploded={exploded} 
            setExploded={setExploded}
            selectedParts={selectedParts}
            onTogglePart={togglePart}
          />
        </Suspense>
      </Canvas>
      <Loader />
      
      {/* UI Overlay */}
      <div style={{
        position: 'absolute', 
        top: 20, 
        left: 20, 
        color: '#333', 
        fontFamily: 'Inter, sans-serif',
        pointerEvents: 'none'
      }}>
        <h1 style={{ margin: '0 0 10px 0' }}>Range Rover 2008</h1>
        <p style={{ margin: 0 }}>
          {exploded ? 'Click parts to select/deselect them.' : 'Click the car to explode view.'}
        </p>
      </div>

      {/* Selected Parts List */}
      {selectedParts.length > 0 && (
        <div style={{
          position: 'absolute',
          top: 20,
          right: 20,
          width: '300px',
          maxHeight: '80vh',
          overflowY: 'auto',
          background: 'rgba(0, 0, 0, 0.8)',
          backdropFilter: 'blur(10px)',
          borderRadius: '12px',
          padding: '20px',
          color: 'white',
          fontFamily: 'Inter, sans-serif',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <h3 style={{ marginTop: 0, borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '10px' }}>
            Selected Parts ({selectedParts.length})
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {selectedParts.map((part) => (
              <li key={part.id} style={{ marginBottom: '8px', fontSize: '14px', background: 'rgba(255,255,255,0.05)', padding: '8px', borderRadius: '4px' }}>
                <span style={{ fontWeight: 'bold', display: 'block', color: '#4facfe' }}>{part.name}</span>
                <span style={{ fontSize: '10px', opacity: 0.7 }}>ID: {part.id}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {exploded && (
        <button 
          onClick={() => { setExploded(false); setSelectedParts([]); }}
          style={{
            position: 'absolute',
            bottom: 40,
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '12px 24px',
            background: 'rgba(0, 0, 0, 0.7)',
            backdropFilter: 'blur(10px)',
            border: 'none',
            color: 'white',
            borderRadius: '30px',
            cursor: 'pointer',
            fontFamily: 'inherit',
            fontSize: '16px',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}
          onMouseOver={(e) => e.target.style.background = 'rgba(0, 0, 0, 0.8)'}
          onMouseOut={(e) => e.target.style.background = 'rgba(0, 0, 0, 0.7)'}
        >
          Reset View
        </button>
      )}
    </>
  )
}

export default App

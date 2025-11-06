import React from 'react'

const ThreeJSVisualization: React.FC = () => {
  // Simulate a heavy component that could be optimized
  const heavyComputation = () => {
    let result = 0
    for (let i = 0; i < 10000; i++) {
      result += Math.sin(i) * Math.cos(i)
    }
    return result
  }
  
  // This runs on every render - optimization opportunity!
  const computedValue = heavyComputation()
  
  return (
    <div style={{ 
      padding: '20px', 
      border: '1px solid #ddd', 
      borderRadius: '8px',
      background: 'linear-gradient(45deg, #f0f8ff, #e6f3ff)'
    }}>
      <h4>3D Visualization (Simulated)</h4>
      <div style={{
        width: '100%',
        height: '150px',
        backgroundColor: '#333',
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff'
      }}>
        <div>
          <div>🎯 3D Scene Placeholder</div>
          <div style={{ fontSize: '12px', marginTop: '8px' }}>
            Computed value: {computedValue.toFixed(2)}
          </div>
        </div>
      </div>
      <small style={{ color: '#666' }}>
        Heavy computation runs on every render - could use useMemo!
      </small>
    </div>
  )
}

export default ThreeJSVisualization
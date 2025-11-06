import React from 'react'

const AnimatedComponents: React.FC = () => {
  // Simulate components that could be optimized with proper animation libraries
  const [counter, setCounter] = React.useState(0)
  
  // Heavy animation calculation that runs frequently
  React.useEffect(() => {
    const interval = setInterval(() => {
      setCounter(prev => {
        // Unnecessary heavy computation
        let heavy = 0
        for (let i = 0; i < 1000; i++) {
          heavy += Math.sin(prev + i) * Math.cos(i)
        }
        return (prev + 1) % 100
      })
    }, 100)
    
    return () => clearInterval(interval)
  }, [])
  
  return (
    <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h4>Animated Components</h4>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
        <div style={{
          width: '50px',
          height: '50px',
          backgroundColor: `hsl(${counter * 3.6}, 70%, 50%)`,
          borderRadius: '50%',
          transform: `rotate(${counter * 3.6}deg)`,
          transition: 'all 0.1s ease'
        }} />
        <div style={{
          width: '50px',
          height: '50px',
          backgroundColor: '#007bff',
          transform: `translateX(${Math.sin(counter * 0.1) * 20}px)`,
          transition: 'transform 0.1s ease'
        }} />
        <div style={{
          width: `${30 + Math.abs(Math.sin(counter * 0.05)) * 20}px`,
          height: '50px',
          backgroundColor: '#28a745',
          transition: 'width 0.1s ease'
        }} />
      </div>
      <div style={{ fontSize: '14px' }}>
        Animation Counter: {counter}
      </div>
      <small style={{ color: '#666' }}>
        Heavy calculations in animation loop - could use better animation strategies!
      </small>
    </div>
  )
}

export default AnimatedComponents
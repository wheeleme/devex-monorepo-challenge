import React, { useMemo } from 'react'
import ThreeJSVisualizationView from './views/ThreeJSVisualizationView'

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
  const computedValue = useMemo(() => heavyComputation(), [])

    return <ThreeJSVisualizationView computedValue={computedValue} />
}

export default ThreeJSVisualization
import React from 'react'

interface HeavyChartProps {
  data?: Array<{ category: string; total: number }>
}

const HeavyChart: React.FC<HeavyChartProps> = ({ data = [] }) => {
  // Inefficient processing that runs on every render (optimization opportunity)
  const processedData = data.map(item => {
    // Unnecessary heavy computation that could be memoized
    let processed = 0
    for (let i = 0; i < 1000; i++) {
      processed += Math.random() * item.total
    }
    return { ...item, processed: processed / 1000 }
  })
  
  return (
    <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h4>Performance Metrics</h4>
      {processedData.length === 0 ? (
        <p>Loading chart data...</p>
      ) : (
        <div>
          {processedData.map((item, index) => (
            <div key={index} style={{ marginBottom: '10px' }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                marginBottom: '4px' 
              }}>
                <span>{item.category}</span>
                <span>{item.total}</span>
              </div>
              <div style={{ 
                width: '100%', 
                height: '8px', 
                backgroundColor: '#f0f0f0',
                borderRadius: '4px'
              }}>
                <div style={{
                  width: `${(item.total / 100) * 100}%`,
                  height: '100%',
                  backgroundColor: '#4CAF50',
                  borderRadius: '4px'
                }} />
              </div>
            </div>
          ))}
        </div>
      )}
      <small style={{ color: '#666' }}>
        Chart with heavy processing on every render - optimization opportunity!
      </small>
    </div>
  )
}

export default HeavyChart
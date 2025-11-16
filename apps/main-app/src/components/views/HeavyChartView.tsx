import React from 'react'

interface ProcessedItem {
    category: string
    total: number
    processed: number
}

interface HeavyChartViewProps {
    processedData: ProcessedItem[]
}

const HeavyChartView: React.FC<HeavyChartViewProps> = ({ processedData }) => {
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
                useMemo for memoized data processing
            </small>
        </div>
    )
}

export default HeavyChartView

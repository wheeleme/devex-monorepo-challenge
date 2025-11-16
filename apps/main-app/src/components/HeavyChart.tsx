import React, { useMemo } from 'react'
import HeavyChartView from "@/components/views/HeavyChartView";

interface HeavyChartProps {
  data?: Array<{ category: string; total: number }>
}

const HeavyChart: React.FC<HeavyChartProps> = ({ data = [] }) => {
    const processedData = useMemo(() => {
        return data.map(item => {
            let processed = 0
            for (let i = 0; i < 1000; i++) {
                processed += Math.random() * item.total
            }
            return { ...item, processed: processed / 1000 }
        })
    }, [data])

    return <HeavyChartView processedData={processedData} />
}

export default HeavyChart
import React, {useEffect, useRef, useState} from 'react'
import Head from 'next/head'
import dynamic from 'next/dynamic'
import { NextPage } from 'next'
import * as _ from 'lodash'
import { format } from 'date-fns'
import axios from 'axios'

// Heavy dynamic imports (optimization opportunity)
const HeavyChart = dynamic(() => import('@/components/HeavyChart'), {
  loading: () => <div style={{ padding: '20px' }}>Loading chart...</div>,
  ssr: false
})

export const LazyHeavyChart: React.FC<{ data: any }> = ({ data }) => {
    const [visible, setVisible] = useState(false)
    const wrapperRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        // Prefetch in idle time before visibility (optional)
        if ('requestIdleCallback' in window) {
            ;(window as any).requestIdleCallback(() => {
                import('@/components/HeavyChart')
            })
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true)
                    observer.disconnect()
                }
            },
            { rootMargin: '200px' }
        )
        if (wrapperRef.current) observer.observe(wrapperRef.current)
        return () => observer.disconnect()
    }, [])

    return (
        <div ref={wrapperRef}>
            {visible ? <HeavyChart data={data} /> : <div style={{ padding: '20px' }}>Chart will load when needed...</div>}
        </div>
    )
}

const ThreeJSVisualization = dynamic(() => import('@/components/ThreeJSVisualization'), {
  loading: () => <div style={{ padding: '20px' }}>Loading visualization...</div>,
  ssr: false
})

const DataGrid = dynamic(() => import('@/components/DataGrid'), {
  loading: () => <div style={{ padding: '20px' }}>Loading data...</div>,
  ssr: false
})

const AnimatedComponents = dynamic(() => import('@/components/AnimatedComponents'), {
  loading: () => <div style={{ padding: '20px' }}>Loading animations...</div>,
  ssr: false
})

interface DashboardData {
  metrics: any[]
  users: any[]
  analytics: any[]
  performance: any[]
}

const Home: NextPage = () => {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Inefficient data processing that could be optimized
  const processData = (rawData: any) => {
    // Multiple date library usage (inefficient)
    const dateFnsDate = format(new Date(), 'yyyy-MM-dd')
    
    // Heavy lodash operations
    const processedMetrics = _.chain(rawData.metrics)
      .groupBy('category')
      .mapValues((items) => _.sumBy(items, 'value'))
      .toPairs()
      .map(([key, value]) => ({ category: key, total: value }))
      .sortBy('total')
      .reverse()
      .value()

    // Unnecessary data transformations
    const processedUsers = rawData.users.map((user: any) => ({
      ...user,
      formattedDate: format(new Date(), 'yyyy-MM-dd'),
      dateFnsFormatted: format(new Date(user.createdAt), 'PPP'),
      processedAt: new Date().toISOString()
    }))

    return {
      metrics: processedMetrics,
      users: processedUsers,
      analytics: rawData.analytics,
      performance: rawData.performance,
      dates: { dateFnsDate }
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        
        // Multiple API calls that could be optimized
        const [metricsResponse, usersResponse, analyticsResponse, performanceResponse] = await Promise.all([
          axios.get('/api/metrics'),
          axios.get('/api/users'),
          axios.get('/api/analytics'),
          axios.get('/api/performance')
        ])

        const rawData = {
          metrics: metricsResponse.data,
          users: usersResponse.data,
          analytics: analyticsResponse.data,
          performance: performanceResponse.data
        }

        // Heavy processing on the client side
        const processedData = processData(rawData)
        setData(processedData)
      } catch (err) {
        setError('Failed to load dashboard data')
        console.error('Dashboard error:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <div>Loading dashboard...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ padding: '40px', color: 'red' }}>
        <h2>Error: {error}</h2>
      </div>
    )
  }

  return (
    <>
      <Head>
        <title>DevEx Dashboard - Optimization Challenge</title>
        <meta name="description" content="Dashboard with optimization opportunities" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: '#333' }}>
          📊 Performance Dashboard
        </h1>
        
        <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))' }}>
          <div>
            <h2 style={{ marginBottom: '10px' }}>Performance Metrics</h2>
            <LazyHeavyChart data={data?.metrics} />
          </div>
          
          <div>
            <h2 style={{ marginBottom: '10px' }}>3D Visualization</h2>
            <ThreeJSVisualization />
          </div>
        </div>
        
        <div style={{ marginTop: '20px' }}>
          <h2 style={{ marginBottom: '10px' }}>User Data</h2>
          <DataGrid data={data?.users} />
        </div>
        
        <div style={{ marginTop: '20px' }}>
          <h2 style={{ marginBottom: '10px' }}>Live Animations</h2>
          <AnimatedComponents />
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <button 
            style={{ 
              padding: '12px 24px', 
              fontSize: '16px', 
              backgroundColor: '#007bff', 
              color: 'white', 
              border: 'none', 
              borderRadius: '6px',
              cursor: 'pointer'
            }}
            onClick={() => window.location.reload()}
          >
            🔄 Refresh Data
          </button>
        </div>
        
        <div style={{ marginTop: '40px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
          <h3>🎯 Optimization Opportunities</h3>
          <ul style={{ lineHeight: '1.6' }}>
            <li>Build performance could be improved (check next.config.js)</li>
            <li>Heavy dependencies loaded (moment + date-fns redundancy)</li>
            <li>Components with performance issues (unnecessary re-renders)</li>
            <li>Test suite could be faster (check Jest configuration)</li>
            <li>Missing development tooling for better DX</li>
          </ul>
        </div>
      </div>
    </>
  )
}

export default Home
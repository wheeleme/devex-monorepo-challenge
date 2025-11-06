import { NextApiRequest, NextApiResponse } from 'next'

// Mock data that could be optimized (simulating API calls)
const generateMockMetrics = () => {
  const categories = ['performance', 'reliability', 'security', 'usability', 'scalability']
  
  return categories.map(category => ({
    category,
    total: Math.floor(Math.random() * 100) + 50,
    trend: Math.random() > 0.5 ? 'up' : 'down'
  }))
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // Simulate slow API response (optimization opportunity)
  setTimeout(() => {
    res.status(200).json(generateMockMetrics())
  }, 800) // Intentionally slow
}
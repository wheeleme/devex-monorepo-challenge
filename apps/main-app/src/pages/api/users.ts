import { NextApiRequest, NextApiResponse } from 'next'

// Mock user data 
const generateMockUsers = () => {
  const names = ['Alice Johnson', 'Bob Smith', 'Carol Davis', 'David Wilson', 'Emma Brown']
  
  return names.map((name, index) => ({
    id: index + 1,
    name,
    email: `${name.split(' ')[0].toLowerCase()}@company.com`,
    createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
  }))
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // Another intentionally slow response
  setTimeout(() => {
    res.status(200).json(generateMockUsers())
  }, 600)
}
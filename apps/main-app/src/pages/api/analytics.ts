import { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json([
    { id: 1, name: 'Page Views', value: 12500 },
    { id: 2, name: 'User Sessions', value: 3200 },  
    { id: 3, name: 'Bounce Rate', value: 45 }
  ])
}
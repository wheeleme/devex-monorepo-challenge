import { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json([
    { metric: 'response_time', value: 245, unit: 'ms' },
    { metric: 'throughput', value: 1200, unit: 'req/min' },
    { metric: 'error_rate', value: 0.5, unit: '%' }
  ])
}
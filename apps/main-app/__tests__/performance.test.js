/**
 * Simple but slow test suite - optimization opportunities available!
 */

// Heavy imports that slow down test startup (could be optimized)
// Mock lodash locally - only affects this test file
jest.mock('lodash', () => ({
    ...jest.requireActual('lodash'),
    // Keep the heavy operations for performance testing
}))

describe('Application Performance Tests', () => {
  // Slow setup that runs before each test (optimization opportunity)
  beforeEach(async () => {
    // Artificial delay that adds up across tests
    await new Promise(resolve => setTimeout(resolve, 100))
    
    // Heavy computation in setup (could be moved or memoized)
    let result = 0
    for (let i = 0; i < 5000; i++) {
      result += Math.random() * i
    }
    
    console.log('Test setup complete')
  })

  test('should process data with lodash (inefficiently)', () => {
      const _ = require('lodash')
      const testData = [
      { id: 1, name: 'Test 1', category: 'A', value: 10 },
      { id: 2, name: 'Test 2', category: 'B', value: 20 },
      { id: 3, name: 'Test 3', category: 'A', value: 30 },
    ]
    
    // Inefficient lodash usage (optimization opportunity)
    const processed = _.chain(testData)
      .groupBy('category')
      .mapValues(items => _.sumBy(items, 'value'))
      .toPairs()
      .map(([key, value]) => ({ category: key, total: value }))
      .sortBy('total')
      .reverse()
      .value()
    
    expect(processed).toHaveLength(2)
    expect(processed[0].category).toBe('A')
  })

  test('should handle date operations (with redundant libraries)', () => {
    const testDate = '2023-01-01'
    
    // Using both moment and built-in Date (redundant)
    const jsDateFormatted = new Date(testDate).toISOString().split('T')[0]
    
    expect(jsDateFormatted).toBe('2023-01-01')
  })

    test('should perform heavy computation (unoptimized)', async () => {
        // Heavy computation that could be optimized
        let heavyResult = 0
        for (let i = 0; i < 10000; i++) {
            heavyResult += Math.sin(i) * Math.cos(i)
        }

        // Artificial async delay
        await new Promise(resolve => setTimeout(resolve, 50))

        expect(typeof heavyResult).toBe('number')
    })

    test('should test array operations (inefficiently)', () => {
        const largeArray = Array.from({ length: 1000 }, (_, i) => ({
            id: i,
            value: Math.random() * 100,
            processed: false
        }))

        // Inefficient processing (multiple loops instead of single pass)
        const filtered = largeArray.filter(item => item.value > 50)
        const mapped = filtered.map(item => ({ ...item, processed: true }))
        const sorted = mapped.sort((a, b) => b.value - a.value)
        const final = sorted.slice(0, 10)

        expect(final).toHaveLength(10)
        expect(final[0].processed).toBe(true)
    })

    test('should test component logic (mocked)', () => {
        // Mock component test without actual rendering
        const mockProps = {
            data: [
                { category: 'test', total: 100 },
                { category: 'example', total: 200 }
            ]
        }

        // Simulate heavy component processing
        const processedData = mockProps.data.map(item => {
            let processed = 0
            for (let i = 0; i < 1000; i++) {
                processed += Math.random() * item.total
            }
            return { ...item, processed: processed / 1000 }
        })

        expect(processedData).toHaveLength(2)
        expect(processedData[0].processed).toBeGreaterThan(0)
    })
})
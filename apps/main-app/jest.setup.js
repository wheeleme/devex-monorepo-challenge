// Jest setup file - working without external dependencies
// Simplified setup for performance testing

// Slow setup that runs before every test file
global.beforeAll(async () => {
  // Simulate slow global setup
  await new Promise(resolve => setTimeout(resolve, 100))
})

// Mock heavy modules globally (could be optimized)
jest.mock('lodash', () => ({
  ...jest.requireActual('lodash'),
  // Keep the heavy operations for performance testing
}))

jest.mock('moment', () => {
  const moment = jest.requireActual('moment')
  return moment
})

// Slow console override that affects all tests
const originalConsole = global.console
global.console = {
  ...originalConsole,
  log: (...args) => {
    // Add artificial delay to console.log (bad for test performance)
    setTimeout(() => originalConsole.log(...args), 1)
  },
  error: (...args) => {
    setTimeout(() => originalConsole.error(...args), 1)
  },
}
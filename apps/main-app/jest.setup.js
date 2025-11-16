// Jest setup file - working without external dependencies
// Simplified setup for performance testing

// Slow setup that runs before every test file
global.beforeAll(async () => {
  // Simulate slow global setup
  await new Promise(resolve => setTimeout(resolve, 100))
})
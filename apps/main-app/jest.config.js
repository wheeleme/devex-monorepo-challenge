module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1'
  },
  collectCoverage: true,
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html'],
  testMatch: ['**/__tests__/**/*.test.{js,jsx,ts,tsx}'],
  verbose: true,
  // Use 50% of available CPU cores for the test runner
  // This is useful for CI environments where you have multiple cores available
  // Full CPU usage can cause issues with other processes running on the machine
  maxWorkers: '50%',
  // Cache test results for faster re-runs
  cache: true,
  cacheDirectory: '.jest-cache',
  // Ignore test files in node_modules and .next directories to reduce test execution time
  testPathIgnorePatterns: ['/node_modules/', '/.next/'],
  coveragePathIgnorePatterns: ['/node_modules/', '/__tests__/'],

};
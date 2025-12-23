import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    testTimeout: 60000, // 60 seconds for browser tests
    hookTimeout: 30000, // 30 seconds for setup/teardown
    reporters: ['verbose', 'html'],
    outputFile: {
      html: './test-results/index.html'
    }
  }
})

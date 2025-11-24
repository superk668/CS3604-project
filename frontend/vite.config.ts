import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    restoreMocks: true,
    mockReset: true,
    clearMocks: true,
    sequence: { shuffle: true },
    coverage: {
      provider: 'istanbul',
      reporter: ['text', 'html']
    }
  }
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// Multi-page build: a landing page plus three independent demo sites.
export default defineConfig({
  base: '/pixelcraft/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        restaurant: resolve(import.meta.dirname, 'restaurant/index.html'),
        salon: resolve(import.meta.dirname, 'salon/index.html'),
        construction: resolve(import.meta.dirname, 'construction/index.html'),
      },
    },
  },
})

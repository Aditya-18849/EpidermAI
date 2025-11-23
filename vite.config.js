import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
  server: {
    port: 5173,
    host: '0.0.0.0',
    cors: true,
    middlewareMode: false
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: true,
      mangle: true
    }
  },
  preview: {
    port: 5173,
    host: '0.0.0.0'
  }
})

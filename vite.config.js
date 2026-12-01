import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const config = {
    plugins: [react()],
    base: '/',
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'three-vendor': ['three'],
          },
        },
      },
    },
  }

  if (command !== 'serve') {
    config.base = '/Praveenportfolio/'
  }

  return config
})

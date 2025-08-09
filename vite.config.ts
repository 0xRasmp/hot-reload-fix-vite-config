import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      usePolling: true, // force polling to detect changes in /mnt/c
      interval: 100,    // check every 100ms
    },
  },
})

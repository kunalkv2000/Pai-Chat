import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173
  },
  allowedHosts: [
    '192.168.0.103',
    '172.31.48.1'
  ]
})

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // server: {
  //   host: '0.0.0.0', // Listen on all IPs, including localhost and network interfaces
  //   port: 5173,      // Optionally specify the port if different from default
  // }
})

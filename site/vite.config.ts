import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // never inline assets as data: URIs, so the CSP can stay 'self'-only
    assetsInlineLimit: 0,
    // the lazy three.js chunk is expected to be large; the initial bundle is what's budgeted
    chunkSizeWarningLimit: 1000,
  },
})

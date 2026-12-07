import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base = repo name, because GitHub Pages serves this at /EztelArchuserbtw71/
export default defineConfig({
  base: '/EztelArchuserbtw71/',
  plugins: [react(), tailwindcss()],
})

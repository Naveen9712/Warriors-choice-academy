import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base: './' keeps asset paths relative so the build runs from any static host or sub-folder.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})

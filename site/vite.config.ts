import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves the repository root, so the build is written there.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: { outDir: '..', emptyOutDir: false },
})

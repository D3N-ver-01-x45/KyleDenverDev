import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative paths: the site works on github.io/<anything>/ without changes.
  base: './',
  plugins: [react(), tailwindcss()],
})

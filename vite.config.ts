import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // ⚠️ Remplace 'story-scryer' par le nom exact de ton repo GitHub
  base: '/story-scryer/',
  plugins: [
    react(),
    tailwindcss(),
  ],
})

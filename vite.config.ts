import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Konfigurasi plugin React dan Tailwind CSS
export default defineConfig({
  plugins: [react(), tailwindcss()],
})

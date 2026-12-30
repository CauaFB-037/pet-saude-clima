import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/pet-saude-clima/',
  plugins: [react()],
})
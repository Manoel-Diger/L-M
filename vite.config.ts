import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  base: '/L-M/', // Fix para o GitHub Pages encontrar os arquivos JS, CSS e favicon
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
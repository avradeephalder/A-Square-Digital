import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isPreview }) => ({
  plugins: [react()],
  base: '/',
  server: isPreview ? {} : { headers: { 'X-Robots-Tag': 'noindex' } },
  // Serve actual static documents on preview. Development uses one React entry.
  appType: isPreview ? 'mpa' : 'spa',
}))
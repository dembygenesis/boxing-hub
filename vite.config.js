import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base is '/boxing-hub/' for the production build (GitHub Pages project site),
// and '/' for local dev so the dev server stays at the root.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/boxing-hub/' : '/',
  server: { open: true, port: 5187 },
}))

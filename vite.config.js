import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' keeps the built asset paths relative, so the same build works on a
// GitHub Pages project site (username.github.io/my-pages/) and on a custom domain.
export default defineConfig({
  base: './',
  plugins: [react()],
})

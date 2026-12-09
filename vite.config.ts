import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  // Must match the GitHub Pages project path: https://c3bdol.github.io/ecommerce/
  // Change to '/' if this is ever served from a domain root or custom domain.
  base: '/ecommerce/',
  plugins: [react(), tailwindcss()],
})

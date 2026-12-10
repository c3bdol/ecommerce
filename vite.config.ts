import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  // Must match the GitHub Pages project path: https://c3bdol.github.io/ecommerce/
  // Change to '/' if this is ever served from a domain root or custom domain.
  //
  // NOTE: `base` alone does NOT fix <img src="/assets/..."> literals — Vite
  // never rewrites plain strings in code. Every asset URL must go through
  // `assetUrl()` in src/lib/asset.ts, which prefixes this base at runtime.
  base: '/ecommerce/',
  plugins: [react(), tailwindcss()],
})

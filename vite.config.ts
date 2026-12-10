import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

/**
 * Vite only rewrites asset URLs that pass *through* the bundler: `import`
 * statements, `url()` in CSS, and tags inside index.html. Plain string
 * literals such as `src="/assets/figma/x.svg"` are opaque to it and ship
 * verbatim — so on a project site served under a sub-path they resolve to
 * `https://user.github.io/assets/...` instead of `.../ecommerce/assets/...`
 * and 404 out.
 *
 * This rewrites those literals in the emitted bundle, prefixing them with
 * the resolved `base`. Runs after JSX is compiled, so it only ever sees
 * ordinary string literals (backticks, " or ') — never markup.
 */
function prefixAbsoluteAssetPaths(): Plugin {
  let base = '/'
  return {
    name: 'prefix-absolute-asset-paths',
    configResolved(config) {
      base = config.base
    },
    // `renderChunk` rather than `generateBundle`: chunk hashes are derived from
    // the code at this stage, so the rewritten content changes the filename and
    // browsers can't be handed the old broken bundle from cache.
    renderChunk(code) {
      if (base === '/' || base === '') return null
      const next = code.replace(/(["'`])\/assets\//g, `$1${base}assets/`)
      return next === code ? null : { code: next }
    },
  }
}

export default defineConfig({
  // Must match the GitHub Pages project path: https://c3bdol.github.io/ecommerce/
  // Change to '/' if this is ever served from a domain root or custom domain.
  base: '/ecommerce/',
  plugins: [prefixAbsoluteAssetPaths(), react(), tailwindcss()],
})

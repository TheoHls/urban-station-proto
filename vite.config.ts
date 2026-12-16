import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

/* Mise en ligne sur GitHub Pages : le site est servi sous /<nom-du-repo>/.
   En build, on préfixe les chemins d'images écrits en dur ("/images/...") par ce sous-dossier.
   En local (npm run dev), rien ne change. */
const BASE = process.env.PAGES_BASE ?? '/'

const prefixAssets = (): Plugin => ({
  name: 'prefix-public-assets',
  apply: 'build',
  transform(code, id) {
    if (BASE === '/' || !/\/src\/.*\.tsx?$/.test(id)) return
    return code.replace(/(["'`(])\/images\//g, `$1${BASE}images/`)
  },
})

export default defineConfig({
  base: BASE,
  plugins: [react(), tailwindcss(), prefixAssets()],
})

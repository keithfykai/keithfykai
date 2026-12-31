import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const HOME_TITLE = 'Keith Lim | Engineer in Singapore'
const HOME_DESCRIPTION = 'Keith Lim is an engineer at DSTA in Singapore, working across full stack web development, cloud computing and AI.'
const HOME_URL = 'https://keithfykai.github.io/keithfykai/'

// GitHub Pages only serves files that exist, so opening /projects directly needs a real page there.
// It gets its own title and link preview. 404.html lets the app show its own "not found" page.
function githubPages() {
  return {
    name: 'github-pages',
    apply: 'build',
    async closeBundle() {
      const home = await readFile('dist/index.html', 'utf8')
      for (const text of [HOME_TITLE, HOME_DESCRIPTION, `"${HOME_URL}"`]) {
        if (!home.includes(text)) throw new Error(`index.html no longer contains: ${text}`)
      }
      const projects = home
        .replaceAll(HOME_TITLE, 'Projects | Keith Lim')
        .replaceAll(HOME_DESCRIPTION, 'Projects by Keith Lim: Cyclical, an endurance training app with an AI coach, plus Educational Tutor Bot, TravelLog and GoWhere.')
        .replaceAll(`"${HOME_URL}"`, `"${HOME_URL}projects/"`)
      await mkdir('dist/projects', { recursive: true })
      await writeFile('dist/projects/index.html', projects)
      await writeFile('dist/404.html', home.replace(/\s*<link rel="canonical".*?>/, '\n    <meta name="robots" content="noindex" />'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    githubPages(),
  ],
  base: '/keithfykai/'
})

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

// BASE_PATH lets the same build target GitHub Pages (/baibhavsingh/)
// or a root domain such as Vercel / a custom domain (/).
const base = process.env.BASE_PATH ?? '/'

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      // Two pages: the portfolio home and the Kathmandu ride (/kathmandu/).
      input: {
        main: page('./index.html'),
        kathmandu: page('./kathmandu/index.html'),
      },
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three/')) return 'three-core'
          if (id.includes('@react-three')) return 'r3f'
          return undefined
        },
      },
    },
  },
})

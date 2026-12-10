import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const BASE_PATH = process.env.VITE_BASE_PATH || '/latido-oncologico/'

export default defineConfig({
  base: BASE_PATH,
  plugins: [
    react(),
    {
      name: 'redirect-root-to-base',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === '/' && BASE_PATH !== '/') {
            res.writeHead(302, { Location: BASE_PATH })
            res.end()
            return
          }
          next()
        })
      },
    },
  ],
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) {
            return 'three-vendor'
          }
        },
      },
    },
  },
})

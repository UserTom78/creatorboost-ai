import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import path from "path";


// IMPORTANT (GitHub Pages):
// Set `base` to "/<your-repo-name>/" before deploying, e.g. "/creatorboost-ai/".
// If you deploy to a custom domain or to <username>.github.io root repo, set base to "/".
const REPO_NAME = 'creatorboost-ai'

export default defineConfig({
  base: `/${REPO_NAME}/`,
resolve: {
  alias: {
    "@": path.resolve(__dirname, "./src"),
  },
},
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'robots.txt'],
      manifest: {
        name: 'CreatorBoost AI',
        short_name: 'CreatorBoost',
        description: 'AI-assisted toolkit for YouTube creators',
        theme_color: '#0E0F13',
        background_color: '#0E0F13',
        display: 'standalone',
        start_url: `/${REPO_NAME}/`,
        scope: `/${REPO_NAME}/`,
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' }
        ]
      }
    })
  ],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          query: ['@tanstack/react-query']
        }
      }
    }
  },
  server: {
    port: 5173
  }
})

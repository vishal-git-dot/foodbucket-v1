import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'FoodBucket',
        short_name: 'FoodBucket',
        description: 'A shared food bucket list for you and your friends.',
        theme_color: '#FF5A3C',
        background_color: '#FFF6EC',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' }
        ]
      },
      workbox: {
        // Keep the app shell fresh, but cache food photos aggressively so the
        // grid loads instantly and burns almost no data on repeat visits.
        globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
        runtimeCaching: [
          {
            urlPattern: ({ url }) =>
              url.hostname.includes('themealdb.com') ||
              url.hostname.includes('pixabay.com') ||
              url.hostname.includes('googleusercontent.com'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'foodbucket-images',
              expiration: {
                maxEntries: 400,
                maxAgeSeconds: 60 * 60 * 24 * 60 // 60 days
              },
              cacheableResponse: { statuses: [0, 200] }
            }
          }
        ]
      }
    })
  ],
  server: {
    port: 5173
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          firebase: ['firebase/app', 'firebase/auth', 'firebase/database'],
          motion: ['framer-motion'],
          icons: ['lucide-react']
        }
      }
    }
  }
})

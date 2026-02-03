import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  root: './src',
  build: {
    outDir: '../dist',
    minify: false,
    emptyOutDir: true,
  },
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'mask-icon.svg', 'assets/**/*'],
      manifest: {
        name: 'F1 Hub 2026',
        short_name: 'F1 Hub',
        description: 'Formula 1 Dashboard & Standings',
        theme_color: '#E10600',
        background_color: '#15151E',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          {
            src: 'assets/icon/favicon.ico',
            sizes: '64x64 32x32 24x24 16x16',
            type: 'image/x-icon'
          }
        ]
      }
    })
  ],
})

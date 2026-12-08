import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.svg', 'favicon.ico'],
        manifest: {
          name: 'Dzen',
          short_name: 'Dzen',
          description: 'Каталог приходів і продуктів',
          lang: 'uk',
          start_url: '/',
          scope: '/',
          display: 'standalone',
          background_color: '#f7f9f8',
          theme_color: '#79bd36',
          icons: [
            { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
            { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          ],
        },
        workbox: {
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/api/, /^\/socket\.io/],
        },
        devOptions: {
          enabled: true,
        },
      }),
    ],
    server: {
      host: env.CLIENT_HOST || 'localhost',
      port: Number(env.CLIENT_PORT || 5173),
    },
    test: {
      environment: 'node',
      include: ['src/**/*.test.ts', 'src/**/*.test.tsx', 'server/**/*.test.js'],
    },
  }
})

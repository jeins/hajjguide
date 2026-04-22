import path from 'node:path'
import { promises as fs } from 'node:fs'
import { fileURLToPath } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dataDirectory = path.resolve(__dirname, 'public/data')

function adminFileSavePlugin() {
  return {
    name: 'admin-file-save',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url !== '/__admin/save-json') {
          next()
          return
        }

        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Method not allowed' }))
          return
        }

        const chunks: Buffer[] = []

        try {
          for await (const chunk of req) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
          }

          const rawBody = Buffer.concat(chunks).toString('utf8')
          const payload = JSON.parse(rawBody) as {
            filename?: unknown
            data?: unknown
          }

          const filename = typeof payload.filename === 'string' ? payload.filename : ''

          if (!/^[A-Za-z0-9._-]+\.json$/i.test(filename)) {
            res.statusCode = 400
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Invalid filename' }))
            return
          }

          const targetPath = path.resolve(dataDirectory, filename)

          if (!targetPath.startsWith(dataDirectory)) {
            res.statusCode = 400
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Invalid target path' }))
            return
          }

          const content = `${JSON.stringify(payload.data ?? null, null, 2)}\n`
          await fs.writeFile(targetPath, content, 'utf8')

          res.statusCode = 200
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: true, filename }))
        } catch (error) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(
            JSON.stringify({
              error: error instanceof Error ? error.message : 'Failed to save file',
            })
          )
        }
      })
    },
  }
}

function patchPwaManifestPlugin() {
  return {
    name: 'patch-pwa-manifest',
    async closeBundle() {
      const manifestPath = path.resolve(__dirname, 'dist/manifest.webmanifest')
      const indexHtmlPath = path.resolve(__dirname, 'dist/index.html')

      try {
        const manifestRaw = await fs.readFile(manifestPath, 'utf8')
        const manifest = JSON.parse(manifestRaw) as {
          id?: string
          start_url?: string
          scope?: string
          icons?: Array<{
            src?: string
            sizes?: string
            type?: string
            purpose?: string
          }>
        }

        manifest.id = './'
        manifest.start_url = './'
        manifest.scope = './'
        manifest.icons = [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'pwa-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ]

        await fs.writeFile(manifestPath, JSON.stringify(manifest), 'utf8')
      } catch (error) {
        console.warn(
          '[patch-pwa-manifest] Failed to update manifest.webmanifest:',
          error instanceof Error ? error.message : error
        )
      }

      try {
        const indexHtml = await fs.readFile(indexHtmlPath, 'utf8')
        const sanitizedHtml = indexHtml.replace(
          /<script id="vite-plugin-pwa:register-sw"[^>]*><\/script>/,
          ''
        )

        await fs.writeFile(indexHtmlPath, sanitizedHtml, 'utf8')
      } catch (error) {
        console.warn(
          '[patch-pwa-manifest] Failed to update index.html:',
          error instanceof Error ? error.message : error
        )
      }
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    adminFileSavePlugin(),
    VitePWA({
      registerType: 'prompt',
      strategies: 'generateSW',
      injectRegister: false,
      includeAssets: [
        'favicon.ico',
        'apple-touch-icon.png',
        'pwa-192x192.png',
        'pwa-512x512.png',
        'pwa-maskable-512x512.png',
        'icons/*.png',
      ],
      manifest: {
        id: './',
        name: 'Teman Haji',
        short_name: 'Teman Haji',
        description: 'Panduan ibadah haji: doa, dzikir, manasik, dan ziyarah.',
        theme_color: '#01696f',
        background_color: '#f2f2f7',
        display: 'standalone',
        orientation: 'portrait',
        start_url: './',
        scope: './',
        lang: 'id',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'pwa-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        navigateFallback: 'index.html',
        runtimeCaching: [
          {
            urlPattern: /\/data\/.*\.json$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'json-data-cache',
              expiration: {
                maxEntries: 20,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'font-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'font-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: /\.(?:png|jpg|jpeg|svg|gif|webp|ico)$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'image-cache',
              expiration: {
                maxEntries: 60,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
    }),
    patchPwaManifestPlugin(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})

import path from 'node:path'
import { promises as fs } from 'node:fs'
import { fileURLToPath } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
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

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), adminFileSavePlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})

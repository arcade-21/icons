import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const SITE = join(ROOT, 'site')
const PORT = Number(process.env.PORT ?? 4173)

const CONTENT_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
}

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url ?? '/', 'http://localhost')

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, { allow: 'GET, HEAD' })
      response.end('Method not allowed')
      return
    }

    let pathname = decodeURIComponent(url.pathname)
    if (pathname === '/') pathname = '/index.html'

    const safe = normalize(pathname).replace(/^[/\\]+/, '')
    if (safe.split(/[/\\]/).includes('..')) {
      response.writeHead(403)
      response.end('Forbidden')
      return
    }

    const file = join(SITE, safe)
    const data = await readFile(file)

    response.writeHead(200, {
      'content-type': CONTENT_TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream',
      'cache-control': 'no-cache',
    })
    response.end(request.method === 'HEAD' ? undefined : data)
  } catch (error) {
    const notFound = (error as NodeJS.ErrnoException).code === 'ENOENT'
    response.writeHead(notFound ? 404 : 500, { 'content-type': 'text/plain; charset=utf-8' })
    response.end(notFound ? 'Not found' : 'Internal server error')
    if (!notFound) console.error(error)
  }
})

server.listen(PORT, () => {
  console.log(`Arcade 21 Icons gallery: http://localhost:${PORT}`)
  console.log(`  manifest: http://localhost:${PORT}/icons.json`)
  console.log(`  icon:     http://localhost:${PORT}/icons/alert.svg`)
  console.log(`  sprite:   http://localhost:${PORT}/sprite.svg`)
})

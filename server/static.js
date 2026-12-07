import { createReadStream, existsSync, statSync } from 'node:fs'
import { extname, isAbsolute, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const distDir = join(fileURLToPath(new URL('..', import.meta.url)), 'dist')

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
}

const insideDist = (filePath) => {
  const fromRoot = relative(distDir, filePath)
  return fromRoot === '' || (!fromRoot.startsWith('..') && !isAbsolute(fromRoot))
}

const resolveClientFile = (pathname) => {
  let decoded = ''
  try {
    decoded = decodeURIComponent(pathname)
  } catch {
    return null
  }

  const filePath = join(distDir, decoded.replace(/^[/\\]+/, ''))
  if (!insideDist(filePath)) return null
  if (existsSync(filePath) && statSync(filePath).isFile()) return filePath

  const indexPath = join(distDir, 'index.html')
  return existsSync(indexPath) ? indexPath : null
}

export const serveClient = (req, res, pathname) => {
  if (req.method !== 'GET') {
    res.writeHead(404, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ message: 'Not found' }))
    return
  }

  const filePath = resolveClientFile(pathname)
  if (!filePath) {
    res.writeHead(404, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ message: 'Not found' }))
    return
  }

  res.writeHead(200, {
    'Content-Type': types[extname(filePath)] ?? 'application/octet-stream',
  })
  createReadStream(filePath).pipe(res)
}

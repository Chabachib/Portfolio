import { createServer } from 'node:http'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { extname, join, resolve, sep } from 'node:path'

const root = resolve('out')
const port = Number(process.env.PORT || 4173)
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2', '.pdf': 'application/pdf' }

if (!existsSync(join(root, 'index.html'))) {
  console.error('Build the portfolio first with npm run build, then run npm run preview.')
  process.exit(1)
}

const server = createServer((request, response) => {
  let path
  try {
    path = resolve(root, `.${decodeURIComponent(new URL(request.url || '/', 'http://localhost').pathname)}`)
  } catch {
    response.writeHead(400).end('Invalid URL')
    return
  }
  if (path !== root && !path.startsWith(root + sep)) {
    response.writeHead(403).end('Forbidden')
    return
  }
  if (existsSync(path) && statSync(path).isDirectory()) path = join(path, 'index.html')
  let status = 200
  if (!existsSync(path) || !statSync(path).isFile()) {
    path = join(root, '404.html')
    status = 404
  }
  if (!existsSync(path)) {
    response.writeHead(404).end('Not found')
    return
  }
  response.writeHead(status, { 'Content-Type': types[extname(path)] || 'application/octet-stream', 'Cache-Control': 'no-store' })
  if (request.method === 'HEAD') { response.end(); return }
  createReadStream(path).on('error', () => response.destroy()).pipe(response)
})

server.listen(port, '127.0.0.1', () => console.log(`Portfolio preview: http://127.0.0.1:${port}`))
server.on('error', (error) => { console.error(error.message); process.exitCode = 1 })

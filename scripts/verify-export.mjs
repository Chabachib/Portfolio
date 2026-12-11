import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'

const root = resolve('out')
assert(existsSync(join(root, 'index.html')), 'Build the site with npm run build first.')

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((item) => {
    const path = join(directory, item.name)
    return item.isDirectory() ? walk(path) : [path]
  })
}

const files = walk(root)
const pages = files.filter((path) => extname(path) === '.html')
const css = files.filter((path) => extname(path) === '.css')
let references = 0

function verifyReference(value, owner) {
  if (!value.startsWith('/') || value.startsWith('//')) return
  const pathname = decodeURIComponent(value.split(/[?#]/)[0])
  const path = resolve(root, `.${pathname}`)
  assert(path.startsWith(root), `Reference escapes the export: ${value}`)
  const found = existsSync(path) && (statSync(path).isFile() || existsSync(join(path, 'index.html')))
  assert(found, `Missing local target ${value} in ${owner}`)
  references += 1
}

for (const path of pages) {
  const html = readFileSync(path, 'utf8')
  assert(html.includes('id="main-content"'), `Missing main landmark in ${path}`)
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `Expected one primary heading in ${path}`)
  assert(/<title>[^<]+<\/title>/.test(html), `Missing title in ${path}`)
  for (const image of html.matchAll(/<img\b[^>]*>/g)) assert(/\balt="/.test(image[0]), `Missing image alt attribute in ${path}`)
  for (const match of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) verifyReference(match[1], path)
}

for (const path of css) {
  const text = readFileSync(path, 'utf8')
  for (const match of text.matchAll(/url\(["']?([^\s\)"']+)["']?\)/g)) {
    if (match[1].startsWith('/')) verifyReference(match[1], path)
    else if (!/^(data:|https?:)/.test(match[1])) assert(existsSync(resolve(dirname(path), match[1].split(/[?#]/)[0])), `Missing CSS asset ${match[1]}`)
  }
}

const workDirectory = join(root, 'work')
const stories = existsSync(workDirectory) ? readdirSync(workDirectory, { withFileTypes: true }).filter((entry) => entry.isDirectory()) : []
assert.equal(stories.length, 0, 'Projects should stay on the home page, without separate detail pages.')
const home = readFileSync(join(root, 'index.html'), 'utf8')
assert(!/href="\/work\//.test(home), 'The home page should not link to removed project pages.')
console.log(`Verified the single-page portfolio, ${pages.length} HTML files, ${references} local references, and ${css.length} stylesheet(s).`)

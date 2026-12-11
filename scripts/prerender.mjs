import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createServer } from 'vite'
import { aliases, pages, site } from '../src/data/routes.js'

const template = await readFile('dist/index.html', 'utf8')
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' })
try {
  const { render } = await server.ssrLoadModule('/src/render.jsx')
  for (const [path, [name, description]] of Object.entries({ ...pages, '/404.html': ['Page not found', 'Return to the portfolio.'] })) {
    const title = escape(name + ' | Shiva Prakash')
    const canonical = site + path
    const image = path.startsWith('/projects/doc-blossoms/') ? '/work/blossoms.webp' : '/work/portrait.webp'
    const metadata = [
      '<title>' + title + '</title>',
      '<meta name="description" content="' + escape(description) + '">',
      '<meta property="og:title" content="' + title + '">',
      '<meta property="og:description" content="' + escape(description) + '">',
      '<meta property="og:image" content="' + site + image + '">',
      path === '/404.html' ? '<meta name="robots" content="noindex">' :
        '<link rel="canonical" href="' + canonical + '"><meta property="og:url" content="' + canonical + '">',
    ].join('\n    ')
    const html = template.replace('<title>Shiva Prakash</title>', () => metadata)
      .replace('<div id="root"></div>', () => '<div id="root">' + render(path) + '</div>')
    const directory = path === '/404.html' ? 'dist' : join('dist', path)
    await mkdir(directory, {recursive: true})
    await writeFile(join(directory, path === '/404.html' ? '404.html' : 'index.html'), html)
  }
  for (const [path, target] of Object.entries(aliases)) {
    const directory = join('dist', path)
    await mkdir(directory, {recursive: true})
    const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Continue | Shiva Prakash</title><meta http-equiv="refresh" content="0; url=' + target + '"><link rel="canonical" href="' + site + target.split('#')[0] + '"></head><body><a href="' + target + '">Continue to ' + target + '</a></body></html>'
    await writeFile(join(directory, 'index.html'), html)
  }
} finally {
  await server.close()
}

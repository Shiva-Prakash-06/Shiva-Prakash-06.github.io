import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import { join } from 'node:path'
import { aliases, pages, site } from '../src/data/routes.js'

// Check the artifact Pages serves. A dev server can mask missing routes with its SPA fallback.
async function fileAt(pathname) {
  const path = join('dist', pathname)
  return (await stat(path)).isDirectory() ? join(path, 'index.html') : path
}

for (const path of Object.keys(pages)) {
  const html = await readFile(await fileAt(path), 'utf8')
  assert.match(html, /<h1[ >]/, path + ' must contain its rendered heading')
  assert.ok(html.includes('rel="canonical" href="' + site + path + '"'), path)
  for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const target = new URL(href, site + path)
    if (target.origin !== site) continue
    const file = await fileAt(target.pathname)
    if (target.hash) {
      const destination = await readFile(file, 'utf8')
      assert.ok(destination.includes('id="' + target.hash.slice(1) + '"'), path + ' → ' + href)
    }
  }
}
for (const [path, destination] of Object.entries(aliases)) {
  const html = await readFile(await fileAt(path), 'utf8')
  assert.ok(html.includes('http-equiv="refresh" content="0; url=' + destination + '"'), path)
  await fileAt(destination.split('#')[0])
}
assert.match(await readFile('dist/404.html', 'utf8'), /Page not found/)
assert.equal((await readFile('dist/resume.pdf')).subarray(0, 5).toString(), '%PDF-')
console.log('Verified static pages, links, fragment targets, legacy routes and résumé PDF.')

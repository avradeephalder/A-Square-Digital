import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import config from '../site.config.js'
import { pages, missingPage } from '../src/pages.js'
import { contact } from '../src/enquiry.js'
import { productionOrigin } from './metadata.mjs'

const preview = process.argv.includes('--preview')
const folder = preview ? 'dist-preview' : 'dist'
const origin = preview ? null : productionOrigin(config.origin)
const read = (file) => readFileSync(join(folder, file), 'utf8')
const docs = new Map(
  [...pages, missingPage].map((page) => [
    page.path,
    read(page.kind === 'missing' ? '404.html' : page.path + 'index.html'),
  ]),
)
const titles = new Set(),
  descriptions = new Set()
for (const page of [...pages, missingPage]) {
  const path = page.path,
    html = docs.get(path)
  assert.equal(html.match(/<h1\b/g)?.length, 1, 'Expected one heading on ' + path)
  assert.ok(html.includes('<title>' + page.title + '</title>'), path + ' title')
  assert.ok(!html.includes('<div id="root"></div>'), 'Missing pre-rendered HTML in ' + path)
  assert.ok(
    html.includes('https://wa.me/' + contact.whatsapp) && html.includes('mailto:' + contact.email),
    'Missing contact paths for ' + path,
  )
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1])
  assert.equal(ids.length, new Set(ids).size, 'Duplicate ID in ' + path)
  for (const [, link] of html.matchAll(/(?:src|href)="([/#][^"]*)"/g)) {
    const [target, anchor] = link.split('#')
    const documentPath = target || path
    if (docs.has(documentPath)) {
      if (anchor)
        assert.ok(
          docs.get(documentPath).includes(' id="' + anchor + '"'),
          'Broken anchor ' + link + ' on ' + path,
        )
    } else assert.ok(existsSync(join(folder, documentPath)), 'Missing ' + link + ' on ' + path)
  }
  if (page.kind === 'missing' || preview) {
    assert.ok(html.includes('content="noindex,follow"') && !html.includes('rel="canonical"'))
    continue
  }
  assert.ok(!html.includes('noindex'))
  assert.equal(html.match(/rel="canonical"/g)?.length, 1)
  assert.ok(html.includes('rel="canonical" href="' + origin + path + '"'), path)
  assert.ok(html.includes('property="og:url" content="' + origin + path + '"'))
  const description = html.match(/name="description" content="([^"]+)"/)?.[1]
  assert.ok(description)
  descriptions.add(description)
  titles.add(page.title)
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])[
    '@graph'
  ]
  const get = (type) => graph.find((item) => item['@type'] === type)
  assert.equal(get('WebPage').url, origin + path)
  assert.ok(get('Organization').areaServed.some((area) => area.name === 'India'))
  assert.ok(get('Organization').areaServed.some((area) => area.name === 'Kolkata'))
  const logo = new URL(get('Organization').logo)
  assert.equal(logo.origin, origin)
  assert.ok(existsSync(join(folder, logo.pathname)))
  if (page.kind !== 'home')
    assert.equal(get('BreadcrumbList').itemListElement.at(-1).item, origin + path)
  if (page.id) {
    assert.equal(get('Service').name, page.name)
    assert.ok(html.includes(encodeURIComponent(page.name)), 'Enquiry missing ' + page.name)
  }
}
const home = docs.get('/')
assert.ok(home.includes('Based in Kolkata, serving businesses across India.'))
assert.ok(home.includes('visit clients around Kolkata'))
assert.equal(home.match(/class="client"/g).length, 5)
for (const { path } of pages.slice(1))
  assert.ok(home.includes('href="' + path + '"'), 'Unlinked page ' + path)
if (preview) {
  assert.match(read('robots.txt'), /Disallow: \//)
  assert.ok(!existsSync(join(folder, 'sitemap.xml')))
} else {
  assert.equal(titles.size, pages.length)
  assert.equal(descriptions.size, pages.length)
  const links = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
  assert.deepEqual(
    links,
    pages.map((page) => origin + page.path),
  )
  assert.ok(links.every((url) => read('llms.txt').includes('(' + url + ')')))
  assert.ok(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'))
  assert.doesNotMatch(read('robots.txt'), /Disallow:/i)
  assert.ok(!existsSync(join(folder, '_worker.js')), 'Unexpected Worker script in static site')
  if (existsSync(join(folder, '_redirects')))
    assert.doesNotMatch(read('_redirects'), /^\s*\/\*\s+\/index\.html\s+200\s*$/m, 'Remove the old SPA fallback')
  if (config.googleSiteVerification)
    assert.ok(home.includes('name="google-site-verification" content="' + config.googleSiteVerification + '"'))
}
console.log(
  'Verified ' +
    pages.length +
    ' pre-rendered pages, internal links, 404, assets, coverage, contacts and ' +
    (preview
      ? 'preview controls.'
      : 'production metadata, sitemap and static Cloudflare Pages files.'),
)

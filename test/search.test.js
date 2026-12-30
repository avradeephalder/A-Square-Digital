import test from 'node:test'
import assert from 'node:assert/strict'
import { pages, resolvePage, missingPage } from '../src/pages.js'
import { productionOrigin, metadata, buildFiles } from '../scripts/metadata.mjs'
import { emptyBrief, formatBrief } from '../src/brief.js'
import { makeEnquiry } from '../src/enquiry.js'

test('Release requires a real, root HTTPS address and rejects placeholders and preview hosts', () => {
  for (const bad of [
    '',
    'http://sample.in',
    'https://example.com',
    'https://yourdomain.in',
    'https://sample.in/path',
    'https://sample.in/#home',
    'https://pages.dev',
    'https://branch.asquaredigital.pages.dev',
    'https://d083b22c.asquaredigital.pages.dev',
    'https://foo.bar.workers.dev',
    'https://localhost:8000',
    'https://name@sample.in',
  ])
    assert.throws(() => productionOrigin(bad))
  assert.equal(productionOrigin('https://SAMPLE.in/'), 'https://sample.in')
})

test('The production Pages hostname is valid, with or without a final slash', () => {
  const origin = 'https://asquaredigital.pages.dev'
  assert.equal(productionOrigin(origin + '/'), origin)
  assert.equal(productionOrigin(origin), origin)
  const files = buildFiles(origin)
  assert.ok(files['robots.txt'].includes('Sitemap: ' + origin + '/sitemap.xml'))
  for (const { path } of pages) {
    assert.ok(files['sitemap.xml'].includes('<loc>' + origin + path + '</loc>'))
    assert.ok(files['llms.txt'].includes('(' + origin + path + ')'))
  }
})

test('Optional Google verification tag appears only on the production homepage', () => {
  const origin = 'https://asquaredigital.pages.dev'
  const token = 'test_value-123'
  const html = (page, host) => metadata(page, host, '/logo.webp', [], token)
  assert.ok(html(pages[0], origin).includes('name="google-site-verification" content="' + token + '"'))
  assert.ok(!html(pages[1], origin).includes(token))
  assert.ok(!html(pages[0], null).includes(token))
  assert.ok(!metadata(pages[0], origin, '/logo.webp').includes('name="google-site-verification"'))
  assert.throws(() => metadata(pages[0], origin, '/logo.webp', [], '<meta content="x">'))
})

test('All published pages resolve consistently and unknown paths stay missing', () => {
  assert.equal(new Set(pages.map((page) => page.path)).size, 7)
  for (const page of pages) {
    for (const path of [page.path, page.path + 'index.html', page.path.replace(/\/$/, '')])
      assert.equal(resolvePage(path), page)
  }
  assert.equal(resolvePage('/not-here/'), missingPage)
})

test('Changing the public domain updates the business identity, metadata and sitemap', () => {
  for (const origin of ['https://first.example', 'https://second.example']) {
    const files = buildFiles(origin)
    assert.ok(files['robots.txt'].includes('Sitemap: ' + origin + '/sitemap.xml'))
    for (const page of pages) {
      const head = metadata(page, origin, '/logo.webp')
      assert.ok(head.includes('rel="canonical" href="' + origin + page.path + '"'))
      const graph = JSON.parse(
        head.match(/<script type="application\/ld\+json">(.*)<\/script>/)[1],
      )['@graph']
      assert.equal(graph[0].url, origin + '/')
      assert.equal(graph[0].address.addressLocality, 'Kolkata')
      assert.ok(!graph[0].address.streetAddress && !graph[0].aggregateRating)
      assert.ok(files['sitemap.xml'].includes('<loc>' + origin + page.path + '</loc>'))
    }
  }
})
test('The local preview and the error document never claim a public URL', () => {
  for (const head of [metadata(pages[0], null), metadata(missingPage, 'https://first.example')]) {
    assert.match(head, /noindex/)
    assert.doesNotMatch(head, /canonical/)
  }
  assert.ok(!buildFiles(null)['sitemap.xml'])
})

test('A website brief can be reused in both enquiries with special characters unchanged', () => {
  const draft = formatBrief({
    ...emptyBrief,
    business: 'Café & Co.',
    city: 'কলকাতা',
    notes: 'Book a trial? #1 ₹500',
    type: 'Salon',
  })
  const { whatsapp, email } = makeEnquiry({
    serviceIds: ['web'],
    details: [draft, 'A question about dates.'].join('\n\n'),
  })
  for (const link of [whatsapp, email]) {
    const query = new URL(link).searchParams
    const body = (query.get('text') || query.get('body')).replaceAll('\r\n', '\n')
    assert.ok(
      body.includes(draft) &&
        body.includes('Website Development') &&
        body.includes('A question about dates.'),
    )
  }
})

// A small post-deployment smoke test, not a ranking or indexing checker.
// It only fetches public pages and static resources on the configured origin.

import config from '../site.config.js'
import { pages } from '../src/pages.js'
import { productionOrigin } from './metadata.mjs'
import assert from 'node:assert/strict'

const origin = productionOrigin(config.origin)

let errors = 0

async function check(path, verify, expected = 200) {
  try {
    const response = await fetch(origin + path, {
      redirect: 'manual',
      signal: AbortSignal.timeout(15000),
    })

    assert.equal(
      response.status,
      expected,
      'HTTP ' +
        response.status +
        ' instead of ' +
        expected +
        (response.headers.get('location')
          ? ' → ' + response.headers.get('location')
          : ''),
    )

    const text = await response.text()

    verify(text, response.headers)

    console.log('PASS', path)
  } catch (error) {
    errors++

    console.error('CHECK', path, error.message)
  }
}

console.log('Checking ' + origin)

for (const page of pages)
  await check(page.path, (html, headers) => {
    assert.match(
      headers.get('content-type') || '',
      /text\/html/i,
    )

    assert.ok(
      !/noindex|(?:^|\W)none(?:$|\W)/i.test(
        headers.get('x-robots-tag') || '',
      ),
      'X-Robots-Tag blocks indexing',
    )

    assert.ok(
      !/<meta[^>]+name=["'](?:robots|googlebot)["'][^>]+content=["'][^"']*(?:noindex|none)/i.test(
        html,
      ),
      'noindex in HTML',
    )

    assert.ok(
      html.includes(
        'rel="canonical" href="' + origin + page.path + '"',
      ),
      'Missing or wrong canonical URL',
    )

    assert.ok(
      html.includes('<title>' + page.title + '</title>') &&
        html.includes('<h1'),
      'Wrong page or unexpected content',
    )

    assert.ok(
      html.includes('application/ld+json'),
      'Missing structured data',
    )
  })

await check('/sitemap.xml', (xml) => {
  for (const { path } of pages)
    assert.ok(
      xml.includes('<loc>' + origin + path + '</loc>'),
      'Missing ' + path,
    )
})

await check('/robots.txt', (text) => {
  assert.ok(
    text.includes('Sitemap: ' + origin + '/sitemap.xml'),
    'Wrong sitemap or missing robots.txt',
  )

  if (/^\s*Disallow:\s*\/\s*$/im.test(text))
    console.warn(
      'Review actual User-agent groups in robots.txt. Verify that desired search crawlers can crawl your site.',
    )
})

await check('/llms.txt', (text) =>
  assert.ok(
    text.includes('(' + origin + '/)'),
    'Missing optional directory',
  ),
)

await check('/missing-a2-digital-page-check/', () => {}, 404)

console.log(
  'This checks public responses. Verify Google and Bing access separately in their webmaster tools.',
)

if (errors) process.exitCode = 1
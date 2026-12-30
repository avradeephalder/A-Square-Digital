import { build } from 'vite'
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { pages, missingPage } from '../src/pages.js'
import config from '../site.config.js'
import { productionOrigin, buildFiles, metadata } from './metadata.mjs'

const preview = process.argv.includes('--preview')
const output = preview ? 'dist-preview' : 'dist'
let origin = null
if (!preview) {
  try {
    origin = productionOrigin(config.origin)
  } catch (error) {
    console.error(error.message)
    process.exit(1)
  }
}
await build({ build: { outDir: output, emptyOutDir: true } })
const template = await readFile(join(output, 'index.html'), 'utf8')
const root = '<div id="root"></div>'
if (!template.includes(root) || !template.includes('<title>'))
  throw new Error('Missing HTML mount or title template.')
try {
  await build({
    logLevel: 'warn',
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: '.prerender',
      copyPublicDir: false,
      emptyOutDir: true,
    },
  })
  const { render, logo } = await import('../.prerender/entry-server.js')
  for (const page of [...pages, missingPage]) {
    const destination = join(output, page.path, page.kind === 'missing' ? '' : 'index.html')
    const markup = render(page)
    // React may emit high-priority image hints. Keep them in the document head.
    const hints = markup.match(/^(?:<link\b[^>]*\/>)+/)?.[0] || ''
    const html = template
      .replace(/<title>.*?<\/title>/, () =>
        metadata(page, origin, logo, config.sameAs, config.googleSiteVerification),
      )
      .replace(
        '</head>',
        () => hints + '<noscript><link rel="stylesheet" href="/no-script.css" /></noscript></head>',
      )
      .replace(root, () => '<div id="root">' + markup.slice(hints.length) + '</div>')
    await mkdir(dirname(destination), { recursive: true })
    await writeFile(destination, html)
  }
  for (const [file, text] of Object.entries(buildFiles(origin)))
    await writeFile(join(output, file), text)
} finally {
  await rm('.prerender', { force: true, recursive: true })
}
if (preview) console.log('Local preview only. dist-preview/ is marked noindex. Do not deploy it.')
else console.log('Cloudflare Pages build for ' + origin + ' is in dist/.')

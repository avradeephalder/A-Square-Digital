import { services } from '../src/content.js'
import { pages, servicePath } from '../src/pages.js'
import { contact } from '../src/enquiry.js'

export function productionOrigin(value) {
  const message =
    'Set origin in site.config.js to the production HTTPS address without a path. Use the main Pages URL, never a branch or deployment preview.'
  let url
  try {
    url = new URL(value)
  } catch {
    throw new Error(message)
  }
  if (
    url.protocol !== 'https:' ||
    url.pathname !== '/' ||
    url.username ||
    url.password ||
    url.port ||
    url.search ||
    url.hash ||
    url.hostname === 'pages.dev' ||
    (url.hostname.endsWith('.pages.dev') && url.hostname.split('.').length !== 3) ||
    !/^(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z]{2,}$/i.test(url.hostname) ||
    /(^|\.)(example\.(com|org|net)|yourdomain\.(in|com)|test|example|invalid|localhost|workers\.dev|chatgpt\.site)$/i.test(
      url.hostname,
    )
  )
    throw new Error(message)
  return url.origin
}

const escape = (str) =>
  str
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
const coverage = [
  { '@type': 'Country', name: 'India' },
  { '@type': 'City', name: 'Kolkata', containedInPlace: { '@type': 'State', name: 'West Bengal' } },
]
export function metadata(page, origin, logo, sameAs = [], googleSiteVerification = '') {
  const title = '<title>' + escape(page.title) + '</title>'
  if (page.kind === 'missing' || !origin)
    return title + '\n    <meta name="robots" content="noindex,follow" />'
  if (
    !Array.isArray(sameAs) ||
    sameAs.some((link) => !link.startsWith('https://') || !new URL(link).hostname)
  )
    throw new Error('sameAs must contain only public HTTPS profile URLs.')
  if (typeof googleSiteVerification !== 'string' || /[^a-zA-Z0-9_=.-]/.test(googleSiteVerification))
    throw new Error('Use just the verification code from the HTML tag, without quotes or markup.')
  const url = origin + page.path
  const image = new URL(logo, origin).href
  const business = { '@id': origin + '/#agency' }
  const website = { '@id': origin + '/#website' }
  const reference = { '@id': url + '#webpage' }
  const organization = {
    '@type': 'Organization',
    ...business,
    name: 'A² Digital',
    alternateName: 'A2 Digital',
    url: origin + '/',
    logo: image,
    slogan: 'You imagine, we create.',
    description: pages[0].description,
    email: contact.email,
    telephone: '+' + contact.whatsapp,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kolkata',
      addressRegion: 'West Bengal',
      addressCountry: 'IN',
    },
    areaServed: coverage,
    ...(sameAs.length ? { sameAs } : {}),
  }
  const graph = [
    organization,
    {
      '@type': 'WebSite',
      ...website,
      name: 'A² Digital',
      alternateName: 'A2 Digital',
      url: origin + '/',
      publisher: business,
      inLanguage: 'en-IN',
    },
  ]
  const webPage = {
    '@type': 'WebPage',
    ...reference,
    name: page.title,
    url,
    description: page.description,
    isPartOf: website,
    inLanguage: 'en-IN',
    publisher: business,
  }
  if (page.kind === 'home') {
    webPage.mainEntity = business
    organization.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: 'Our services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          '@id': origin + servicePath(s.id) + '#service',
          name: s.name,
          url: origin + servicePath(s.id),
          provider: business,
        },
      })),
    }
  } else {
    webPage.breadcrumb = { '@id': url + '#breadcrumb' }
    graph.push({
      '@type': 'BreadcrumbList',
      ...webPage.breadcrumb,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/' },
        { '@type': 'ListItem', position: 2, name: page.name, item: url },
      ],
    })
  }
  if (page.kind === 'service') {
    webPage.mainEntity = { '@id': url + '#service' }
    graph.push({
      '@type': 'Service',
      ...webPage.mainEntity,
      name: page.name,
      serviceType: page.name,
      description: page.intro,
      provider: business,
      areaServed: coverage,
      url,
      mainEntityOfPage: reference,
    })
  }
  graph.push(webPage)
  const schema = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll(
    '<',
    '\\u003c',
  )
  const meta = (key, value) =>
    '<meta ' +
    (key.startsWith('og:') ? 'property' : 'name') +
    '="' +
    key +
    '" content="' +
    escape(value) +
    '" />'
  return [
    title,
    meta('description', page.description),
    ...(page.kind === 'home'
      ? [googleSiteVerification
          ? meta('google-site-verification', googleSiteVerification)
          : '<!-- Optional Google Search Console verification tag goes here -->']
      : []),
    meta('robots', 'index,follow,max-image-preview:large'),
    '<link rel="canonical" href="' + escape(url) + '" />',
    meta('og:type', 'website'),
    meta('og:locale', 'en_IN'),
    meta('og:site_name', 'A² Digital'),
    meta('og:title', page.title),
    meta('og:description', page.description),
    meta('og:url', url),
    meta('og:image', image),
    meta('og:image:alt', 'A² Digital — You imagine, we create.'),
    meta('twitter:card', 'summary'),
    meta('twitter:title', page.title),
    meta('twitter:description', page.description),
    meta('twitter:image', image),
    '<script type="application/ld+json">' + schema + '</script>',
  ].join('\n    ')
}

export function buildFiles(origin) {
  if (!origin) return { 'robots.txt': 'User-agent: *\nDisallow: /\n' }
  const paths = pages.map((page) => origin + page.path)
  return {
    'robots.txt': 'User-agent: *\nAllow: /\n\nSitemap: ' + origin + '/sitemap.xml\n',
    'sitemap.xml':
      '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      paths.map((link) => '  <url><loc>' + escape(link) + '</loc></url>').join('\n') +
      '\n</urlset>\n',
    // Optional directory for readers that support the proposed llms.txt format.
    'llms.txt': [
      '# A² Digital (A2 Digital)',
      '',
      '> ' + pages[0].description,
      '',
      'We visit clients around Kolkata, West Bengal. Remote projects are welcome across India.',
      '',
      '## Website and services',
      '',
      ...pages.map((page, i) => '- [' + page.name + '](' + paths[i] + '): ' + page.description),
      '',
      '## Contact',
      '',
      '- Email: ' + contact.email,
      '- WhatsApp: https://wa.me/' + contact.whatsapp,
      '',
    ].join('\n'),
  }
}

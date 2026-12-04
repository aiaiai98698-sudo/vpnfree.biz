import fs from 'node:fs'
import path from 'node:path'

const dist = path.resolve('docs/.vitepress/dist')
const SITE_URL = 'https://vpnfree.biz'

if (!fs.existsSync(dist)) {
  console.error('❌ Build directory missing: docs/.vitepress/dist')
  process.exit(1)
}

const robotsPath = path.join(dist, 'robots.txt')
const sitemapPath = path.join(dist, 'sitemap.xml')
const htaccessPath = path.join(dist, '.htaccess')

if (!fs.existsSync(robotsPath) || !fs.existsSync(sitemapPath) || !fs.existsSync(htaccessPath)) {
  console.error('❌ Missing robots.txt, sitemap.xml, or .htaccess in dist/')
  process.exit(1)
}

const robots = fs.readFileSync(robotsPath, 'utf8')
const sitemap = fs.readFileSync(sitemapPath, 'utf8')
const smUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

function walk(d) {
  let r = []
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const f = path.join(d, e.name)
    if (e.isDirectory()) r = r.concat(walk(f))
    else if (e.name.endsWith('.html')) r.push(f)
  }
  return r
}

const htmlFiles = walk(dist)
const affDomains = ['aff.', 'xiaomingtg', 'xingdaomeng', 'civetnet', 'kuailicloud']
const validationRows = []
const inventoryCsv = ['url,file,index_policy,in_sitemap,canonical_ok,h1_count,schema_ok,status']
let blockers = 0

for (const f of htmlFiles) {
  const rel = '/' + path.relative(dist, f).replace(/\\/g, '/')
  const html = fs.readFileSync(f, 'utf8')
  const is404 = rel === '/404.html'
  const isSearch = rel === '/tools/search.html'

  const canMatch = html.match(/<link rel="canonical" href="([^"]+)"/i)
  const canonical = canMatch ? canMatch[1] : null
  const canonicalOk = Boolean(canonical && canonical.startsWith(`${SITE_URL}/`))

  const ogTitle = /<meta property="og:title"/i.test(html)
  const twitterCard = /<meta name="twitter:card"/i.test(html)
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length

  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
  let schemaOk = is404 ? true : ldMatches.length > 0
  for (const ld of ldMatches) {
    try {
      JSON.parse(ld[1])
    } catch {
      schemaOk = false
    }
  }

  let affMissingRel = 0
  for (const a of html.matchAll(/<a\b([^>]*)>/gi)) {
    const attrs = a[1]
    const hrefM = attrs.match(/\bhref="([^"]+)"/)
    if (hrefM && /^https?:\/\//i.test(hrefM[1]) && affDomains.some((d) => hrefM[1].includes(d))) {
      if (!/rel="[^"]*nofollow[^"]*sponsored[^"]*"|rel="[^"]*sponsored[^"]*nofollow[^"]*"/i.test(attrs)) {
        affMissingRel++
      }
    }
  }

  const localhostLeak = /http:\/\/localhost:|pages\.dev|vercel\.app|jichangvpn\.club/i.test(html)
  const inSitemap = canonical ? smUrls.includes(canonical) : false
  const indexPolicy = is404 || isSearch ? 'noindex' : 'index,follow'

  const ok =
    canonicalOk &&
    ogTitle &&
    twitterCard &&
    (is404 || h1Count >= 1) &&
    schemaOk &&
    affMissingRel === 0 &&
    !localhostLeak &&
    (is404 || isSearch ? !inSitemap : inSitemap)

  if (!ok) {
    blockers++
    console.error(`❌ Prelaunch check failed on ${rel}:`, { canonicalOk, ogTitle, twitterCard, h1Count, schemaOk, affMissingRel, localhostLeak, inSitemap })
  }

  validationRows.push({
    url: canonical || `${SITE_URL}${rel}`,
    file: rel,
    indexPolicy,
    inSitemap,
    canonicalOk,
    ogTitle,
    twitterCard,
    h1Count,
    schemaOk,
    affMissingRel,
    localhostLeak,
    status: ok ? 'PASS' : 'FAIL'
  })

  inventoryCsv.push(`${canonical || SITE_URL + rel},${rel},${indexPolicy},${inSitemap},${canonicalOk},${h1Count},${schemaOk},${ok ? 'PASS' : 'FAIL'}`)
}

const robotsOk = robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`) && !/User-agent:\s*\*\s*Disallow:\s*\/\s*$/m.test(robots)
if (!robotsOk) {
  blockers++
  console.error('❌ robots.txt check failed')
}

fs.mkdirSync('reports', { recursive: true })
fs.writeFileSync('reports/site-url-inventory.csv', inventoryCsv.join('\n'), 'utf8')
fs.writeFileSync(
  'reports/prelaunch-seo-validation.json',
  JSON.stringify(
    {
      checked_at: new Date().toISOString(),
      site_url: SITE_URL,
      total_html: htmlFiles.length,
      sitemap_urls: smUrls.length,
      robots_ok: robotsOk,
      blockers,
      pages: validationRows
    },
    null,
    2
  ),
  'utf8'
)

if (blockers > 0) {
  console.error(`❌ audit-prelaunch-seo failed with ${blockers} blocker(s).`)
  process.exit(1)
}
console.log(`✅ audit-prelaunch-seo passed: ${htmlFiles.length} HTML pages, ${smUrls.length} sitemap URLs, 0 blockers.`)

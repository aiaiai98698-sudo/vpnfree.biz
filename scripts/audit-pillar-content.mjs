import fs from 'node:fs'
import path from 'node:path'

const distDir = path.resolve('docs/.vitepress/dist')

const pillars = [
  { url: '/free-vpn/', htmlPath: 'free-vpn/index.html', name: '免费 VPN 完整指南', priority: 'S' },
  { url: '/airport/', htmlPath: 'airport/index.html', name: '机场推荐完整指南', priority: 'S' },
  { url: '/brands/', htmlPath: 'brands/index.html', name: '33 家机场品牌数据库', priority: 'S' },
  { url: '/pricing/', htmlPath: 'pricing/index.html', name: '机场套餐价格比较', priority: 'A' },
  { url: '/clients/', htmlPath: 'clients/index.html', name: '2026 代理客户端大全', priority: 'A' },
  { url: '/tutorials/', htmlPath: 'tutorials/index.html', name: '教程与诊断中心', priority: 'A' },
  { url: '/knowledge/', htmlPath: 'knowledge/index.html', name: '网络技术知识库', priority: 'B' }
]

function extractPillarProse(html) {
  const startMarker = 'data-pillar-body'
  const idx = html.indexOf(startMarker)
  let segment = ''
  if (idx !== -1) {
    const openEnd = html.indexOf('>', idx)
    // Extract from data-pillar-body until the end of vp-doc / main content
    const mainEnd = html.indexOf('</main>', openEnd)
    segment = mainEnd !== -1 ? html.slice(openEnd + 1, mainEnd) : html.slice(openEnd + 1)
  } else {
    // Fallback before data-pillar-body is added: extract inside <main
    const vpStart = html.indexOf('<main')
    if (vpStart === -1) return { hanCount: 0, hasPillarMarker: false }
    const mainEnd = html.indexOf('</main>', vpStart)
    segment = mainEnd !== -1 ? html.slice(vpStart, mainEnd) : html.slice(vpStart)
  }

  // Strip non-prose blocks: scripts, styles, tables, pre/code, svg, headings h1-h6, nav, footer, interactive widgets
  const cleaned = segment
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<table[\s\S]*?<\/table>/gi, ' ')
    .replace(/<pre[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<code[\s\S]*?<\/code>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<button[\s\S]*?<\/button>/gi, ' ')
    .replace(/<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>/gi, ' ')
    .replace(/<div class="vf-disclosure-bar"[\s\S]*?<\/div>/gi, ' ')
    .replace(/<div class="vf-cta-box"[\s\S]*?<\/div>\s*<\/div>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-zA-Z0-9#]+;/g, ' ')

  const hanMatches = cleaned.match(/\p{Script=Han}/gu)
  return {
    hanCount: hanMatches ? hanMatches.length : 0,
    hasPillarMarker: idx !== -1
  }
}

const THRESHOLD = 10000
let allPassed = true
const results = []

for (const p of pillars) {
  const fullPath = path.join(distDir, p.htmlPath)
  if (!fs.existsSync(fullPath)) {
    console.error(`❌ Missing built HTML: ${p.htmlPath}`)
    allPassed = false
    continue
  }
  const html = fs.readFileSync(fullPath, 'utf8')
  const { hanCount, hasPillarMarker } = extractPillarProse(html)
  const passed = hanCount >= THRESHOLD && hasPillarMarker
  if (!passed) allPassed = false
  const gap = Math.max(0, THRESHOLD - hanCount)
  results.push({ ...p, hanCount, hasPillarMarker, gap, passed })
  const statusIcon = passed ? '✅' : '❌'
  console.log(
    `${statusIcon} [${p.priority}] ${p.url.padEnd(14)} | marker=${hasPillarMarker} | 有效汉字=${String(hanCount).padStart(6)} | 差额=${gap}`
  )
}

if (process.argv.includes('--json')) {
  fs.writeFileSync('reports/pillar-audit-latest.json', JSON.stringify(results, null, 2), 'utf8')
}

if (!allPassed && !process.argv.includes('--allow-fail')) {
  console.error(`\n❌ Pillar content audit failed: not all core Pillar Pages meet the ${THRESHOLD} Han character minimum with data-pillar-body.`)
  process.exit(1)
}
if (allPassed) {
  console.log(`\n✅ All ${results.length} core Pillar Pages passed >= ${THRESHOLD} effective Han characters!`)
}

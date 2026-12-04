import fs from 'node:fs'
import path from 'node:path'

const distDir = path.resolve('docs/.vitepress/dist')

const articles = [
  { id: 'L3-01', url: '/clients/clash-verge-rev.html', htmlPath: 'clients/clash-verge-rev.html', parent: '/clients/', type: '操作教程', keyword: 'Clash Verge Rev 教程', priority: 'S' },
  { id: 'L3-02', url: '/clients/v2rayn.html', htmlPath: 'clients/v2rayn.html', parent: '/clients/', type: '操作教程', keyword: 'v2rayN 教程', priority: 'A' },
  { id: 'L3-03', url: '/clients/shadowrocket.html', htmlPath: 'clients/shadowrocket.html', parent: '/clients/', type: '操作教程', keyword: 'Shadowrocket 小火箭教程', priority: 'S' },
  { id: 'L3-04', url: '/tutorials/subscription-import.html', htmlPath: 'tutorials/subscription-import.html', parent: '/tutorials/', type: '操作教程', keyword: '机场订阅导入教程', priority: 'S' },
  { id: 'L3-05', url: '/tutorials/tun-vs-system-proxy.html', htmlPath: 'tutorials/tun-vs-system-proxy.html', parent: '/tutorials/', type: '知识解释', keyword: 'TUN 模式和系统代理区别', priority: 'A' },
  { id: 'L3-06', url: '/troubleshooting/node-timeout.html', htmlPath: 'troubleshooting/node-timeout.html', parent: '/troubleshooting/', type: '故障诊断', keyword: '机场节点超时排查', priority: 'S' },
  { id: 'L3-07', url: '/knowledge/iepl-iplc-bgp.html', htmlPath: 'knowledge/iepl-iplc-bgp.html', parent: '/knowledge/', type: '技术研究', keyword: 'IEPL IPLC BGP 区别', priority: 'A' },
  { id: 'L3-08', url: '/knowledge/traffic-multiplier.html', htmlPath: 'knowledge/traffic-multiplier.html', parent: '/knowledge/', type: '知识解释', keyword: '机场流量倍率计算', priority: 'A' },
  { id: 'L3-09', url: '/knowledge/ai-streaming-compatibility.html', htmlPath: 'knowledge/ai-streaming-compatibility.html', parent: '/knowledge/', type: '场景研究', keyword: 'ChatGPT 流媒体解锁兼容性', priority: 'S' }
]

function extractBodyProse(html) {
  const startMarker = 'data-content-body'
  const idx = html.indexOf(startMarker)
  let segment = ''
  if (idx !== -1) {
    const openEnd = html.indexOf('>', idx)
    const mainEnd = html.indexOf('</main>', openEnd)
    segment = mainEnd !== -1 ? html.slice(openEnd + 1, mainEnd) : html.slice(openEnd + 1)
  } else {
    const vpStart = html.indexOf('<main')
    if (vpStart === -1) return { hanCount: 0, hasMarker: false }
    const mainEnd = html.indexOf('</main>', vpStart)
    segment = mainEnd !== -1 ? html.slice(vpStart, mainEnd) : html.slice(vpStart)
  }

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
    hasMarker: idx !== -1
  }
}

const THRESHOLD = 10000
let allPassed = true
const results = []

for (const a of articles) {
  const fullPath = path.join(distDir, a.htmlPath)
  if (!fs.existsSync(fullPath)) {
    console.error(`❌ Missing built HTML: ${a.htmlPath}`)
    allPassed = false
    continue
  }
  const html = fs.readFileSync(fullPath, 'utf8')
  const { hanCount, hasMarker } = extractBodyProse(html)
  const passed = hanCount >= THRESHOLD && hasMarker
  if (!passed) allPassed = false
  const gap = Math.max(0, THRESHOLD - hanCount)
  results.push({ ...a, hanCount, hasMarker, gap, passed })
  const statusIcon = passed ? '✅' : '❌'
  console.log(
    `${statusIcon} [${a.priority}] ${a.url.padEnd(44)} | marker=${String(hasMarker).padEnd(5)} | 有效汉字=${String(hanCount).padStart(6)} | 差额=${gap}`
  )
}

if (process.argv.includes('--json')) {
  fs.writeFileSync('reports/third-level-content-audit.json', JSON.stringify(results, null, 2), 'utf8')
}

if (!allPassed && !process.argv.includes('--allow-fail')) {
  console.error(`\n❌ Third-level audit failed: not all ${results.length} articles meet >= ${THRESHOLD} Han characters.`)
  process.exit(1)
}
if (allPassed) {
  console.log(`\n✅ All ${results.length} Level-3 articles passed >= ${THRESHOLD} effective Han characters!`)
}

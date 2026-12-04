import fs from 'node:fs'
import path from 'node:path'

const distDir = path.resolve('docs/.vitepress/dist')

const topics = [
  { url: '/free-vpn/recommendations-2026.html', htmlPath: 'free-vpn/recommendations-2026.html', parent: '/free-vpn/', name: '2026 免费 VPN 推荐与比较', priority: 'S' },
  { url: '/free-vpn/vpn-vs-airport.html', htmlPath: 'free-vpn/vpn-vs-airport.html', parent: '/free-vpn/', name: 'VPN 与机场代理的本质区别', priority: 'S' },
  { url: '/reviews/gsy.html', htmlPath: 'reviews/gsy.html', parent: '/airport/', name: '光速云机场深度评测', priority: 'S' },
  { url: '/comparisons/', htmlPath: 'comparisons/index.html', parent: '/airport/', name: '重点机场品牌横向对比', priority: 'S' },

  { url: '/free-vpn/security-privacy-risks.html', htmlPath: 'free-vpn/security-privacy-risks.html', parent: '/free-vpn/', name: '免费 VPN 安全性与隐私风险', priority: 'A' },
  { url: '/free-vpn/free-vs-paid.html', htmlPath: 'free-vpn/free-vs-paid.html', parent: '/free-vpn/', name: '免费 VPN 与付费 VPN 区别', priority: 'A' },
  { url: '/free-vpn/platforms.html', htmlPath: 'free-vpn/platforms.html', parent: '/free-vpn/', name: '各平台免费 VPN 选择指南', priority: 'A' },
  { url: '/pricing/gsy.html', htmlPath: 'pricing/gsy.html', parent: '/pricing/', name: '光速云套餐价格指南', priority: 'A' },
  { url: '/risk/', htmlPath: 'risk/index.html', parent: '/airport/', name: '机场风险情报与避坑指南', priority: 'A' },
  { url: '/troubleshooting/', htmlPath: 'troubleshooting/index.html', parent: '/tutorials/', name: '代理连接故障诊断中心', priority: 'A' },
  { url: '/network/', htmlPath: 'network/index.html', parent: '/knowledge/', name: '代理协议原理与底层架构', priority: 'A' },

  { url: '/clients/windows.html', htmlPath: 'clients/windows.html', parent: '/clients/', name: 'Windows 代理客户端指南', priority: 'A' },
  { url: '/clients/android.html', htmlPath: 'clients/android.html', parent: '/clients/', name: 'Android 代理客户端指南', priority: 'A' },
  { url: '/clients/ios.html', htmlPath: 'clients/ios.html', parent: '/clients/', name: 'iOS / iPadOS 代理客户端指南', priority: 'A' },
  { url: '/clients/macos.html', htmlPath: 'clients/macos.html', parent: '/clients/', name: 'macOS 代理客户端指南', priority: 'B' },
  { url: '/clients/linux.html', htmlPath: 'clients/linux.html', parent: '/clients/', name: 'Linux 代理客户端指南', priority: 'B' },
  { url: '/clients/openwrt.html', htmlPath: 'clients/openwrt.html', parent: '/clients/', name: 'OpenWrt 软路由代理指南', priority: 'B' }
]

function extractTopicProse(html) {
  const startMarker = 'data-topic-content'
  const idx = html.indexOf(startMarker)
  let segment = ''
  if (idx !== -1) {
    const openEnd = html.indexOf('>', idx)
    const mainEnd = html.indexOf('</main>', openEnd)
    segment = mainEnd !== -1 ? html.slice(openEnd + 1, mainEnd) : html.slice(openEnd + 1)
  } else {
    const vpStart = html.indexOf('<main')
    if (vpStart === -1) return { hanCount: 0, hasTopicMarker: false }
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
    hasTopicMarker: idx !== -1
  }
}

const THRESHOLD = 10000
let allPassed = true
const results = []

for (const t of topics) {
  const fullPath = path.join(distDir, t.htmlPath)
  if (!fs.existsSync(fullPath)) {
    console.error(`❌ Missing built HTML: ${t.htmlPath}`)
    allPassed = false
    continue
  }
  const html = fs.readFileSync(fullPath, 'utf8')
  const { hanCount, hasTopicMarker } = extractTopicProse(html)
  const passed = hanCount >= THRESHOLD && hasTopicMarker
  if (!passed) allPassed = false
  const gap = Math.max(0, THRESHOLD - hanCount)
  results.push({ ...t, hanCount, hasTopicMarker, gap, passed })
  const statusIcon = passed ? '✅' : '❌'
  console.log(
    `${statusIcon} [${t.priority}] ${t.url.padEnd(36)} | marker=${String(hasTopicMarker).padEnd(5)} | 有效汉字=${String(hanCount).padStart(6)} | 差额=${gap}`
  )
}

if (process.argv.includes('--json')) {
  fs.writeFileSync('reports/secondary-content-count.json', JSON.stringify(results, null, 2), 'utf8')
}

if (!allPassed && !process.argv.includes('--allow-fail')) {
  console.error(`\n❌ Secondary topic audit failed: not all ${results.length} Topic Hubs meet >= ${THRESHOLD} Han characters.`)
  process.exit(1)
}
if (allPassed) {
  console.log(`\n✅ All ${results.length} Level-2 Topic Hubs passed >= ${THRESHOLD} effective Han characters!`)
}

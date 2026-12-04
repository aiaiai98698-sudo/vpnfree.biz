/**
 * IndexNow 变更提交辅助脚本（默认 dry-run，不自动外发请求）
 * 用法:
 *   $env:INDEXNOW_KEY="你的真实Key"; node scripts/submit-indexnow.mjs --dry-run
 *   $env:INDEXNOW_KEY="你的真实Key"; node scripts/submit-indexnow.mjs --submit
 */
import fs from 'node:fs'
import path from 'node:path'

const HOST = 'vpnfree.biz'
const KEY = process.env.INDEXNOW_KEY
const isSubmit = process.argv.includes('--submit')
const sitemapPath = path.resolve('docs/.vitepress/dist/sitemap.xml')

if (!KEY) {
  console.log('未检测到环境变量 INDEXNOW_KEY。请先在平台生成 Key 并在站点根目录放置 <KEY>.txt 后再执行。')
  process.exit(0)
}

if (!fs.existsSync(sitemapPath)) {
  console.error('❌ 请先运行 npm run build 生成 docs/.vitepress/dist/sitemap.xml')
  process.exit(1)
}

const xml = fs.readFileSync(sitemapPath, 'utf8')
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const payload = {
  host: HOST,
  key: KEY,
  keyLocation: `https://${HOST}/${KEY}.txt`,
  urlList: urls
}

if (!isSubmit) {
  console.log(`[DRY-RUN] 准备提交 ${urls.length} 个规范 URL 至 IndexNow (keyLocation: ${payload.keyLocation})`)
  console.log('前 5 个 URL 示例:', urls.slice(0, 5))
  process.exit(0)
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload)
})
console.log(`IndexNow 响应状态: ${res.status} ${res.statusText}`)

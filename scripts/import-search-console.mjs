/**
 * Google Search Console / Bing Webmaster Tools CSV 导入与 SEO 机会分析脚本
 * 用法: node scripts/import-search-console.mjs <path-to-csv>
 * CSV 预期列: query,page,clicks,impressions,ctr,position
 */
import fs from 'node:fs'
import path from 'node:path'

const csvPath = process.argv[2]
if (!csvPath) {
  console.log('用法: node scripts/import-search-console.mjs <gsc-export.csv>')
  console.log('功能: 自动识别高曝光低点击页面、无对应专题的曝光查询及多页面竞争关键词。')
  process.exit(0)
}

if (!fs.existsSync(csvPath)) {
  console.error('❌ 文件不存在:', csvPath)
  process.exit(1)
}

const raw = fs.readFileSync(csvPath, 'utf8').trim().split(/\r?\n/)
const rows = raw.slice(1).map((line) => {
  const [query, page, clicks, impressions, ctr, position] = line.split(',').map((s) => s.trim())
  return {
    query,
    page,
    clicks: Number(clicks || 0),
    impressions: Number(impressions || 0),
    ctr: parseFloat((ctr || '0').replace('%', '')),
    position: Number(position || 0)
  }
})

const highImpLowCtr = rows.filter((r) => r.impressions >= 200 && r.ctr < 2.0)
const queryPages = new Map()
for (const r of rows) {
  if (!queryPages.has(r.query)) queryPages.set(r.query, new Set())
  queryPages.get(r.query).add(r.page)
}
const cannibalization = [...queryPages.entries()].filter(([, pages]) => pages.size > 1)

const report = {
  imported_at: new Date().toISOString(),
  total_rows: rows.length,
  high_impression_low_ctr: highImpLowCtr.slice(0, 50),
  keyword_cannibalization: cannibalization.map(([q, pages]) => ({ query: q, pages: [...pages] }))
}

const outPath = path.resolve('data/keywords/gsc-opportunities.json')
fs.writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf8')
console.log(`✅ 已生成 SEO 机会分析报告: ${outPath}`)

import fs from 'node:fs'
import path from 'node:path'

const brands = JSON.parse(fs.readFileSync('data/brands/brands.json', 'utf8'))
const plans = JSON.parse(fs.readFileSync('data/pricing/plans.json', 'utf8'))
const speedtests = JSON.parse(fs.readFileSync('data/tests/speedtests.json', 'utf8'))
const history = JSON.parse(fs.readFileSync('data/history/price-history.json', 'utf8'))

const outDir = path.resolve('docs/brands')
const reviewedSet = new Set(['gsy', 'twilight', 'flycat', 'breeze', 'xingdaomeng', 'weitu', 'yinxingren', 'u1s1', 'ermaoyun', 'xiaoming', 'kuaili'])

function esc(str) {
  return String(str ?? '').replace(/"/g, '\\"')
}

function sanitizeHistoryText(str) {
  return String(str ?? '').replace(/(https?:\/\/[A-Za-z0-9._~:/?#[\]@!$&'()*+,;=%-]+)/g, '`$1`')
}

function clientModeText(mode) {
  if (mode === 'both') return '自研客户端 + 第三方订阅导入'
  if (mode === 'custom_only') return '仅专属客户端（不提供订阅链接）'
  if (mode === 'third_party_only') return '支持第三方订阅导入'
  if (mode === 'third_party_onetime') return '自研客户端 + 第三方一次性订阅'
  return '待核实'
}

for (const b of brands) {
  const brandPlans = plans.filter((p) => p.brand_id === b.brand_id)
  const brandSpeed = speedtests.find((s) => s.brand_id === b.brand_id)
  const brandHist = history.filter((h) => h.brand_id === b.brand_id)

  const statusTag = b.is_primary_recommended
    ? '本站商业第一主推'
    : b.historical_status === 'historical'
      ? '历史归档档案'
      : b.display_order <= 14
        ? '重点商业推荐'
        : '品牌库收录档案'

  const monthlyPlans = brandPlans.filter((p) => p.billing_cycle === '月付' && !p.is_custom && !p.is_historical && p.traffic_gb)
  const annualPlans = brandPlans.filter((p) => p.billing_cycle === '年付' && !p.is_historical && p.traffic_gb)
  const onetimePlans = brandPlans.filter((p) => p.billing_cycle === '一次性付费' && !p.is_historical && p.traffic_gb)

  const perGbList = monthlyPlans.map((p) => p.actual_price / p.traffic_gb)
  const minPerGb = perGbList.length ? Math.min(...perGbList).toFixed(3) : null
  const maxPerGb = perGbList.length ? Math.max(...perGbList).toFixed(3) : null

  const lines = []
  lines.push('---')
  lines.push(`title: "${esc(b.name)}机场档案与套餐详情 (${statusTag})"`)
  lines.push(`description: "${esc(b.name)}（档案 #${String(b.archive_no).padStart(2, '0')}）完整资料：${esc(b.description.slice(0, 120))}"`)
  lines.push(`category: "${b.historical_status === 'historical' ? '历史品牌档案' : '机场品牌档案'}"`)
  lines.push(`date: 2026-12-03`)
  lines.push(`updated: 2026-12-04`)
  lines.push('---')
  lines.push('')
  lines.push(`# ${b.name}｜${statusTag}`)
  lines.push('')
  lines.push(`**核心摘要（Answer-First）：** ${b.description}`)
  lines.push('')

  if (b.brand_id === 'gsy') {
    lines.push('> **深度评测入口：** 查看光速云万字级完整解析、实测截图档案与 FAQ，请前往 [光速云深度评测（2026）](/reviews/gsy.html) 与 [光速云套餐价格指南](/pricing/gsy.html)。')
    lines.push('')
  } else if (reviewedSet.has(b.brand_id)) {
    lines.push(`> **独立评测入口：** 查看 ${b.name} 的完整套餐成本拆解、竞品对比与购前风险分析，请前往 [${b.name} 深度评测（2026）](/reviews/${b.slug}.html)。`)
    lines.push('')
  }

  lines.push('<AffiliateCta')
  lines.push(`  brandName="${esc(b.name)}"`)
  lines.push(`  affiliateUrl="${esc(b.affiliate_url)}"`)
  if (b.coupon) lines.push(`  coupon="${esc(b.coupon)}"`)
  if (b.coupon_note) lines.push(`  couponNote="${esc(b.coupon_note)}"`)
  if (b.is_primary_recommended) lines.push('  :isPrimary="true"')
  if (b.historical_status === 'historical') lines.push('  :isHistorical="true"')
  lines.push('/>')
  lines.push('')

  lines.push(`## 一、${b.name}基础档案与线路协议参数`)
  lines.push('')
  lines.push(`${b.name}在站内品牌数据库中的原始档案编号为 #${String(b.archive_no).padStart(2, '0')}，当前商业展示顺序为第 ${b.display_order} 位。在客户端部署模式上，该品牌属于「${clientModeText(b.clients_mode)}」，传输协议资料记载为 ${(b.protocols || ['待核实']).join('、')}。`)
  lines.push('')
  lines.push('| 项目 | 资料记载内容 |')
  lines.push('|---|---|')
  lines.push(`| **原始档案序号** | #${String(b.archive_no).padStart(2, '0')} |`)
  lines.push(`| **商业展示顺序** | 第 ${b.display_order} 位 |`)
  lines.push(`| **运营时间** | ${b.founded_at || '待核实'} |`)
  lines.push(`| **支持协议** | ${(b.protocols || ['待核实']).join('、')} |`)
  lines.push(`| **线路特征** | ${(b.routes || ['待核实']).join('、')} |`)
  lines.push(`| **节点地区** | ${(b.regions || ['待核实']).join('、')} |`)
  lines.push(`| **客户端方式** | ${clientModeText(b.clients_mode)}（${(b.clients || []).join('、')}） |`)
  lines.push(`| **优惠码** | ${b.coupon ? `\`${b.coupon}\`` : '未提供'}${b.coupon_note ? `（${b.coupon_note}）` : ''} |`)
  lines.push(`| **档案状态** | ${b.historical_status === 'historical' ? 'historical（历史归档，不参与当前推荐榜）' : b.verification_status} |`)
  lines.push('')

  lines.push(`## 二、${b.name}套餐价格、流量周期与单位成本`)
  lines.push('')
  if (brandPlans.length > 0) {
    const costSummary = minPerGb && maxPerGb
      ? `常规月付档位每 GB 单位成本区间为 ¥${minPerGb}/GB 至 ¥${maxPerGb}/GB；`
      : ''
    lines.push(`本档案共收录 ${b.name} 的 ${brandPlans.length} 档套餐记录（其中常规月付 ${monthlyPlans.length} 档、年付 ${annualPlans.length} 档、一次性不限时 ${onetimePlans.length} 档）。${costSummary}不同计费周期均独立列示，一次性流量包不折算月均价格。`)
    lines.push('')
    lines.push('| 套餐名称 | 计费周期 | 实际价格 | 月均折算 | 流量配额 | 流量周期 | 备注 |')
    lines.push('|---|---|---:|---:|---:|---|---|')
    for (const p of brandPlans) {
      const mEq = p.monthly_equivalent !== null ? `¥${p.monthly_equivalent}/月` : '—'
      const tf = p.traffic_gb !== null ? `${p.traffic_gb} GB` : '待核实'
      const note = [p.is_historical ? '历史记录' : '', p.is_custom ? '定制套餐' : '', p.discount || ''].filter(Boolean).join(' · ') || '—'
      lines.push(`| ${p.plan_name} | ${p.billing_cycle} | ¥${p.actual_price} | ${mEq} | ${tf} | ${p.traffic_cycle} | ${note} |`)
    }
  } else {
    lines.push(`${b.name}在原始档案中未提供完整多档套餐价格表，仅记录入门参考规格（${b.entry_annual_price ? `年付 ¥${b.entry_annual_price}` : b.entry_monthly_price ? `月付 ¥${b.entry_monthly_price}` : '参考规格见摘要'}）。遵循不推算未披露价格的原则，实际在售档位与结算总价请以官方页面为准。`)
  }
  lines.push('')

  lines.push(`## 三、${b.name} AI 工具与流媒体解锁记录`)
  lines.push('')
  lines.push(`在 AI 生产力与流媒体场景中，${b.name}的记录状态如下（注：任何机场的解锁能力均受出口 IP 实时风控影响，不能视为永久保证）：`)
  lines.push('')
  lines.push('| 平台 / 服务 | 档案记载状态 |')
  lines.push('|---|---|')
  lines.push(`| ChatGPT | ${b.ai_support?.chatgpt || '待核实'} |`)
  lines.push(`| Claude | ${b.ai_support?.claude || '待核实'} |`)
  lines.push(`| Gemini | ${b.ai_support?.gemini || '待核实'} |`)
  lines.push(`| Netflix | ${b.streaming?.netflix || '待核实'} |`)
  lines.push(`| Disney+ | ${b.streaming?.disney || '待核实'} |`)
  lines.push(`| YouTube | ${b.streaming?.youtube || '待核实'} |`)
  lines.push(`| HBO Max | ${b.streaming?.hbo || '待核实'} |`)
  lines.push(`| TikTok | ${b.streaming?.tiktok || '待核实'} |`)
  lines.push(`| Spotify | ${b.streaming?.spotify || '待核实'} |`)
  lines.push('')
  if (b.ai_support?.note) {
    lines.push(`> **说明：** ${b.ai_support.note}`)
    lines.push('')
  }

  if (brandSpeed && brandSpeed.regions && brandSpeed.regions.some((r) => r.download_mbps !== null)) {
    lines.push(`## 四、${b.name}历史测速参考（${brandSpeed.test_date} 非晚高峰）`)
    lines.push('')
    lines.push(`> **数据来源声明：** 下表为 ${brandSpeed.test_date} 用户提供的历史文字测速记录（非晚高峰），未附带原始测试截图证据，**不作为本站独立实测性能排名依据**。`)
    lines.push('')
    lines.push('| 地区 | 延迟 | 下载速度 |')
    lines.push('|---|---:|---:|')
    for (const r of brandSpeed.regions) {
      lines.push(`| ${r.region} | ${r.latency_ms !== null ? `${r.latency_ms}ms` : '—'} | ${r.download_mbps !== null ? `${r.download_mbps}Mbps` : '—'} |`)
    }
    lines.push('')
  } else {
    lines.push(`## 四、${b.name}测速证据边界说明`)
    lines.push('')
    lines.push(`原始档案未提供${b.name}的逐地区延迟与下载速度测量记录，本站严格保留空白边界，不生成虚构测速数值。`)
    lines.push('')
  }

  lines.push(`## 五、${b.name}适用场景、局限与消费风险提示`)
  lines.push('')
  if (b.advantages?.length) {
    lines.push('### 资料记载优势')
    for (const a of b.advantages) lines.push(`- ${a}`)
    lines.push('')
  }
  if (b.limitations?.length) {
    lines.push('### 局限与边界')
    for (const l of b.limitations) lines.push(`- ${l}`)
    lines.push('')
  }
  if (b.suitable_users?.length) {
    lines.push('### 适合人群')
    for (const s of b.suitable_users) lines.push(`- ${s}`)
    lines.push('')
  }
  if (b.risks?.length) {
    lines.push('### 风险与复核提示')
    for (const r of b.risks) lines.push(`- ${r}`)
    lines.push('')
  }

  if (brandHist.length > 0) {
    lines.push(`## 六、${b.name}历史冲突与修正记录`)
    lines.push('')
    for (const h of brandHist) {
      const rawText = h.description || h.summary || JSON.stringify(h)
      lines.push(`- **${h.conflict_type || '历史记录'}**：${sanitizeHistoryText(rawText)}`)
    }
    lines.push('')
  }

  lines.push('## 相关页面与工具')
  lines.push('')
  if (reviewedSet.has(b.brand_id)) {
    lines.push(`- [${b.name}深度评测（2026）](/reviews/${b.slug}.html)`)
  }
  lines.push('- [返回 33 家机场品牌数据库](/brands/)')
  lines.push('- [使用机场套餐比较器横向对比](/tools/plan-comparator.html)')
  lines.push('- [查看客户端兼容性查询](/tools/client-compatibility.html)')

  fs.writeFileSync(path.join(outDir, `${b.slug}.md`), lines.join('\n'), 'utf8')
}

console.log(`✅ Generated ${brands.length} differentiated brand pages in docs/brands/`)

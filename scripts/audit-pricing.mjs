import fs from 'node:fs'
import path from 'node:path'

const plansPath = path.resolve('data/pricing/plans.json')
const brandsPath = path.resolve('data/brands/brands.json')
if (!fs.existsSync(plansPath) || !fs.existsSync(brandsPath)) {
  console.error('❌ Missing plans.json or brands.json')
  process.exit(1)
}

const plans = JSON.parse(fs.readFileSync(plansPath, 'utf8'))
const brands = JSON.parse(fs.readFileSync(brandsPath, 'utf8'))
const brandIds = new Set(brands.map((b) => b.brand_id))

const planKeys = new Set()
let errors = 0

for (const p of plans) {
  if (!brandIds.has(p.brand_id)) {
    console.error('❌ Plan references unknown brand_id:', p.plan_id, p.brand_id)
    errors++
  }
  if (typeof p.actual_price !== 'number' || p.actual_price <= 0) {
    console.error('❌ Invalid actual_price:', p.plan_id, p.actual_price)
    errors++
  }
  if (!p.billing_cycle || !p.traffic_cycle) {
    console.error('❌ Missing billing_cycle or traffic_cycle:', p.plan_id)
    errors++
  }
  if (p.billing_cycle === '一次性付费' && p.monthly_equivalent !== null) {
    console.error('❌ One-time plan must not have monthly_equivalent:', p.plan_id)
    errors++
  }
  const dedupeKey = `${p.brand_id}|${p.plan_name}|${p.billing_cycle}|${p.actual_price}|${p.is_historical ? 'h' : 'c'}`
  if (planKeys.has(dedupeKey)) {
    console.error('❌ Duplicate plan entry:', dedupeKey)
    errors++
  }
  planKeys.add(dedupeKey)
}

if (errors > 0) {
  console.error(`❌ audit-pricing failed with ${errors} error(s)`)
  process.exit(1)
}
console.log(`✅ audit-pricing passed: ${plans.length} plans verified across ${brandIds.size} brands`)

import fs from 'node:fs'
import path from 'node:path'

const brandsPath = path.resolve('data/brands/brands.json')
if (!fs.existsSync(brandsPath)) {
  console.error('❌ Missing data/brands/brands.json')
  process.exit(1)
}

const brands = JSON.parse(fs.readFileSync(brandsPath, 'utf8'))
if (!Array.isArray(brands) || brands.length === 0) {
  console.error('❌ brands.json must be a non-empty array')
  process.exit(1)
}

const ids = new Set()
const slugs = new Set()
let errors = 0

for (const b of brands) {
  if (!b.brand_id) {
    console.error('❌ Brand missing brand_id:', b.name)
    errors++
  } else if (ids.has(b.brand_id)) {
    console.error('❌ Duplicate brand_id:', b.brand_id)
    errors++
  }
  ids.add(b.brand_id)

  if (!b.slug) {
    console.error('❌ Brand missing slug:', b.name)
    errors++
  } else if (slugs.has(b.slug)) {
    console.error('❌ Duplicate slug:', b.slug)
    errors++
  }
  slugs.add(b.slug)

  if (!b.affiliate_url || !/^https?:\/\/.+/.test(b.affiliate_url)) {
    console.error(`❌ Invalid affiliate_url for ${b.name}:`, b.affiliate_url)
    errors++
  }
  if (/^https?:\/\/https?:\/\//i.test(b.affiliate_url || '')) {
    console.error(`❌ Duplicate protocol prefix in affiliate_url for ${b.name}:`, b.affiliate_url)
    errors++
  }
  if (!['active', 'historical'].includes(b.historical_status)) {
    console.error(`❌ Invalid historical_status for ${b.name}:`, b.historical_status)
    errors++
  }
}

const primary = brands.filter((b) => b.is_primary_recommended)
if (primary.length !== 1 || primary[0].brand_id !== 'gsy') {
  console.error('❌ Primary recommended brand must be strictly gsy (光速云)')
  errors++
}

if (errors > 0) {
  console.error(`❌ audit-brands failed with ${errors} error(s)`)
  process.exit(1)
}
console.log(`✅ audit-brands passed: ${brands.length} brands verified (0 duplicate IDs/slugs, valid URLs & historical_status)`)

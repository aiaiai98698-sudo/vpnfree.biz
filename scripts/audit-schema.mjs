import fs from 'node:fs'
import path from 'node:path'

const configPath = path.resolve('docs/.vitepress/config.mts')
const content = fs.readFileSync(configPath, 'utf8')

const requiredTypes = ['Organization', 'WebSite', 'BreadcrumbList', 'Article', 'ItemList', 'SoftwareApplication', 'HowTo', 'FAQPage']
let missing = requiredTypes.filter((t) => !content.includes(t))

if (missing.length > 0) {
  console.error('❌ config.mts missing JSON-LD schema types:', missing.join(', '))
  process.exit(1)
}
console.log('✅ audit-schema passed: all 8 JSON-LD schema types configured in config.mts transformPageData')

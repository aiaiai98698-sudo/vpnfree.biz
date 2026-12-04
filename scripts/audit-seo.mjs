import fs from 'node:fs'
import path from 'node:path'

const docsDir = path.resolve('docs')
function walkMd(dir) {
  let files = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) files = files.concat(walkMd(full))
    else if (entry.name.endsWith('.md')) files.push(full)
  }
  return files
}

const mdFiles = walkMd(docsDir)
const titles = new Map()
const descriptions = new Map()
let errors = 0

for (const f of mdFiles) {
  const rel = path.relative(docsDir, f).replace(/\\/g, '/')
  if (rel === '404.md') continue
  const content = fs.readFileSync(f, 'utf8')
  const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!fmMatch) {
    console.error(`❌ Missing frontmatter in ${rel}`)
    errors++
    continue
  }
  const fm = fmMatch[1]
  const titleMatch = fm.match(/^title:\s*(.+)$/m)
  const descMatch = fm.match(/^description:\s*(.+)$/m)
  if (!titleMatch) {
    console.error(`❌ Missing title in ${rel}`)
    errors++
  } else {
    const t = titleMatch[1].trim()
    if (titles.has(t)) {
      console.error(`❌ Duplicate title "${t}" in ${rel} and ${titles.get(t)}`)
      errors++
    }
    titles.set(t, rel)
  }
  if (!descMatch) {
    console.error(`❌ Missing description in ${rel}`)
    errors++
  } else {
    const d = descMatch[1].trim()
    if (descriptions.has(d)) {
      console.error(`❌ Duplicate description in ${rel} and ${descriptions.get(d)}`)
      errors++
    }
    descriptions.set(d, rel)
  }
}

if (errors > 0) {
  console.error(`❌ audit-seo failed with ${errors} error(s)`)
  process.exit(1)
}
console.log(`✅ audit-seo passed: ${mdFiles.length} pages have unique titles and descriptions`)

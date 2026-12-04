import fs from 'node:fs'
import path from 'node:path'

const docsDir = path.resolve('docs')
const affPath = path.resolve('data/affiliate/links.json')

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
const validRoutes = new Set(['/'])
for (const f of mdFiles) {
  const rel = path.relative(docsDir, f).replace(/\\/g, '/')
  if (rel === 'index.md') validRoutes.add('/')
  else if (rel.endsWith('/index.md')) {
    const dirRoute = '/' + rel.replace(/\/index\.md$/, '/')
    validRoutes.add(dirRoute)
    validRoutes.add(dirRoute + 'index.html')
  } else {
    const htmlRoute = '/' + rel.replace(/\.md$/, '.html')
    validRoutes.add(htmlRoute)
  }
}

let errors = 0
for (const f of mdFiles) {
  const content = fs.readFileSync(f, 'utf8')
  const rel = path.relative(docsDir, f).replace(/\\/g, '/')
  // Check markdown internal links [text](/path)
  const linkMatches = content.matchAll(/\[[^\]]+\]\((\/[^)#\s]+)(?:#[^)\s]+)?\)/g)
  for (const m of linkMatches) {
    const target = m[1]
    if (target.startsWith('/images/') || target.startsWith('/logos/') || target.startsWith('/pagefind/')) continue
    if (!validRoutes.has(target)) {
      console.error(`❌ Broken internal link in ${rel}: ${target}`)
      errors++
    }
  }
}

if (fs.existsSync(affPath)) {
  const aff = JSON.parse(fs.readFileSync(affPath, 'utf8'))
  const gsy = aff.find((a) => a.brand_id === 'gsy')
  if (!gsy || gsy.affiliate_url !== 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y') {
    console.error('❌ Primary brand gsy affiliate_url mismatch!')
    errors++
  }
}

if (errors > 0) {
  console.error(`❌ audit-links failed with ${errors} error(s)`)
  process.exit(1)
}
console.log(`✅ audit-links passed: ${mdFiles.length} markdown files checked, 0 broken internal links`)

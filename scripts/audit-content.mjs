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
let errors = 0
for (const f of mdFiles) {
  const rel = path.relative(docsDir, f).replace(/\\/g, '/')
  const content = fs.readFileSync(f, 'utf8')
  const body = content.replace(/^---\r?\n[\s\S]*?\r?\n---/, '').trim()
  if (body.length < 150) {
    console.error(`❌ Page content too short / blank (${body.length} chars): ${rel}`)
    errors++
  }
}

if (errors > 0) {
  console.error(`❌ audit-content failed with ${errors} error(s)`)
  process.exit(1)
}
console.log(`✅ audit-content passed: all ${mdFiles.length} pages have non-empty substantial content`)

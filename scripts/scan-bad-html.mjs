// 定位每个问题页渲染后 HTML 中「代码块外」的未转义 <tag 位置
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { createMarkdownRenderer } from 'vitepress'
import { parse } from '@vue/compiler-sfc'

const ROOT = process.cwd()
const DIR = join(ROOT, 'docs/tools/jquery')
const md = await createMarkdownRenderer(ROOT, { markdown: { breaks: true, theme: 'github-dark' } })

const files = []
;(function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const f = join(dir, e.name)
    if (e.isDirectory()) walk(f)
    else if (e.name === 'index.md') files.push(f)
  }
})(DIR)

for (const file of files.sort()) {
  const src = readFileSync(file, 'utf8')
  const body = src.replace(/^---[\s\S]*?---\s*/, '')
  const html = md.render(body)
  const sfc = '<template>' + html + '</template>'
  const { errors } = parse(sfc, { filename: file })
  if (!errors.length) continue
  const rel = file.replace(ROOT + '/', '')
  console.log(`\n===== ${rel} =====`)
  // 渲染 HTML 里的原始标签（排除 language- 包裹 div 和 shiki pre 内部已转义部分）
  const re = /<([a-zA-Z][a-zA-Z0-9-]*)(?=[\s>])/g
  const seen = new Set()
  let m
  while ((m = re.exec(html))) {
    const off = m.index
    // 跳过 <div class="language- 包裹与 <pre ... v-pre 内部：找是否在 shiki pre 块内
    const before = html.slice(0, off)
    const lastPre = before.lastIndexOf('<pre')
    const lastPreEnd = before.lastIndexOf('</pre>')
    const inPre = lastPre > lastPreEnd
    if (inPre) continue
    if (m[0] === '<div' && html.slice(off, off + 30).includes('language-')) continue
    const tag = m[0] + '>'
    const key = `${tag}@${off}`
    if (seen.has(key)) continue
    seen.add(key)
    // 换算回 md 行号（粗略）
    let mdLine = 1, acc = 0
    const htmlLines = html.split('\n')
    for (let i = 0; i < htmlLines.length; i++) {
      acc += htmlLines[i].length + 1
      if (acc > off) { mdLine = i + 1; break }
    }
    console.log(`  html-offset:${off} (~md line ${mdLine}) raw tag: <${tag}`)
    console.log(`    ctx: ${JSON.stringify(html.slice(off - 40, off + 60))}`)
  }
}

// 一次性迁移脚本：将原 Jekyll 对照表工具页（HTML 表格）转换为 VitePress Markdown 页面
// 用法: node scripts/convert-tools.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'

const SRC = '/Users/terry/icai.github.io/source/_tools'
const DST = '/Users/terry/nuecms-workspace/w3cub-blog/docs/tools'

const FILES = [
  { name: 'mimetype', title: 'HTTP Content Type (Mime-Type) 对照表' },
  { name: 'httpcode', title: 'HTTP 状态码对照表' },
  { name: 'htmlchar', title: 'HTML 特殊符号对照表' },
]

function stripTags(s) {
  return s
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<code[^>]*>/gi, '`')
    .replace(/<\/code>/gi, '`')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function parseTable(html, opts = {}) {
  const rows = [...html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)]
  const parsed = []
  for (const [, rowHtml] of rows) {
    const cells = [...rowHtml.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)]
    if (!cells.length) continue
    // colspan 行 -> 小节标题
    const attrs = /<t[dh]([^>]*)>/.exec(rowHtml)
    if (attrs && /colspan/.test(attrs[1]) && cells.length === 1) {
      const text = stripTags(cells[0][1])
      if (text) parsed.push({ heading: text })
      continue
    }
    const row = cells.map(c => {
      let t = stripTags(c[1])
      if (opts.escapeAmp) t = t.replace(/&/g, '&amp;')
      t = t.replace(/\n/g, '<br>')
      return t.replace(/\|/g, '\\|')
    })
    parsed.push({ row, isHead: /<th/i.test(rowHtml) })
  }

  // 找出表头（首个 <th> 行）
  const headIdx = parsed.findIndex(p => p.isHead)
  const header = headIdx >= 0 ? parsed[headIdx].row : parsed[0].row
  const width = Math.max(header.length, ...parsed.filter(p => p.row).map(p => p.row.length))
  const pad = (r) => {
    const arr = r.slice()
    while (arr.length < width) arr.push('')
    return arr
  }
  const tableHead = '| ' + pad(header).join(' | ') + ' |\n| ' + Array(width).fill('---').join(' | ') + ' |\n'

  let md = ''
  let pending = []
  const flush = () => {
    if (!pending.length) return
    md += tableHead
    for (const r of pending) md += '| ' + pad(r).join(' | ') + ' |\n'
    md += '\n'
    pending = []
  }
  for (const p of parsed) {
    if (p.isHead) continue
    if (p.heading) {
      flush()
      md += `### ${p.heading}\n\n`
    } else {
      pending.push(p.row)
    }
  }
  flush()
  return md
}

function parseBody(body, opts = {}) {
  // 依次处理：h1-h4、p、ul/ol、table
  let rest = body
  let md = ''
  const blockRe = /<(table|h[1-4]|p|ul|ol)[^>]*>([\s\S]*?)<\/\1>/gi
  const matches = [...rest.matchAll(blockRe)]
  let lastIndex = 0
  for (const m of matches) {
    const before = rest.slice(lastIndex, m.index)
    md += convertResidual(before)
    const tag = m[1]
    if (tag === 'table') {
      md += parseTable(m[2], opts) + '\n'
    } else if (/^h[1-4]$/.test(tag)) {
      const level = tag.slice(1)
      const text = stripTags(m[2])
      md += '#'.repeat(+level) + ' ' + text + '\n\n'
    } else if (tag === 'p') {
      const text = stripTags(m[2])
      if (text) md += text + '\n\n'
    } else {
      // ul/ol
      const items = [...m[2].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map(x => stripTags(x[1]))
      for (const it of items) md += '- ' + it + '\n'
      md += '\n'
    }
    lastIndex = m.index + m[0].length
  }
  md += convertResidual(rest.slice(lastIndex))
  return md
}

function convertResidual(text) {
  if (!text.trim()) return ''
  let t = text
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (m, d) => String.fromCharCode(+d))
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  return t ? t + '\n\n' : ''
}

function extractFrontMatter(html) {
  const m = /^---\n([\s\S]*?)\n---/.exec(html)
  if (!m) return null
  const fm = m[1]
  const get = (k) => (new RegExp(`^${k}:(.*)$`, 'm').exec(fm)?.[1] ?? '').trim().replace(/^["']|["']$/g, '')
  return {
    name: get('name'),
    icon: get('icon'),
    title: get('title'),
    category: get('category'),
    keywords: get('keywords'),
    description: get('description') || '',
  }
}

for (const f of FILES) {
  const src = join(SRC, `${f.name}.html`)
  const html = readFileSync(src, 'utf8')
  const fm = extractFrontMatter(html)
  const bodyMatch = /^---\n[\s\S]*?\n---\n([\s\S]*)$/.exec(html)
  const body = bodyMatch ? bodyMatch[1] : html
  // htmlchar 是实体名/编码对照表，需保留 & 原样显示（转义为 &amp;）
  const opts = f.name === 'htmlchar' ? { escapeAmp: true } : {}
  const content = parseBody(body, opts).trim()

  const md = `---
layout: tool
name: ${fm?.name ?? f.name}
icon: ${fm?.icon ?? ''}
title: ${fm?.title ?? f.title}
category: ${fm?.category ?? '常用对照表'}
keywords: ${fm?.keywords ?? ''}
comments: true
published: true
---

# ${f.title}

${content}
`
  const dst = join(DST, `${f.name}.md`)
  mkdirSync(dirname(dst), { recursive: true })
  writeFileSync(dst, md)
  console.log(`✓ ${f.name}.md (${content.length} chars)`)
}

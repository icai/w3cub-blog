// 一次性迁移脚本：将原 Jekyll jQuery 手册（source/_tools/jquery/*.html + 索引 jquery.html）
// 转换为 VitePress Markdown 页面（docs/tools/jquery/<name>/index.md），保留原 URL /tools/jquery/<name>/
// 用法: node scripts/convert-jquery.mjs
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const SRC_DIR = '/Users/terry/icai.github.io/source/_tools/jquery'
const DST_DIR = '/Users/terry/nuecms-workspace/w3cub-blog/docs/tools/jquery'

const ENTITIES = {
  '&lt;': '<', '&gt;': '>', '&amp;': '&', '&quot;': '"', '&apos;': "'", '&nbsp;': ' ', '&#39;': "'",
}

function decodeEntities(s) {
  return s
    .replace(/&#x([0-9a-fA-F]+);/g, (m, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (m, d) => String.fromCharCode(+d))
    .replace(/&lt;|&gt;|&amp;|&quot;|&apos;|&nbsp;|&#39;/g, (m) => ENTITIES[m] ?? m)
}

/* 内联 HTML -> Markdown（不处理块级） */
function inlineHtml(html) {
  let t = (html ?? '')
    .replace(/<br\s*\/?>/gi, '\n')
    // 空 em/strong（排版残留空格）
    .replace(/<(em|strong|span)[^>]*>\s*<\/\1>/gi, '')
    .replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, (m, c) => '`' + decodeEntities(c) + '`')
    .replace(/<strong>([\s\S]*?)<\/strong>/gi, '**$1**')
    .replace(/<em>([\s\S]*?)<\/em>/gi, '*$1*')
    .replace(/<del>([\s\S]*?)<\/del>/gi, '~~$1~~')
    .replace(/<a\s+[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (m, href, label) => `[${inlineHtml(label)}](${href})`)
    .replace(/<sup[^>]*>([\s\S]*?)<\/sup>/gi, '<sup>$1</sup>')
    .replace(/<[^>]+>/g, '')
  t = decodeEntities(t)
  return t
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/* 代码块提取 */
function extractPre(preHtml) {
  let inner = ''
  const codeMatch = /<pre[^>]*>[\s\S]*?<code[^>]*>([\s\S]*?)<\/code>[\s\S]*?<\/pre>/i.exec(preHtml)
  const preMatch = /<pre[^>]*>([\s\S]*?)<\/pre>/i.exec(preHtml)
  if (codeMatch) inner = codeMatch[1]
  else if (preMatch) inner = preMatch[1]
  return decodeEntities(inner).replace(/^\n+|\n+$/g, '')
}

function codeFence(code, lang = '') {
  if (code.includes('```')) return `~~~${lang}\n${code}\n~~~`
  return '```' + lang + '\n' + code + '\n```'
}

/* 块级内容解析：p / ul / ol / pre / h4 / blockquote */
function parseBlocks(html) {
  let rest = html
  let out = ''
  const blockRe = /<(h[2-6]|p|ul|ol|pre|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/gi
  const matches = [...rest.matchAll(blockRe)]
  let lastIndex = 0
  for (const m of matches) {
    const before = rest.slice(lastIndex, m.index)
    if (before.trim()) out += inlineHtml(before) + '\n\n'
    const tag = m[1].toLowerCase()
    if (tag === 'pre') {
      out += codeFence(extractPre(m[0])) + '\n\n'
    } else if (tag === 'p') {
      const text = inlineHtml(m[2])
      if (text) out += text + '\n\n'
    } else if (tag === 'h2') {
      out += '## ' + inlineHtml(m[2]) + '\n\n'
    } else if (tag === 'h3') {
      out += '### ' + inlineHtml(m[2]) + '\n\n'
    } else if (tag === 'h4') {
      out += '#### ' + inlineHtml(m[2]) + '\n\n'
    } else if (tag === 'h5') {
      out += '##### ' + inlineHtml(m[2]) + '\n\n'
    } else if (tag === 'blockquote') {
      out += '> ' + inlineHtml(m[2]).replace(/\n/g, '\n> ') + '\n\n'
    } else if (tag === 'ul' || tag === 'ol') {
      out += parseList(m[0], tag) + '\n'
    }
    lastIndex = m.index + m[0].length
  }
  if (rest.slice(lastIndex).trim()) out += inlineHtml(rest.slice(lastIndex)) + '\n\n'
  return out
}

/* 列表解析：扁平化（li 可能缺失闭合标签或内嵌子 ul） */
function parseList(listHtml, tag) {
  const ordered = tag === 'ol'
  const lines = []
  for (const liMatch of listHtml.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)) {
    let inner = liMatch[1]
    const sub = /<(ul|ol)\b[^>]*>[\s\S]*?<\/\1>/i.exec(inner)
    let text = inner
    let subText = ''
    if (sub) {
      subText = parseList(sub[0], sub[1])
      text = inner.slice(0, sub.index)
    }
    const t = inlineHtml(text)
    if (t) lines.push((ordered ? '1. ' : '- ') + t)
    if (subText) {
      for (const l of subText.split('\n')) lines.push('  ' + l)
    }
  }
  return lines.join('\n')
}

/* ============================ 子页转换 ============================ */

function convertSubPage(html) {
  const fmMatch = /^---\n([\s\S]*?)\n---/.exec(html)
  const fm = fmMatch ? fmMatch[1] : ''
  const get = (k) => {
    const m = new RegExp(`^${k}:\\s*(.*)$`, 'm').exec(fm)
    return m ? m[1].trim().replace(/^["']|["']$/g, '') : ''
  }
  const title = decodeEntities(get('title'))
  const keywords = get('keywords')

  let body = html.replace(/^---\n[\s\S]*?\n---\n?/, '')
  body = body.replace(/<div class="jquery-home">[\s\S]*?<\/div>/gi, '')
  body = body.replace(/<div class="jq-page-content">/gi, '')
  body = body.replace(/<div rel="[^"]*">/gi, '')
  // 去掉多余的 span#f_ad2 广告占位
  body = body.replace(/<span\s+id="f_ad2"\s*><\/span>/gi, '')

  // 标题
  const h2 = /<h2[^>]*>([\s\S]*?)<\/h2>/i.exec(body)
  let md = ''
  if (h2) {
    const span = /<span[^>]*>([\s\S]*?)<\/span>/.exec(h2[1])
    const returnValue = span ? inlineHtml(span[1]) : ''
    const name = inlineHtml(h2[1].replace(/<span[^>]*>[\s\S]*?<\/span>/, ''))
    if (name) md += `# ${name}\n\n`
    if (returnValue) md += `**${returnValue}**\n\n`
    body = body.replace(h2[0], '')
  }

  // 按 h3 切分：概述 / 参数 / 示例
  const sections = []
  const h3Re = /<h3[^>]*>([\s\S]*?)<\/h3>/gi
  let last = 0
  for (const m of body.matchAll(h3Re)) {
    const content = body.slice(last, m.index).trim()
    if (content) sections.push({ heading: null, content })
    sections.push({ heading: inlineHtml(m[1]), content: '' })
    last = m.index + m[0].length
  }
  const tail = body.slice(last).trim()
  if (tail) sections.push({ heading: null, content: tail })

  for (const sec of sections) {
    if (sec.heading) {
      md += `## ${sec.heading}\n\n`
    }
    const c = sec.content
    if (!c) continue

    // 参数区：h4 参数块（strong=名称, span=类型, em=版本） + 描述 p/pre
    if (/^## (参数|选项)/.test(sec.heading || '') || (sec.heading === null && /class="parameter"/.test(c))) {
      md += parseParameter(c)
    } else if (sec.heading === '示例' || /class="example"/.test(c)) {
      md += parseExample(c)
    } else {
      // 概述 / desc 区
      md += parseDesc(c)
    }
  }

  md = md.replace(/\n{3,}/g, '\n\n').replace(/[ \t]+\n/g, '\n').trim()
  md += `\n\n---\n\n[返回 jQuery 手册](/tools/jquery/)\n`

  const front = `---
layout: tool
name: jquery
icon: css3
title: "${title}"
keywords: "${keywords}"
comments: true
published: true
---

`
  return front + md + '\n'
}

/* 概述 / desc 区：p / ul / pre */
function parseDesc(html) {
  let h = html
    .replace(/<div class="desc">/gi, '')
    .replace(/<div class="longdesc">/gi, '')
    .replace(/<\/div>/gi, '')
  // longdesc 内开头空段说明
  h = h.replace(/<p>\s*<\/p>/gi, '')
  return parseBlocks(h)
}

/* 参数区：h4 参数块 + 描述 + pre */
function parseParameter(html) {
  let h = html
    .replace(/<div class="parameter">/gi, '')
    .replace(/<\/div>/gi, '')
  let out = ''
  let rest = h
  const h4Re = /<h4[^>]*>([\s\S]*?)<\/h4>/gi
  let last = 0
  for (const m of rest.matchAll(h4Re)) {
    const before = rest.slice(last, m.index).trim()
    if (before) out += parseBlocks(before)
    out += parseParamHeading(m[1])
    last = m.index + m[0].length
  }
  if (rest.slice(last).trim()) out += parseBlocks(rest.slice(last))
  return out
}

/* h4 参数头：<strong>名称</strong><span>类型</span><em>版本</em> */
function parseParamHeading(h4Html) {
  let h = h4Html
  const strong = /<strong[^>]*>([\s\S]*?)<\/strong>/i.exec(h)
  const span = /<span[^>]*>([\s\S]*?)<\/span>/i.exec(h)
  const em = /<em[^>]*>([\s\S]*?)<\/em>/i.exec(h)
  const name = strong ? inlineHtml(strong[1]) : inlineHtml(h)
  const type = span ? inlineHtml(span[1]) : ''
  const ver = em ? inlineHtml(em[1]) : ''
  let line = '### ' + name
  if (type) line += ' `' + type + '`'
  if (ver) line += ' `' + ver + '`'
  return line + '\n\n'
}

/* 示例区：描述(h4) + p + 代码类型(h5) + pre */
function parseExample(html) {
  let h = html
    .replace(/<div class="example">/gi, '')
    .replace(/<\/div>/gi, '')
  let out = ''
  let rest = h
  // 按 h4/h5/pre 顺序逐块处理
  const re = /<h[45][^>]*>([\s\S]*?)<\/h[45]>|<pre[^>]*>[\s\S]*?<\/pre>/gi
  let last = 0
  let pendingLabel = ''
  for (const m of rest.matchAll(re)) {
    const before = rest.slice(last, m.index).trim()
    if (before) {
      const t = inlineHtml(before)
      if (t) out += t + '\n\n'
    }
    const token = m[0]
    if (/^<h4/.test(token)) {
      const text = inlineHtml(m[1])
      if (text) out += `**${text}**\n\n`
    } else if (/^<h5/.test(token)) {
      pendingLabel = inlineHtml(m[1])
    } else {
      const lang = /js|javascript|jquery|代码/i.test(pendingLabel) ? 'js'
        : /html/i.test(pendingLabel) ? 'html'
        : /css/i.test(pendingLabel) ? 'css'
        : ''
      const label = pendingLabel ? `**${pendingLabel}**` : ''
      const code = extractPre(token)
      if (label) out += label + '\n\n'
      out += codeFence(code, lang) + '\n\n'
      pendingLabel = ''
    }
    last = m.index + m[0].length
  }
  if (rest.slice(last).trim()) out += inlineHtml(rest.slice(last)) + '\n\n'
  return out
}

/* ============================ 索引页转换 ============================ */

function convertIndex(html) {
  const fmMatch = /^---\n([\s\S]*?)\n---/.exec(html)
  const fm = fmMatch ? fmMatch[1] : ''
  const get = (k) => {
    const m = new RegExp(`^${k}:\\s*(.*)$`, 'm').exec(fm)
    return m ? m[1].trim().replace(/^["']|["']$/g, '') : ''
  }
  const title = get('title') || 'jQuery 手册'
  const keywords = get('keywords')

  let body = html.replace(/^---\n[\s\S]*?\n---\n?/, '')
  body = body.replace(/<div class="jq-cheetsheat[^"]*"[^>]*>/gi, '')

  let md = `# ${title}\n\n`
  md += parseCheatsheet(body)

  md = md.replace(/\n{3,}/g, '\n\n').replace(/[ \t]+\n/g, '\n').trim()

  const front = `---
layout: tool
name: jquery
icon: css3
title: "${title}"
category: 常用对照表
keywords: "${keywords}"
comments: true
published: true
---

`
  return front + md + '\n'
}

/* 速查表：h2=大分类，h3=小分类，a=链接（HTML 结构松散，按 token 顺序重组） */
function parseCheatsheet(html) {
  // 逐 token 扫描：h2 / h3 / a(+sup) / del
  const tokens = []
  const tokenRe = /<h2[^>]*>([\s\S]*?)<\/h2>|<h3[^>]*>([\s\S]*?)<\/h3>|<a\s+[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi
  for (const m of html.matchAll(tokenRe)) {
    if (m[0].startsWith('<h2')) {
      tokens.push({ kind: 'h2', text: m[1] })
    } else if (m[0].startsWith('<h3')) {
      tokens.push({ kind: 'h3', text: m[2] })
    } else {
      tokens.push({ kind: 'a', href: m[3], label: m[4], index: m.index })
    }
  }
  // 为每个 a 找到紧跟其后的 <sup> 版本标记
  const supRe = /<sup[^>]*>([\s\S]*?)<\/sup>/gi
  const sups = [...html.matchAll(supRe)]
  let out = ''
  let curGroup = ''
  let groupLines = []
  const flushGroup = () => {
    if (!curGroup && !groupLines.length) return
    if (curGroup) out += `### ${curGroup}\n\n`
    for (const l of groupLines) out += '- ' + l + '\n'
    out += '\n'
    groupLines = []
  }
  for (const t of tokens) {
    if (t.kind === 'h2') {
      flushGroup()
      const text = inlineHtml(t.text)
      if (text) out += `## ${text}\n\n`
      curGroup = ''
    } else if (t.kind === 'h3') {
      flushGroup()
      curGroup = inlineHtml(t.text)
    } else {
      // a：链接标签可能被 <del> 包裹（内联已处理成 ~~..~~）
      let label = inlineHtml(t.label)
      // 检查紧随其后的 <sup>（40 字符内）
      const after = html.slice(t.index + /<a\s+[^>]*href="[^"]*"[^>]*>[\s\S]*?<\/a>/i.exec(html.slice(t.index))[0].length)
      const nextSup = sups.find((s) => s.index >= t.index && s.index < t.index + 200)
      const supAfterLink = /^[\s]*<sup/i.test(after)
      if (supAfterLink && nextSup) {
        label += ' <sup>' + inlineHtml(nextSup[1]) + '</sup>'
      }
      groupLines.push(`[${label}](${t.href})`)
    }
  }
  flushGroup()
  return out
}

/* ============================ 主流程 ============================ */

function main() {
  const indexHtml = readFileSync(join(SRC_DIR, '..', 'jquery.html'), 'utf8')
  const indexMd = convertIndex(indexHtml)
  mkdirSync(DST_DIR, { recursive: true })
  writeFileSync(join(DST_DIR, 'index.md'), indexMd)
  console.log(`✓ index.md (${indexMd.length} chars)`)

  const files = readdirSync(SRC_DIR).filter((f) => f.endsWith('.html') && f !== 'jquery.html')
  let count = 0
  const failed = []
  for (const f of files) {
    const name = f.replace(/\.html$/, '')
    const html = readFileSync(join(SRC_DIR, f), 'utf8')
    try {
      const md = convertSubPage(html)
      const dir = join(DST_DIR, name)
      mkdirSync(dir, { recursive: true })
      writeFileSync(join(dir, 'index.md'), md)
      count++
    } catch (e) {
      failed.push(`${name}: ${e.message}`)
    }
  }
  console.log(`✓ ${count} 个子页迁移完成`)
  if (failed.length) {
    console.log('失败列表:')
    for (const f of failed) console.log('  - ' + f)
  }
}

main()

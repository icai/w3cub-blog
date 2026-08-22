/**
 * 一次性迁移脚本：将 docs/tools 下的 markdown 工具页改为 HtmlPage 直引
 * 数据源：/Users/terry/icai.github.io/source/_tools（带 Jekyll frontmatter 的 HTML）
 * 输出：docs/tools/<filename>.md 与 docs/tools/jquery/<name>/index.md
 */
import fs from 'node:fs'
import path from 'node:path'
import { load as yamlLoad } from 'js-yaml'

const SRC = '/Users/terry/icai.github.io/source/_tools'
const DOCS = '/Users/terry/nuecms-workspace/w3cub-blog/docs/tools'

function extractFm(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!m) return {}
  try {
    return yamlLoad(m[1]) ?? {}
  } catch {
    return {}
  }
}

// 仅当值需要转义（含空格/标点等）时用 JSON 引号，否则原样输出
function quote(v) {
  if (typeof v === 'boolean' || typeof v === 'number') return String(v)
  const s = String(v ?? '')
  if (/^[A-Za-z0-9_\-.\u4e00-\u9fa5]+$/.test(s)) return s
  return JSON.stringify(s)
}

/** 由源 frontmatter 生成 markdown 文件内容 */
function buildMd(fm, htmlPageName) {
  const lines = ['---', 'layout: tool']
  if (fm.name != null) lines.push(`name: ${quote(fm.name)}`)
  if (fm.icon) lines.push(`icon: ${quote(fm.icon)}`)
  if (fm.title) lines.push(`title: ${quote(fm.title)}`)
  if (fm.category) lines.push(`category: ${quote(fm.category)}`)
  if (fm.keywords) lines.push(`keywords: ${quote(fm.keywords)}`)
  if (fm.comments != null) lines.push(`comments: ${fm.comments}`)
  if (fm.published != null) lines.push(`published: ${fm.published}`)
  lines.push('---', '', `<HtmlPage name="${htmlPageName}" />`, '')
  return lines.join('\n')
}

let count = 0

// 1) 顶层工具页（写为 <name>/index.md，得到 /tools/<name>/ 尾斜杠 URL，与旧站一致）
for (const f of fs.readdirSync(SRC)) {
  if (!f.endsWith('.html')) continue
  const name = f.replace(/\.html$/, '')
  const raw = fs.readFileSync(path.join(SRC, f), 'utf8')
  const fm = extractFm(raw)
  const md = buildMd(fm, name)

  if (name === 'jquery') {
    // jquery 手册索引：路由为 /tools/jquery/，写入 docs/tools/jquery/index.md
    fs.mkdirSync(path.join(DOCS, 'jquery'), { recursive: true })
    fs.writeFileSync(path.join(DOCS, 'jquery', 'index.md'), md)
  } else {
    const dir = path.join(DOCS, name)
    fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(path.join(dir, 'index.md'), md)
  }
  console.log('top  ->', name)
  count++
}

// 2) jQuery 子页
const jqSrc = path.join(SRC, 'jquery')
for (const f of fs.readdirSync(jqSrc)) {
  if (!f.endsWith('.html')) continue
  const name = f.replace(/\.html$/, '')
  const raw = fs.readFileSync(path.join(jqSrc, f), 'utf8')
  const fm = extractFm(raw)
  const md = buildMd(fm, `jquery/${name}`)
  const dir = path.join(DOCS, 'jquery', name)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.md'), md)
  console.log('jq   ->', name)
  count++
}

console.log(`\ndone, ${count} pages migrated`)

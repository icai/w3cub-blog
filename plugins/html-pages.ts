/**
 * vitepress:w3cub-html-pages —— 将外部 HTML 文件（旧 Jekyll 数据源）当作 VitePress 页面数据源
 *
 * 数据源约定（如 /Users/terry/icai.github.io/source/_tools）：
 *  - 每个工具页是一个带 Jekyll frontmatter 的 .html 文件：
 *      ---
 *      layout: tool
 *      name: keycode
 *      icon: keyboard-o
 *      title: KeyCode Table
 *      category: 常用对照表
 *      keywords: keycode,cheat sheet
 *      comments: true
 *      published: true
 *      graduated: true
 *      ---
 *      <正文 HTML>
 *  - 正文可能含内联 <style> / <script> 与外部 <script src>（含 {{ root_url }} 变量）
 *  - 站点外壳（侧边栏 / 导航 / 页脚）与标题 h1 由 VitePress 主题与 HtmlPage.vue 负责
 *
 * 插件功能：
 *  - 递归扫描数据源目录下所有 *.html
 *  - 解析 Jekyll frontmatter（js-yaml），暴露 frontmatter / title / icon / category / keywords
 *  - 处理 Liquid 变量（{{ root_url }} -> ''），提取正文 / 内联样式 / 内联脚本 / 外部脚本
 *  - 通过虚拟模块暴露数据：virtual:w3cub:html-pages
 *  - HtmlPage.vue 按 name（相对数据源目录的文件路径，不含扩展名）匹配并渲染
 *  - 开发模式监听数据源目录变更并触发整页刷新
 */
import fs from 'node:fs'
import path from 'node:path'
import { load as yamlLoad } from 'js-yaml'
import type { Plugin } from 'vite'

/* ------------------------------------------------------------------ */
/* 类型定义                                                             */
/* ------------------------------------------------------------------ */

export interface ToolFrontmatter {
  layout?: string
  name?: string
  icon?: string
  title?: string
  category?: string
  keywords?: string
  comments?: boolean
  published?: boolean
  graduated?: boolean
  sharing?: boolean
  footer?: boolean
  date?: string
  [key: string]: unknown
}

export interface HtmlPageData {
  /** 页面名：相对数据源目录的文件路径（不含扩展名），如 keycode / jquery/addBack */
  name: string
  /** 站点相对路由（含尾斜杠），如 /tools/keycode/ /tools/jquery/addBack/ */
  route: string
  /** 数据源绝对路径 */
  source: string
  /** frontmatter 原始元数据 */
  frontmatter: ToolFrontmatter
  title: string
  icon: string
  category: string
  keywords: string
  /** 正文 HTML（已去除 frontmatter / 内联 style / script / H1 标题，已处理 Liquid 变量） */
  content: string
  /** 内联 <style> 块 */
  styles: string[]
  /** 内联 <script>（无 src）源码块 */
  scripts: string[]
  /** 外部 <script src> 列表（已替换 {{ root_url }}，排除旧站全局 application-*.js） */
  scriptSrcs: string[]
  /** 正文脚本是否依赖 jQuery（渲染前需先加载 jQuery） */
  needsJQuery: boolean
}

export interface HtmlPagesOptions {
  /** 数据源目录（绝对路径或相对项目根），默认 docs/_toolpages */
  sourceDir?: string
  /** 路由前缀，默认 /tools */
  routePrefix?: string
  /** 站点根 URL，用于替换 {{ root_url }} 等 Jekyll 变量，默认空字符串（站内绝对路径 /assets/...） */
  baseUrl?: string
}

/* ------------------------------------------------------------------ */
/* 主插件                                                               */
/* ------------------------------------------------------------------ */

const VIRTUAL = '\0virtual:w3cub:html-pages'
const VIRTUAL_ID = 'virtual:w3cub:html-pages'

/** 旧站全局脚本指纹前缀，属于站点外壳，页面渲染时不需要 */
function isShellScript(src: string): boolean {
  return /application-[0-9a-f]+\.js/.test(src)
}

/** 解析 Jekyll frontmatter，返回 { frontmatter, body } */
function extractFrontmatter(raw: string): { frontmatter: ToolFrontmatter; body: string } {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!m) return { frontmatter: {}, body: raw }
  let frontmatter: ToolFrontmatter = {}
  try {
    const loaded = yamlLoad(m[1])
    if (loaded && typeof loaded === 'object') frontmatter = loaded as ToolFrontmatter
  } catch {
    frontmatter = {}
  }
  return { frontmatter, body: raw.slice(m[0].length) }
}

/** 旧站 FontAwesome 图标映射：<i class="fa fa-xxx"></i> -> 内联 SVG（+ 文字），避免按钮渲染为空白 */
const FA_ICON_SVG: Record<string, string> = {
  css3:
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>' +
    '<span>jQuery 手册</span>',
}

/** 将正文中的 FontAwesome 图标替换为内联 SVG（无映射时移除空 <i>） */
function transformFontAwesome(html: string): string {
  return html.replace(
    /<i[^>]*class="[^"]*\bfa\s+fa-([a-z0-9-]+)"[^>]*>\s*<\/i>/gi,
    (_m, name: string) => FA_ICON_SVG[name] ?? '',
  )
}

/** 处理 Jekyll/Liquid 变量：{{ root_url }} -> 站点根（默认空，得到 /assets/... 站内路径） */
function processLiquid(html: string, baseUrl: string): string {
  return html.replace(/\{\{\s*root_url\s*\}\}\s*/g, baseUrl)
}

function str(v: unknown): string {
  return v == null ? '' : String(v)
}

/** 解析单个数据源文件，返回页面数据（frontmatter 缺失或正文为空则返回 null） */
function parseSource(full: string, name: string, routePrefix: string, baseUrl: string): HtmlPageData | null {
  let raw: string
  try {
    raw = fs.readFileSync(full, 'utf8')
  } catch {
    return null
  }
  const { frontmatter, body } = extractFrontmatter(raw)
  if (!body || !body.trim()) return null

  const html = processLiquid(body, baseUrl)

  const styles = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1])
  // 内联脚本：无 src 属性
  const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((m) => m[1])
    .filter((s) => s.trim().length > 0)
  const scriptSrcs = [...html.matchAll(/<script\s+[^>]*src=["']([^"']+)["'][^>]*>/gi)]
    .map((m) => m[1])
    .filter((s) => !isShellScript(s))

  // 正文：去掉内联 style/script（由组件统一注入），并去掉 H1（标题由 HtmlPage 渲染 frontmatter.title），
  // 再替换旧站 FontAwesome 图标（fa fa-*）为内联 SVG
  const content = transformFontAwesome(
    html
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<h1[^>]*>[\s\S]*?<\/h1>/gi, '')
      .trim(),
  )

  const needsJQuery = /\bjQuery\b|\$\s*\(/.test(scripts.join('\n') + '\n' + scriptSrcs.join('\n'))

  return {
    name,
    route: `${routePrefix}/${name.replace(/\\/g, '/')}/`,
    source: full,
    frontmatter,
    title: str(frontmatter.title),
    icon: str(frontmatter.icon),
    category: str(frontmatter.category),
    keywords: str(frontmatter.keywords),
    content,
    styles,
    scripts,
    scriptSrcs,
    needsJQuery,
  }
}

export function createHtmlPages(options: HtmlPagesOptions = {}) {
  const sourceDir = path.resolve(process.cwd(), options.sourceDir ?? 'docs/_toolpages')
  const routePrefix = (options.routePrefix ?? '/tools').replace(/\/+$/, '')
  const baseUrl = options.baseUrl ?? ''

  let pages: HtmlPageData[] = []

  function scan() {
    const result: HtmlPageData[] = []
    if (!fs.existsSync(sourceDir)) {
      pages = result
      return
    }

    const walk = (dir: string, rel: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.name.startsWith('.')) continue
        const full = path.join(dir, entry.name)
        const relPath = rel ? path.join(rel, entry.name) : entry.name
        if (entry.isDirectory()) {
          walk(full, relPath)
        } else if (/\.html$/i.test(entry.name)) {
          // 页面名：相对数据源目录的文件路径（不含扩展名）
          const name = relPath.replace(/\.html$/i, '')
          const page = parseSource(full, name, routePrefix, baseUrl)
          if (page) result.push(page)
        }
      }
    }
    walk(sourceDir, '')
    pages = result.sort((a, b) => a.name.localeCompare(b.name))
  }

  const vitePlugin = (): Plugin => ({
    name: 'vitepress:w3cub-html-pages',
    enforce: 'pre',

    configResolved() {
      scan()
    },

    configureServer(server) {
      // 数据源在项目根之外，需显式加入 watcher
      try {
        server.watcher.add(sourceDir)
      } catch {
        /* 目录不存在时忽略 */
      }
      const reload = () => {
        scan()
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', (f) => {
        if (f.startsWith(sourceDir)) reload()
      })
      server.watcher.on('unlink', (f) => {
        if (f.startsWith(sourceDir)) reload()
      })
      server.watcher.on('change', (f) => {
        if (f.startsWith(sourceDir)) reload()
      })
    },

    resolveId(id) {
      return id === VIRTUAL_ID ? VIRTUAL : undefined
    },

    load(id) {
      if (id !== VIRTUAL) return undefined
      return `export default ${JSON.stringify(pages)}`
    },
  })

  return {
    pages,
    vitePlugin,
  }
}

export type HtmlPagesPlugin = ReturnType<typeof createHtmlPages>

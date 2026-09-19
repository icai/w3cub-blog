/**
 * vitepress:w3cub-slides —— 将 Markdown 幻灯片数据源渲染为 PPT 页面
 *
 * 数据源约定（docs/_slides，原 Jekyll source/_slides 迁移而来）：
 *  - 每场演讲是一个带 Jekyll frontmatter 的 .markdown / .md 文件：
 *      ---
 *      layout: slides
 *      published: true
 *      title: "Ruby Bus Presentation"
 *      description: ...
 *      keywords: ruby, slide, guide
 *      date: 2015-07-05T04:22:26+00:00
 *      comments: true
 *      author: Terry Cai
 *      slides: blood
 *      ---
 *  - 正文以 {% slide %} 分页（兼容 {%slide%} / {% slide_top %} / {% slide_bottom %}），
 *    以 {% endslide %} 收尾；图片使用 Jekyll 资源标签 {%asset path @path %}
 *
 * 插件功能：
 *  - 扫描 docs/_slides/*.{md,markdown}，解析 frontmatter（js-yaml）
 *  - 按 {% slide %} 拆分正文，用 markdown-it 将每张幻灯片渲染为 HTML 数组
 *  - 解析 {%asset xxx @path %} 为源资源（docs/public/assets 下的源文件，构建时原样输出；
 *    不引用 Jekyll 编译出的 xxx-<hash>.<ext> 指纹文件）
 *  - 通过虚拟模块暴露数据：virtual:w3cub:slides（SlidesPage 列表 / SlidesDeck 播放共用）
 *  - 为已发布演讲生成 Dynamic Routes 模板：docs/slides/[name]/index.md + index.paths.ts
 *    （虚拟页面，无每页物理 stub；模板已 .gitignore，关闭配置即不再产出页面）
 *    并清理已删除 / 未发布的旧式 stub；模板在 createSlides 时即生成，赶在 VitePress 扫描页面之前
 *  - 页面 URL 由可配置的 permalink 决定（Jekyll 风格，默认 /slides/:name/），
 *    通过 rewrites 将 staging 模板路径映射到 permalink 目标；目录式（尾斜杠）与
 *    文件式（.html）URL 均由 permalink 结尾控制
 *  - 开发模式监听数据源目录变更并触发整页刷新
 */
import fs from 'node:fs'
import path from 'node:path'
import { load as yamlLoad } from 'js-yaml'
import type { Plugin } from 'vite'
import type { PageData, SiteConfig } from 'vitepress'
import MarkdownIt from 'markdown-it'
import { markdownItMermaid } from './markdown-mermaid.js'
import { extractStagingParam, permalinkToMdPath, permalinkUrl, type PermalinkVars } from '@w3cub/blog'

/* ------------------------------------------------------------------ */
/* 类型定义                                                             */
/* ------------------------------------------------------------------ */

export interface SlideFrontmatter {
  layout?: string
  published?: boolean
  title?: string
  description?: string
  keywords?: string
  date?: unknown
  comments?: boolean
  author?: string
  /** reveal.js 主题名，如 blood / solarized */
  slides?: string
  [key: string]: unknown
}

export interface SlideData {
  /** 页面名：文件名（不含扩展名），如 ruby-bus-get-start */
  name: string
  /** 演示页站点路由（含尾斜杠），如 /slides/ruby-bus-get-start/ */
  route: string
  /** 站点绝对路由别名（= route，供组件 href 使用） */
  url: string
  /** 数据源绝对路径 */
  source: string
  /** frontmatter 原始元数据 */
  frontmatter: SlideFrontmatter
  title: string
  description: string
  keywords: string
  author: string
  /** 规范化日期 YYYY-MM-DD */
  date: string
  published: boolean
  /** 主题名（frontmatter.slides），默认 blood */
  theme: string
  /** 每张幻灯片的原始 markdown */
  slidesMarkdown: string[]
  /** 每张幻灯片渲染后的 HTML */
  slidesHtml: string[]
}

export interface SlidesOptions {
  /** 数据源目录（绝对路径或相对项目根），默认 docs/_slides */
  sourceDir?: string
  /** 生成的演讲页面 stub 目录（相对项目根），默认 docs/slides */
  pageDir?: string
  /** 指纹资源目录（相对项目根），默认 docs/public/assets */
  assetsDir?: string
  /**
   * 演讲页 URL 的 Jekyll 风格 permalink 模板，默认 /slides/:name/。
   * 支持占位符：:name/:title/:slug/:path。
   * 以 / 结尾 -> 目录式 URL（/slides/<name>/）；以 .html 结尾 -> 文件式 URL（/slides/<name>.html）；
   * 无尾斜杠亦无扩展名 -> 视为文件式，URL 补 .html。
   */
  permalink?: string
}

/* ------------------------------------------------------------------ */
/* 解析辅助                                                             */
/* ------------------------------------------------------------------ */

const VIRTUAL = '\0virtual:w3cub:slides'
const VIRTUAL_ID = 'virtual:w3cub:slides'

/** 幻灯片 markdown 渲染器（与博客插件一致：html / breaks / linkify + mermaid 图） */
const md = new MarkdownIt({ html: true, breaks: true, linkify: true })
md.use(markdownItMermaid)

/** 分页标签：{% slide %} / {%slide%} / {% slide_top %} / {% slide_bottom %} */
const SLIDE_RE = /\{%-?\s*slide(?:_top|_bottom)?\s*-?%\}/gi
const ENDSLIDE_RE = /\{%-?\s*endslide\s*-?%\}/gi
/** Jekyll 图片语法：![alt]({%asset path @path %} =WxH)，尺寸可选 */
const IMAGE_RE =
  /!\[([^\]]*)\]\(\{%-?\s*asset\s+([^%]+?)\s+@path\s*-?%\}(\s*=\s*(\d+)\s*x\s*(\d+))?\s*\)/gi
/** 独立资源标签（非图片上下文）：{%asset path @path %} */
const ASSET_RE = /\{%-?\s*asset\s+([^%]+?)\s+@path\s*-?%\}/gi

/** 解析 Jekyll frontmatter，返回 { frontmatter, body } */
function extractFrontmatter(raw: string): { frontmatter: SlideFrontmatter; body: string } {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!m) return { frontmatter: {}, body: raw }
  let frontmatter: SlideFrontmatter = {}
  try {
    const loaded = yamlLoad(m[1])
    if (loaded && typeof loaded === 'object') frontmatter = loaded as SlideFrontmatter
  } catch {
    frontmatter = {}
  }
  return { frontmatter, body: raw.slice(m[0].length) }
}

/** 把日期规范化为 YYYY-MM-DD（js-yaml 可能解析为 Date 对象） */
function normalizeDate(d: unknown): string {
  if (!d) return ''
  const s = d instanceof Date ? d.toISOString() : String(d)
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})/)
  return m ? `${m[1]}-${m[2]}-${m[3]}` : s.slice(0, 10)
}

function str(v: unknown): string {
  return v == null ? '' : String(v)
}

/** 把正文按 {% slide %} 拆分为幻灯片 markdown 数组（去掉空块与 {% endslide %}） */
function splitSlides(body: string): string[] {
  return body
    .replace(ENDSLIDE_RE, '')
    .split(SLIDE_RE)
    .map((s) => s.trim())
    .filter(Boolean)
}

/**
 * 扫描 docs/public/assets，建立「源文件路径 -> 站内 URL」映射。
 * 只登记无指纹的源文件（跳过 Jekyll 编译输出的 xxx-<hash>.<ext>），
 * 这样 {%asset xxx @path %} 引用的始终是源文件，由 VitePress 构建原样输出。
 * 同时登记「相对路径」（posts/ruby-bus/ruby_logo.png）与「裸文件名」（ruby_logo.png）
 * 两个 key，兼容两种写法。
 */
function buildAssetMap(assetsDir: string): Map<string, string> {
  const map = new Map<string, string>()
  if (!fs.existsSync(assetsDir)) return map
  const walk = (dir: string, prefix: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('.')) continue
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        walk(full, path.join(prefix, entry.name))
      } else {
        // 跳过指纹文件，避免引用到 Jekyll 编译输出
        if (/^.*-[0-9a-f]{32,}\.\w+$/.test(entry.name)) continue
        const rel = path.relative(assetsDir, full).split(path.sep).join('/')
        const url = `/assets/${rel}`
        const relKey = prefix ? `${prefix}/${entry.name}`.split(path.sep).join('/') : entry.name
        if (!map.has(relKey)) map.set(relKey, url)
        if (!map.has(entry.name)) map.set(entry.name, url)
      }
    }
  }
  walk(assetsDir, '')
  return map
}

/**
 * 解析正文中的 Jekyll 资源：
 *  - 完整图片语法 ![alt]({%asset path @path %} =WxH) 转为 <img width height>（保留 kramdown 尺寸）
 *  - 独立资源标签 {%asset path @path %} 替换为站内 URL
 */
function resolveAssets(mdText: string, assets: Map<string, string>): string {
  let out = mdText.replace(IMAGE_RE, (_m, alt: string, key: string, _sz: string, w: string, h: string) => {
    const src = assets.get(key.trim()) ?? `/assets/${key.trim()}`
    const attrs = [`src="${src}"`, `alt="${alt}"`]
    if (w && h) attrs.push(`width="${w}"`, `height="${h}"`)
    return `<img ${attrs.join(' ')} />`
  })
  out = out.replace(ASSET_RE, (_m, key: string) => {
    return assets.get(key.trim()) ?? `/assets/${key.trim()}`
  })
  return out
}

/** 演讲页 permalink 占位符变量 */
function slidePermalinkVars(name: string, frontmatter: SlideFrontmatter): PermalinkVars {
  return {
    name,
    title: str(frontmatter.title),
    slug: name,
    path: name,
  }
}

/** 解析单个数据源文件，返回幻灯片数据（无有效分页则返回 null） */
function parseSource(full: string, name: string, permalink: string, assetsDir: string): SlideData | null {
  let raw: string
  try {
    raw = fs.readFileSync(full, 'utf8')
  } catch {
    return null
  }
  const { frontmatter, body } = extractFrontmatter(raw)
  const blocks = splitSlides(body)
  if (!blocks.length) return null

  const assets = buildAssetMap(assetsDir)
  const slidesMarkdown = blocks.map((b) => resolveAssets(b, assets))
  const route = permalinkUrl(permalink, slidePermalinkVars(name, frontmatter))

  return {
    name,
    route,
    url: route,
    source: full,
    frontmatter,
    title: str(frontmatter.title),
    description: str(frontmatter.description),
    keywords: str(frontmatter.keywords),
    author: str(frontmatter.author),
    date: normalizeDate(frontmatter.date),
    published: frontmatter.published !== false,
    theme: str(frontmatter.slides) || 'blood',
    slidesMarkdown,
    slidesHtml: slidesMarkdown.map((s) => md.render(s)),
  }
}

/* ------------------------------------------------------------------ */
/* 主插件                                                               */
/* ------------------------------------------------------------------ */

export function createSlides(options: SlidesOptions = {}) {
  const sourceDir = path.resolve(process.cwd(), options.sourceDir ?? 'docs/_slides')
  const pageDir = path.resolve(process.cwd(), options.pageDir ?? 'docs/slides')
  const assetsDir = path.resolve(process.cwd(), options.assetsDir ?? 'docs/public/assets')
  const permalink = options.permalink ?? '/slides/:name/'
  // staging 模板目录相对 VitePress srcDir（本项目为 docs）的路径，如 slides，用于 rewrites 反解参数
  const srcDir = path.resolve(process.cwd(), 'docs')
  const stagingDir =
    path.relative(srcDir, pageDir).split(path.sep).join('/') || path.basename(pageDir)

  let items: SlideData[] = []

  function scan() {
    const result: SlideData[] = []
    if (!fs.existsSync(sourceDir)) {
      items = result
      return
    }
    for (const entry of fs.readdirSync(sourceDir, { withFileTypes: true })) {
      if (entry.isDirectory()) continue
      if (!/\.(markdown|md)$/i.test(entry.name)) continue
      const name = entry.name.replace(/\.(markdown|md)$/i, '')
      const slide = parseSource(path.join(sourceDir, entry.name), name, permalink, assetsDir)
      if (slide) result.push(slide)
    }
    items = result.sort((a, b) => a.date.localeCompare(b.date) || a.name.localeCompare(b.name))
  }

  /**
   * 为已发布演讲生成 Dynamic Routes 模板（docs/slides/[name]/index.md + index.paths.ts），
   * 每个 /slides/<name>/ 均为虚拟页面，由 VitePress 在运行时按 paths 数据动态枚举。
   * 模板放在 [name]/index.md 下，resolvedPath 形如 slides/ruby-bus-get-start/index.md，
   * 从而保持旧站风格的尾斜杠干净 URL（/slides/<name>/ -> <name>/index.html）。
   * 无物理源文件（模板已 .gitignore 不入仓库，模板本身不含页面数据）。
   * 同时清理旧式 stub（docs/slides/<name>/index.md）与旧式平铺模板。在 createSlides 时立即执行一次，
   * 确保 VitePress 扫描 srcDir 页面之前模板已就绪。
   */
  const GEN_MARK = '<!-- @generated by w3cub:slides -->'

  function writeFileIfChanged(file: string, content: string) {
    if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== content) {
      fs.mkdirSync(path.dirname(file), { recursive: true })
      fs.writeFileSync(file, content, 'utf8')
    }
  }

  function removeFileIfExists(file: string) {
    if (fs.existsSync(file)) fs.rmSync(file, { force: true })
  }

  function pathsModule(entries: Record<string, string>[]): string {
    const lines = entries.map((e) => `    { params: ${JSON.stringify(e)} },`).join('\n')
    return (
      '// @generated by w3cub:slides —— 由幻灯片插件按 _slides 数据生成，请勿手动编辑\n' +
      `export default {\n  paths: () => [\n${lines}\n  ],\n}\n`
    )
  }

  function syncPages() {
    if (!items.length) return
    fs.mkdirSync(pageDir, { recursive: true })

    // 注意：frontmatter（--- 开头）必须在文件首行，生成标记注释须放在 frontmatter 之后
    writeFileIfChanged(
      path.join(pageDir, '[name]', 'index.md'),
      `---\nlayout: page\ntitle: Talks\n---\n\n${GEN_MARK}\n<SlidesDeck />\n`,
    )
    writeFileIfChanged(
      path.join(pageDir, '[name]', 'index.paths.ts'),
      pathsModule(items.filter((s) => s.published).map((s) => ({ name: s.name }))),
    )

    // 清理旧式平铺模板（docs/slides/[name].md + [name].paths.ts），统一改为 [name]/index.md 目录式
    removeFileIfExists(path.join(pageDir, '[name].md'))
    removeFileIfExists(path.join(pageDir, '[name].paths.ts'))

    // 清理旧式 stub（docs/slides/<name>/index.md），统一改为动态路由；跳过动态模板目录 [name]
    for (const entry of fs.readdirSync(pageDir, { withFileTypes: true })) {
      if (!entry.isDirectory() || entry.name.startsWith('[')) continue
      const genFile = path.join(pageDir, entry.name, 'index.md')
      if (fs.existsSync(genFile) && fs.readFileSync(genFile, 'utf8').includes('<SlidesDeck')) {
        fs.rmSync(path.join(pageDir, entry.name), { recursive: true, force: true })
      }
    }
  }

  // 动态路由页面由 [name].md 模板生成，frontmatter 只有通用标题；
  // 这里按 params.name 补全每页真实标题（演讲标题）
  async function transformPageData(
    pageData: PageData,
    _ctx: { siteConfig: SiteConfig },
  ) {
    const p = pageData.params
    if (!p || typeof p.name !== 'string') return
    const s = items.find((x) => x.name === p.name)
    if (s) pageData.title = s.title
  }

  // 演讲页 URL 由 permalink 决定；staging 模板（docs/slides/[name]/index.md）仅负责枚举页面，
  // 这里把 staging 的 resolvedPath（slides/<name>/index.md）重写为 permalink 目标。
  function rewrites(page: string): string | undefined {
    const param = extractStagingParam(page, stagingDir)
    if (param == null) return undefined
    const item = items.find((x) => x.name === param)
    if (!item) return undefined
    return permalinkToMdPath(item.route)
  }

  // 首次同步：此时 VitePress 尚未扫描页面，写入的 stub 会被识别为页面
  scan()
  syncPages()

  const vitePlugin = (): Plugin => ({
    name: 'vitepress:w3cub-slides',
    enforce: 'pre',

    configResolved() {
      scan()
      syncPages()
    },

    configureServer(server) {
      try {
        server.watcher.add(sourceDir)
      } catch {
        /* 目录不存在时忽略 */
      }
      const reload = () => {
        scan()
        syncPages()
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
      return `export default ${JSON.stringify(items)}`
    },
  })

  return {
    items,
    vitePlugin,
    transformPageData,
    rewrites,
  }
}

export type SlidesPlugin = ReturnType<typeof createSlides>

/**
 * vitepress:w3cub-blog —— W3cub Blog 的 VitePress 内容插件
 *
 * 功能：
 *  - 扫描 docs/_posts/*.md（原 Octopress/Jekyll 格式文件名 YYYY-MM-DD-slug.md）
 *  - 解析 frontmatter（title / categories / tags / comments / date 等）
 *  - 通过 rewrites 将每篇帖子映射为 permalink 配置的 URL（Jekyll 风格，默认
 *    /blog/:year/:month/:day/:title/；目录式（尾斜杠）与文件式（.html）由 permalink 结尾决定）
 *  - 提供虚拟模块数据：virtual:w3cub:posts / :categories / :tags / :archives
 *  - 开发模式监听 _posts 目录变更并触发整页刷新
 *  - 构建结束后生成 atom.xml 与 sitemap.xml
 */
import fs from 'node:fs'
import path from 'node:path'
import { hanziToPinyin } from './pinyin.js'
import type { Plugin } from 'vite'
import type { PageData, SiteConfig } from 'vitepress'
import MarkdownIt from 'markdown-it'
import { permalinkToMdPath, permalinkUrl, type PermalinkVars } from './permalink.js'

/* ------------------------------------------------------------------ */
/* 类型定义                                                             */
/* ------------------------------------------------------------------ */

export interface W3cubPost {
  /** 文件名，如 2012-11-10-music-city-hall.md */
  file: string
  /** 重写后的相对路径，如 blog/2012/11/10/music-city-hall.md */
  relativePath: string
  title: string
  /** 原始 frontmatter date 字符串 */
  date: string
  /** 规范化日期 YYYY-MM-DD */
  year: string
  month: string
  day: string
  slug: string
  /** 站点相对路由（含尾斜杠） */
  route: string
  /** 站点绝对 URL */
  url: string
  categories: string[]
  tags: string[]
  comments: boolean
  layout: string
  /** 摘要原始 markdown（<!--more--> 之前） */
  excerpt: string
  /** 摘要渲染后的 HTML */
  excerptHtml: string
  /** 是否存在 <!--more--> 分隔符（有则列表页显示 "Read on" 链接） */
  hasMore: boolean
  /** 是否显示版权声明（frontmatter statement: true） */
  statement: boolean
  /** 是否为翻译文章（frontmatter translate: true） */
  translate: boolean
  /** 原文标题（翻译文章） */
  originaltitle?: string
  /** 原文链接（翻译文章） */
  originalurl?: string
}

export interface W3cubArchiveGroup {
  year: string
  months: { month: string; posts: W3cubPost[] }[]
}

export interface W3cubTaxonomy {
  name: string
  /** 用于 URL 的 slug（对齐旧站 Jekyll to_url 产物） */
  slug: string
  count: number
  posts: W3cubPost[]
}

/**
 * 站点全局配置的最小接口。
 * 博客插件仅消费 title / author / url 用于 feed / sitemap；
 * 其余字段原样透传到 virtual:w3cub:site 供主题读取（本站传入 plugins/site-config.ts）。
 */
export interface BlogSite {
  url?: string
  title?: string
  author?: string
}

export interface W3cubBlogOptions {
  /** _posts 目录（相对项目根） */
  postsDir?: string
  /** 路由前缀，默认 /blog（作为默认 permalink 前缀，并用于标签/分类/分页/feed 路由） */
  routePrefix?: string
  /**
   * 博客文章 URL 的 Jekyll 风格 permalink 模板，默认 /blog/:year/:month/:day/:title/。
   * 支持占位符：:year :month :day :i_month :i_day :short_year :title :slug :name :categories。
   * 以 / 结尾 -> 目录式 URL（/blog/2012/11/10/music-city-hall/）；
   * 以 .html 结尾 -> 文件式 URL（/blog/2012/11/10/music-city-hall.html）；
   * 无尾斜杠亦无扩展名 -> 视为文件式，URL 补 .html。
   */
  permalink?: string
  /** 站点地址（用于生成绝对 URL / atom / sitemap） */
  baseUrl?: string
  /** 首页每页文章数，默认 10 */
  pageSize?: number
  /** atom 订阅条数，默认 20 */
  feedCount?: number
  /** 标签/分类动态路由模板的父目录（相对项目根），默认 docs/blog */
  taxonomyPageDir?: string
  /** 分页动态路由模板的目录（相对项目根），默认 docs/posts */
  paginationPageDir?: string
  /**
   * 是否生成标签/分类详情页的动态路由模板（docs/blog/tags|categories/[slug].md + [slug].paths.ts）。
   * 默认 true。模板本身不含任何页面数据，实际页面由 VitePress Dynamic Routes 按 _posts 数据
   * 在运行时动态枚举（每个 /blog/tags/<slug>/、/blog/categories/<slug>/ 均为虚拟页面，无物理源文件）。
   * 关闭后对应 URL 将不再产出页面。
   */
  generateTaxonomyPages?: boolean
  /**
   * 是否生成分页（第 2..N 页）的动态路由模板（docs/posts/[n].md + [n].paths.ts）。默认 true。
   * 关闭后 /posts/<n>/ 将不再产出页面（首页第 1 页不受影响）。
   */
  generatePaginationPages?: boolean
  /** 站点全局配置（标题/作者/社交等），透传到 virtual:w3cub:site；title/author/url 用于 feed/sitemap。 */
  site?: BlogSite
  /** 标签/分类 slug 生成函数，默认对中文做拼音、其余按小写连字符规则。可按需覆盖。 */
  slugify?: (name: string) => string
}

/* ------------------------------------------------------------------ */
/* 轻量 frontmatter 解析器（支持本博客所用到的 YAML 子集）                  */
/* ------------------------------------------------------------------ */

function unquote(s: string): string {
  const t = s.trim()
  if (t.length >= 2) {
    const c = t[0]
    const last = t[t.length - 1]
    if ((c === '"' && last === '"') || (c === "'" && last === "'")) {
      return t.slice(1, -1)
    }
    // 中文引号
    if (c === '“' && last === '”') return t.slice(1, -1)
  }
  return t
}

function parseScalar(raw: string): string | boolean | number {
  const v = raw.trim()
  if (v === 'true') return true
  if (v === 'false') return false
  if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v)
  return unquote(v)
}

function parseList(raw: string): string[] {
  const v = raw.trim()
  if (v.startsWith('[') && v.endsWith(']')) {
    return v
      .slice(1, -1)
      .split(',')
      .map((s) => String(parseScalar(s)))
      .filter(Boolean)
  }
  const s = parseScalar(v)
  return s === true || s === false || s === undefined || s === null
    ? []
    : [String(s)]
}

interface RawFrontmatter {
  [key: string]: string | boolean | number | string[] | undefined
}

function parseFrontmatter(content: string): { data: RawFrontmatter; body: string } {
  const data: RawFrontmatter = {}
  const m = content.match(/^\ufeff?---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!m) return { data, body: content }
  const block = m[1]
  for (const line of block.split(/\r?\n/)) {
    const idx = line.indexOf(':')
    if (idx <= 0) continue
    const key = line.slice(0, idx).trim()
    const raw = line.slice(idx + 1).trim()
    if (!key) continue
    if (raw.startsWith('[')) {
      // 流式数组可能换行，这里仅处理单行；多行数组暂不支持
      data[key] = parseList(raw)
    } else {
      data[key] = parseScalar(raw)
    }
  }
  return { data, body: content.slice(m[0].length) }
}

/* ------------------------------------------------------------------ */
/* 标签 / 分类 slug 化                                                    */
/* ------------------------------------------------------------------ */

/**
 * 个别标签无法用拼音规则还原（如需要保留的历史 URL），直接映射。
 * 新内容建议使用 ASCII 标签，会被下方通用规则自动处理。
 */
const SLUG_OVERRIDES: Record<string, string> = {
  知乎: 'zhi-hu',
}

/** 中文 -> 连续小写拼音（无音调），非中文片段原样保留，用于标签/分类 slug 化 */
function toPinyin(name: string): string {
  return hanziToPinyin(name)
}

/** 生成标签/分类 slug：小写、空格/下划线 -> 连字符，去掉其余标点。
 * 中文先转为拼音（如 总结 -> zongjie），保证 URL 不含中文字符。
 * 注：VitePress 对所有文件路由一律转为小写输出，因此 slug 统一小写以保持一致。 */
function toUrl(name: string): string {
  const hit = SLUG_OVERRIDES[name]
  if (hit) return hit
  return toPinyin(name)
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/[^\w-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** 文章 permalink 占位符变量（Jekyll 语义：:title 即文件名 slug；:categories 为分类 slug 以 / 连接） */
function postPermalinkVars(
  year: string,
  month: string,
  day: string,
  slug: string,
  categories: string[],
  slugify: (name: string) => string,
): PermalinkVars {
  return {
    year,
    month,
    day,
    title: slug,
    slug,
    name: slug,
    categories: categories.map((c) => slugify(c)).join('/'),
    i_month: String(Number(month)),
    i_day: String(Number(day)),
    short_year: year.slice(2),
  }
}

/* ------------------------------------------------------------------ */
/* 主插件                                                               */
/* ------------------------------------------------------------------ */

const VIRTUAL_PREFIX = '\0virtual:w3cub:'

function scanFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isFile() && /^\d{4}-\d{2}-\d{2}-.+\.(?:md|markdown|mdown)$/.test(e.name))
    .map((e) => e.name)
    .sort()
}

export function createW3cubBlog(options: W3cubBlogOptions = {}) {
  const postsDir = path.resolve(process.cwd(), options.postsDir ?? 'docs/_posts')
  const routePrefix = (options.routePrefix ?? '/blog').replace(/\/+$/, '')
  const permalink = options.permalink ?? `${routePrefix}/:year/:month/:day/:title/`
  const baseUrl = (options.baseUrl ?? 'https://example.com').replace(/\/+$/, '')
  const pageSize = options.pageSize ?? 10
  const feedCount = options.feedCount ?? 20
  const taxonomyPageDir = path.resolve(process.cwd(), options.taxonomyPageDir ?? 'docs/blog')
  const paginationPageDir = path.resolve(process.cwd(), options.paginationPageDir ?? 'docs/posts')
  const generateTaxonomyPages = options.generateTaxonomyPages !== false
  const generatePaginationPages = options.generatePaginationPages !== false
  const slugify = options.slugify ?? toUrl
  const site: BlogSite = { ...(options.site ?? {}), url: baseUrl }

  let posts: W3cubPost[] = []
  const md = new MarkdownIt({ html: true, breaks: true, linkify: true })

  function scan() {
    const files = scanFiles(postsDir)
    const list: W3cubPost[] = []

    for (const file of files) {
      const fm = file.match(/^(\d{4})-(\d{2})-(\d{2})-(.+)\.(?:md|markdown|mdown)$/)
      if (!fm) continue
      const [, year, month, day, slug] = fm
      const full = fs.readFileSync(path.join(postsDir, file), 'utf8')
      const { data } = parseFrontmatter(full)

      const categories = Array.isArray(data.categories)
        ? data.categories
        : data.categories
          ? [String(data.categories)]
          : data.category
            ? [String(data.category)]
            : []
      const tags = Array.isArray(data.tags)
        ? data.tags
        : data.tags
          ? [String(data.tags)]
          : []

      const route = permalinkUrl(permalink, postPermalinkVars(year, month, day, slug, categories, slugify))
      const dateStr = String(data.date || `${year}-${month}-${day}`)
      const comments = data.comments !== false
      const statement = data.statement === true
      const translate = data.translate === true

      // 摘要：<!--more--> 之前的部分
      const hasMore = /<!--\s*more\s*-->/i.test(full)
      let excerpt = full.split(/<!--\s*more\s*-->/i)[0] ?? ''
      // 去掉 frontmatter
      const fmEnd = excerpt.match(/^\ufeff?---\r?\n[\s\S]*?\r?\n---\r?\n?/)
      if (fmEnd) excerpt = excerpt.slice(fmEnd[0].length)
      excerpt = excerpt.trim()

      list.push({
        file,
        // 重写后的相对路径（由 permalink 决定），如 blog/2012/11/10/music-city-hall/index.md
        relativePath: permalinkToMdPath(route),
        title: String(data.title ?? slug),
        date: dateStr,
        year,
        month,
        day,
        slug,
        route,
        url: `${baseUrl}${route}`,
        categories,
        tags,
        comments,
        layout: String(data.layout ?? 'post'),
        excerpt,
        excerptHtml: md.render(excerpt),
        hasMore,
        statement,
        translate,
        originaltitle: data.originaltitle ? String(data.originaltitle) : undefined,
        originalurl: data.originalurl ? String(data.originalurl) : undefined,
      })
    }

    // 按时间倒序
    list.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    posts = list
  }

  /* ------------------------- 派生数据 ------------------------- */

  function getCategories(): W3cubTaxonomy[] {
    const map = new Map<string, W3cubPost[]>()
    for (const p of posts) {
      for (const c of p.categories) {
        if (!map.has(c)) map.set(c, [])
        map.get(c)!.push(p)
      }
    }
    return [...map.entries()]
      .map(([name, ps]) => ({ name, slug: slugify(name), count: ps.length, posts: ps }))
      .sort((a, b) => a.name.localeCompare(b.name))
  }

  function getTags(): W3cubTaxonomy[] {
    const map = new Map<string, W3cubPost[]>()
    for (const p of posts) {
      for (const t of p.tags) {
        if (!map.has(t)) map.set(t, [])
        map.get(t)!.push(p)
      }
    }
    return [...map.entries()]
      .map(([name, ps]) => ({ name, slug: slugify(name), count: ps.length, posts: ps }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
  }

  function getArchives(): W3cubArchiveGroup[] {
    const groups = new Map<string, Map<string, W3cubPost[]>>()
    for (const p of posts) {
      if (!groups.has(p.year)) groups.set(p.year, new Map())
      const ym = groups.get(p.year)!
      if (!ym.has(p.month)) ym.set(p.month, [])
      ym.get(p.month)!.push(p)
    }
    return [...groups.entries()]
      .sort((a, b) => Number(b[0]) - Number(a[0]))
      .map(([year, months]) => ({
        year,
        months: [...months.entries()]
          .sort((a, b) => Number(b[0]) - Number(a[0]))
          .map(([month, ps]) => ({ month, posts: ps })),
      }))
  }

  function getPosts(page = 1): { items: W3cubPost[]; page: number; totalPages: number; total: number } {
    const totalPages = Math.max(1, Math.ceil(posts.length / pageSize))
    const p = Math.min(Math.max(1, page), totalPages)
    return {
      items: posts.slice((p - 1) * pageSize, p * pageSize),
      page: p,
      totalPages,
      total: posts.length,
    }
  }

  /* ------------------- 动态路由页面（virtual 页面，无需物理 stub） ------------------- */
  /*
   * VitePress 1.4+ 原生支持 Dynamic Routes：
   *  - docs/blog/tags/[slug].md + [slug].paths.ts   → 每个标签生成虚拟页面 /blog/tags/<slug>/
   *  - docs/blog/categories/[slug].md + [slug].paths.ts → /blog/categories/<slug>/
   *  - docs/posts/[n].md + [n].paths.ts             → /posts/<n>/（第 2..N 页）
   * 与旧方式（为每个标签/分类/页码生成 index.md stub，物理文件随文章数增长）不同，
   * 这里只需 2 个模板文件，实际页面由 VitePress 在构建/开发时按 paths 数据动态枚举，
   * 模板本身不含页面数据（数据内联在 .paths.ts 中），关闭对应配置项时删除模板即不再产出页面。
   * 在 createW3cubBlog 时立即执行一次（赶在 VitePress 扫描页面之前），
   * 之后在 configResolved 与数据源变更时重跑并清理旧式 stub 与失效模板。
   */

  const GEN_MARK = '<!-- @generated by w3cub:blog -->'

  function writeFileIfChanged(file: string, content: string) {
    if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== content) {
      fs.mkdirSync(path.dirname(file), { recursive: true })
      fs.writeFileSync(file, content, 'utf8')
    }
  }

  function removeFileIfExists(file: string) {
    if (fs.existsSync(file)) fs.rmSync(file, { force: true })
  }

  /** 生成 Dynamic Routes 的 .paths.ts 内容（参数内联，供 VitePress 运行时枚举路由） */
  function pathsModule(entries: Record<string, string>[]): string {
    const lines = entries.map((e) => `    { params: ${JSON.stringify(e)} },`).join('\n')
    return (
      '// @generated by w3cub:blog —— 由博客插件按 _posts 数据生成，请勿手动编辑\n' +
      `export default {\n  paths: () => [\n${lines}\n  ],\n}\n`
    )
  }

  /** 移除旧式 stub（docs/blog/tags|categories/<slug>/index.md、docs/posts/<n>/index.md），统一改为动态路由 */
  function cleanupLegacyStubs() {
    for (const base of [path.join(taxonomyPageDir, 'tags'), path.join(taxonomyPageDir, 'categories')]) {
      if (!fs.existsSync(base)) continue
      for (const entry of fs.readdirSync(base, { withFileTypes: true })) {
        if (!entry.isDirectory() || entry.name.startsWith('[')) continue
        const genFile = path.join(base, entry.name, 'index.md')
        if (fs.existsSync(genFile) && fs.readFileSync(genFile, 'utf8').includes('<TaxonomyPage')) {
          fs.rmSync(path.join(base, entry.name), { recursive: true, force: true })
        }
      }
    }
    if (fs.existsSync(paginationPageDir)) {
      for (const entry of fs.readdirSync(paginationPageDir, { withFileTypes: true })) {
        if (!entry.isDirectory() || !/^\d+$/.test(entry.name)) continue
        const genFile = path.join(paginationPageDir, entry.name, 'index.md')
        if (fs.existsSync(genFile) && fs.readFileSync(genFile, 'utf8').includes('<BlogIndex')) {
          fs.rmSync(path.join(paginationPageDir, entry.name), { recursive: true, force: true })
        }
      }
    }
  }

  function syncPages() {
    cleanupLegacyStubs()

    // 标签 / 分类详情页：docs/blog/tags|categories/[slug].md + [slug].paths.ts
    const taxTypes = [
      { kind: 'tag', dir: 'tags' },
      { kind: 'category', dir: 'categories' },
    ]
    for (const { kind, dir } of taxTypes) {
      const base = path.join(taxonomyPageDir, dir)
      const mdFile = path.join(base, '[slug]', 'index.md')
      const pathsFile = path.join(base, '[slug]', 'index.paths.ts')
      if (generateTaxonomyPages) {
        // 注意：frontmatter（--- 开头）必须在文件首行，生成标记注释须放在 frontmatter 之后，
        // 否则 VitePress 无法解析 frontmatter，会把 "layout: page / title: ..." 渲染成正文文本。
        // 模板放在 [slug]/index.md 下，resolvedPath 形如 blog/tags/keka/index.md，
        // 从而保持旧站风格的尾斜杠干净 URL（/blog/tags/keka/ -> keka/index.html）。
        writeFileIfChanged(
          mdFile,
          `---\nlayout: page\ntitle: ${kind === 'tag' ? 'Tags' : 'Categories'}\n---\n\n${GEN_MARK}\n<TaxonomyPage />\n`,
        )
        writeFileIfChanged(
          pathsFile,
          pathsModule(
            (kind === 'tag' ? getTags() : getCategories()).map((t) => ({
              type: kind,
              slug: t.slug,
            })),
          ),
        )
      } else {
        removeFileIfExists(mdFile)
        removeFileIfExists(pathsFile)
      }
      // 清理旧式平铺模板（[slug].md + [slug].paths.ts），统一改为 [slug]/index.md 目录式
      removeFileIfExists(path.join(base, '[slug].md'))
      removeFileIfExists(path.join(base, '[slug].paths.ts'))
    }

    // 分页（第 2..N 页）：docs/posts/[n]/index.md + index.paths.ts
    const totalPages = Math.max(1, Math.ceil(posts.length / pageSize))
    const paginationMd = path.join(paginationPageDir, '[n]', 'index.md')
    const paginationPaths = path.join(paginationPageDir, '[n]', 'index.paths.ts')
    if (generatePaginationPages) {
      writeFileIfChanged(
        paginationMd,
        `---\nlayout: page\ntitle: Posts\n---\n\n${GEN_MARK}\n<BlogIndex />\n`,
      )
      writeFileIfChanged(
        paginationPaths,
        pathsModule(
          Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({
            n: String(i + 2),
          })),
        ),
      )
    } else {
      removeFileIfExists(paginationMd)
      removeFileIfExists(paginationPaths)
    }
    // 清理旧式平铺模板（[n].md + [n].paths.ts）
    removeFileIfExists(path.join(paginationPageDir, '[n].md'))
    removeFileIfExists(path.join(paginationPageDir, '[n].paths.ts'))
  }

  /* ------------------------- transformPageData（动态路由页面标题） ------------------------- */

  // 动态路由页面由 [slug].md / [n].md 模板生成，frontmatter 只有通用标题；
  // 这里按 params（type+slug / n）补全每页真实标题，如 "Tag: keka"、"Posts - Page 2"。
  async function transformPageData(
    pageData: PageData,
    _ctx: { siteConfig: SiteConfig },
  ) {
    const p = pageData.params
    if (!p) return
    if (typeof p.slug === 'string' && (p.type === 'tag' || p.type === 'category')) {
      const list = p.type === 'tag' ? getTags() : getCategories()
      const t = list.find((x) => x.slug === p.slug)
      pageData.title = `${p.type === 'tag' ? 'Tag' : 'Category'}: ${t?.name ?? p.slug}`
    } else if (typeof p.n === 'string') {
      pageData.title = `Posts - Page ${Number(p.n)}`
    }
  }

  /* ------------------------- rewrites ------------------------- */

  function rewrites(page: string): string | undefined {
    const m = page.match(/^_posts\/(\d{4})-(\d{2})-(\d{2})-(.+)\.(?:md|markdown|mdown)$/)
    if (m) {
      const [, year, month, day, slug] = m
      // 优先按已扫描的文章数据（含 categories，供 :categories 占位符使用）计算，
      // 与 scan() 里写入的 route 保持一致；未命中时按基础变量兜底
      const post = posts.find(
        (p) => p.year === year && p.month === month && p.day === day && p.slug === slug,
      )
      const url = permalinkUrl(
        permalink,
        postPermalinkVars(year, month, day, slug, post?.categories ?? [], slugify),
      )
      return permalinkToMdPath(url)
    }
    return undefined
  }

  /* ------------------------- vite 插件 ------------------------- */

  function vitePlugin(): Plugin {
    return {
      name: 'vitepress:w3cub-blog',
      enforce: 'pre',

      configResolved() {
        scan()
        syncPages()
      },

      configureServer(server) {
        const reload = () => {
          scan()
          syncPages()
          server.ws.send({ type: 'full-reload' })
        }
        const watchDir = postsDir
        server.watcher.on('add', (f) => {
          if (f.startsWith(watchDir)) reload()
        })
        server.watcher.on('unlink', (f) => {
          if (f.startsWith(watchDir)) reload()
        })
        server.watcher.on('change', (f) => {
          if (f.startsWith(watchDir)) reload()
        })
      },

      resolveId(id) {
        if (id.startsWith('virtual:w3cub:')) {
          return VIRTUAL_PREFIX + id.slice('virtual:w3cub:'.length)
        }
        return undefined
      },

      load(id) {
        if (!id.startsWith(VIRTUAL_PREFIX)) return undefined
        const name = id.slice(VIRTUAL_PREFIX.length)
        if (name === 'posts') return `export default ${JSON.stringify(posts)}`
        if (name === 'site') return `export default ${JSON.stringify(site)}`
        if (name === 'categories') return `export default ${JSON.stringify(getCategories())}`
        if (name === 'tags') return `export default ${JSON.stringify(getTags())}`
        if (name === 'archives') return `export default ${JSON.stringify(getArchives())}`
        if (name.startsWith('page:')) {
          const page = Number(name.slice('page:'.length)) || 1
          return `export default ${JSON.stringify(getPosts(page))}`
        }
        return undefined
      },
    }
  }

  /* ------------------------- 构建收尾：atom / sitemap ------------------------- */

  function xmlEscape(s: string): string {
    return s
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
  }

  function isoDate(d: string): string {
    // date 形如 '2012-11-10 23:35:19 +0800'
    const m = d.match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})\s*([+-]\d{4})?/)
    if (m) {
      const tz = m[7] ? `${m[7].slice(0, 3)}:${m[7].slice(3)}` : 'Z'
      return `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}${tz}`
    }
    return `${d}T00:00:00+08:00`
  }

  /** 渲染一个 Atom feed（主站 / 每标签 / 每分类共用） */
  function renderAtom(opts: {
    title: string
    selfUrl: string
    items: W3cubPost[]
    limit?: number
    updated?: string
  }) {
    const entries = (opts.items.slice(0, opts.limit ?? feedCount) ?? []).map((p) => {
      const body = p.excerptHtml
        ? `<content type="html"><![CDATA[${xmlEscape(p.excerptHtml)}]]></content>`
        : ''
      return `  <entry>
    <title type="html"><![CDATA[${xmlEscape(p.title)}]]></title>
    <link href="${p.url}"/>
    <updated>${isoDate(p.date)}</updated>
    <id>${p.url}</id>${body ? '\n' + body : ''}
  </entry>`
    })
    return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">

  <title><![CDATA[${xmlEscape(opts.title)}]]></title>
  <link href="${baseUrl}${opts.selfUrl}" rel="self"/>
  <link href="${baseUrl}/"/>
  <updated>${opts.updated ?? new Date().toISOString()}</updated>
  <id>${baseUrl}/</id>
  <author>
    <name><![CDATA[${site.author ?? ''}]]></name>
  </author>
  <generator uri="https://vitepress.dev/">VitePress + w3cub-blog plugin</generator>

${entries.join('\n')}
</feed>
`
  }

  async function buildEnd(siteConfig: SiteConfig) {
    const outDir = siteConfig.outDir
    scan()

    // 主站 atom.xml
    const atomTitle = site.title ?? 'Blog'
    fs.writeFileSync(
      path.join(outDir, 'atom.xml'),
      renderAtom({ title: atomTitle, selfUrl: '/atom.xml', items: posts.slice(0, feedCount) }),
      'utf8'
    )

    // 每标签 / 每分类 atom.xml（对齐旧站 tag_feed.xml / category_feed.xml，每类取前 10 篇）
    const taxFeeds: { dir: string; list: W3cubTaxonomy[] }[] = [
      { dir: 'tags', list: getTags() },
      { dir: 'categories', list: getCategories() },
    ]
    for (const { dir, list } of taxFeeds) {
      for (const t of list) {
        const file = path.join(outDir, routePrefix.slice(1), dir, t.slug, 'atom.xml')
        fs.mkdirSync(path.dirname(file), { recursive: true })
        const title = `${t.name} - ${atomTitle}`
        const selfUrl = `${routePrefix}/${dir}/${t.slug}/atom.xml`
        fs.writeFileSync(
          file,
          renderAtom({ title, selfUrl, items: t.posts, limit: 10 }),
          'utf8'
        )
      }
    }

    // sitemap.xml
    const urls = [
      `${baseUrl}/`,
      ...posts.map((p) => `${baseUrl}${p.route}`),
      ...getCategories().map((c) => `${baseUrl}${routePrefix}/categories/${c.slug}/`),
      ...getTags().map((t) => `${baseUrl}${routePrefix}/tags/${t.slug}/`),
    ]
      .map(
        (u) => `  <url>
    <loc>${u}</loc>
  </url>`
      )
      .join('\n')
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
    fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap, 'utf8')
  }

  // 首次扫描并生成动态路由模板：此时 VitePress 尚未扫描页面，写入的模板会被识别为动态路由
  scan()
  syncPages()

  return {
    posts,
    rewrites,
    vitePlugin,
    buildEnd,
    transformPageData,
    syncPages,
    // 供组件在客户端使用（通过虚拟模块）
    _internal: { pageSize, getPosts, getCategories, getTags, getArchives },
  }
}

export type W3cubBlogPlugin = ReturnType<typeof createW3cubBlog>

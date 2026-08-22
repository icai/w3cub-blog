/**
 * Jekyll 风格 permalink 模板工具 —— 供博客 / 工具 / 幻灯片插件共用。
 *
 * 用法（对齐 Jekyll 的 permalink / collections.<name>.permalink 语义）：
 *  - 博客文章：permalink: '/blog/:year/:month/:day/:title/'
 *  - 工具页：  permalink: '/tools/:path/'
 *  - 幻灯片：  permalink: '/slides/:name/'
 *
 * URL 风格由 permalink 结尾决定：
 *  - 以 / 结尾（目录式 / pretty）              -> /tools/keycode/        输出 keycode/index.html
 *  - 以 .html 等扩展名结尾（文件式 / non-pretty）-> /tools/keycode.html    输出 keycode.html
 *  - 无结尾斜杠也无扩展名                     -> 视为文件式，URL 补 .html
 *
 * 占位符（缺失时原样保留，便于用户按需使用）：
 *  :year :month :day :i_month :i_day :short_year :title :slug :name :path :categories
 */

export type PermalinkVars = Record<string, string>

const PLACEHOLDER_RE = /:([a-zA-Z_][a-zA-Z0-9_]*)/g

/** 编译 permalink 模板：模板 + 变量 -> URL 字符串（未归一化） */
export function compilePermalink(template: string): (vars: PermalinkVars) => string {
  return (vars) =>
    template.replace(PLACEHOLDER_RE, (raw, key) => {
      const v = vars[key]
      return v != null ? v : raw
    })
}

/** 由 permalink 模板 + 变量计算站内 URL 路径（归一化，以 / 开头） */
export function permalinkUrl(template: string, vars: PermalinkVars): string {
  const raw = compilePermalink(template)(vars)
  const clean = '/' + raw.replace(/^\/+/, '').replace(/\/{2,}/g, '/')
  // 非目录式且无扩展名 -> 补 .html（VitePress 无法输出无扩展名文件）
  if (!clean.endsWith('/') && !/\.[a-z0-9]+$/i.test(clean)) {
    return `${clean}.html`
  }
  return clean
}

/** 站内 URL 路径 -> VitePress 页面 resolvedPath（相对 srcDir 的 .md 路径） */
export function permalinkToMdPath(urlPath: string): string {
  const clean = urlPath.replace(/^\/+/, '')
  if (clean.endsWith('/')) return `${clean}index.md`
  if (/\.[a-z0-9]+$/i.test(clean)) return clean.replace(/\.[a-z0-9]+$/i, '.md')
  return `${clean}.md`
}

/**
 * 从动态路由 staging 的 resolvedPath 中提取参数值。
 * staging 模板为 <dir>/[param]/index.md（param 可含斜杠，如 jquery/addBack），
 * resolvedPath 形如 <dir>/<value>/index.md；dir 为相对 srcDir 的目录。
 */
export function extractStagingParam(resolvedPath: string, dir: string): string | null {
  const prefix = dir.replace(/^\/+|\/+$/g, '') + '/'
  if (!resolvedPath.startsWith(prefix)) return null
  const rest = resolvedPath.slice(prefix.length)
  const m = rest.match(/^(.*)\/index\.md$/)
  return m ? m[1] : null
}

/**
 * @w3cub/blog — Jekyll-for-VitePress
 *
 * 一个可复用的博客层：扫描 posts 目录，通过虚拟模块暴露 posts / tags / categories /
 * archives / page:N，自动生成标签分页等动态路由模板，并在构建期输出 atom.xml 与
 * sitemap.xml。URL 方案完全由 Jekyll 风格的 permalink 模板在配置中决定。
 *
 * 该包不感知主题 —— 主题（列表 / 标签 / 归档视图）从 virtual:w3cub:* 虚拟模块读取数据。
 */

export {
  createW3cubBlog,
  type W3cubPost,
  type W3cubArchiveGroup,
  type W3cubTaxonomy,
  type W3cubBlogOptions,
  type W3cubBlogPlugin,
  type BlogSite,
} from './blog.js'

// 共享工具：permalink 模板引擎（博客 / 工具 / 幻灯片插件共用）
export {
  compilePermalink,
  permalinkUrl,
  permalinkToMdPath,
  extractStagingParam,
  type PermalinkVars,
} from './permalink.js'

// 中文拼音 slug 化（默认标签/分类 slug 规则，可按需以 options.slugify 覆盖）
export { hanziToPinyin, type HanziPinyinOptions } from './pinyin.js'
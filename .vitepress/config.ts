import { defineConfig } from 'vitepress'
import { createW3cubBlog } from '../plugins/w3cub-blog'
import { createHtmlPages } from '../plugins/html-pages'
import { createSlides } from '../plugins/slides'
import { markdownTocPlugin } from '../plugins/markdown-toc'
import { markdownItMermaid } from '../plugins/markdown-mermaid'

// 初始化博客插件：扫描 docs/_posts，按 permalink 生成文章 URL（默认 /blog/:year/:month/:day/:title/）
// 标签/分类详情页（/blog/tags|categories/<slug>/）与分页（/posts/<n>/）为有规律的数据驱动页面，
// 使用 VitePress Dynamic Routes（docs/blog/tags|categories/[slug].md+[slug].paths.ts、
// docs/posts/[n].md+[n].paths.ts）在运行时动态枚举，每个页面均为虚拟页面，无物理源文件
// （模板文件已 .gitignore，不入仓库；如不希望产出这类页面，可设
//  generateTaxonomyPages / generatePaginationPages 为 false，模板将被删除）。
// permalink 为 Jekyll 风格模板：以 / 结尾 -> 目录式 URL（/blog/2012/11/10/slug/），
// 以 .html 结尾 -> 文件式 URL（/blog/2012/11/10/slug.html），其余占位符见插件类型注释。
const blog = createW3cubBlog({
  postsDir: 'docs/_posts',
  baseUrl: 'http://blog.w3cub.com',
  pageSize: 10,
  feedCount: 20,
  generateTaxonomyPages: true,
  generatePaginationPages: true,
  permalink: '/blog/:year/:month/:day/:title/',
})

// 初始化 HTML 页面数据源插件：扫描 docs/_tools 的 HTML 数据源，
// 暴露 virtual:w3cub:html-pages，并自动生成工具页动态路由模板
// （componentTools 命中的工具改用专用 Vue 组件渲染，如 keycode -> KeyCodeTool）
// permalink 默认 /tools/:path/（:path 支持含子目录的页面名，如 jquery/addBack）
// 可用环境变量 W3CUB_TOOLS_DIR 覆盖数据源目录
const htmlPages = createHtmlPages({
  sourceDir: process.env.W3CUB_TOOLS_DIR ?? 'docs/_tools',
  routePrefix: '/tools',
  permalink: '/tools/:path/',
  componentTools: {
    keycode: 'KeyCodeTool',
    pinyin: 'PinyinTool',
  },
})

// 初始化幻灯片数据源插件：扫描 docs/_slides 的 Markdown（已从旧站迁移入项目），
// 解析为 PPT 数据（virtual:w3cub:slides），并生成演讲页动态路由模板
// permalink 默认 /slides/:name/
const slides = createSlides({
  sourceDir: process.env.W3CUB_SLIDES_DIR ?? 'docs/_slides',
  permalink: '/slides/:name/',
})

// rewrites 要求返回 string；依次尝试博客 / 工具 / 幻灯片插件的重写，未命中返回原路径（即不重写）
const rewrites = (page: string): string =>
  blog.rewrites(page) ?? htmlPages.rewrites(page) ?? slides.rewrites(page) ?? page

export default defineConfig({
  title: "W3cub Blog",
  description:
    "Terry Cai's personal technical blog. Creator of NueZip, ClipboxAI, Nicasa and more. Sharing insights on macOS development, archive tools, productivity apps, and modern web technologies.",
  lang: 'en-US',

  // 禁用 VitePress 暗色模式，站点始终按 greyshade 浅色主题渲染
  appearance: false,

  // 源码目录：docs（publicDir 默认 docs/public，outDir 为根 dist，二者分离）
  srcDir: 'docs',

  // 输出目录（相对项目根）：dist/（与静态源 docs/public 区分，避免混淆）
  outDir: 'dist',

  base: '/',

  // 博客/工具/幻灯片 URL 重写：_posts/YYYY-MM-DD-slug.md -> permalink 目标（如 /blog/YYYY/MM/DD/slug/），
  // 工具/幻灯片 staging 动态路由模板 -> permalink 目标；未命中即不重写
  rewrites,

  // 构建结束生成 atom.xml / sitemap.xml
  buildEnd: blog.buildEnd,

  // 动态路由页面（标签/分类详情页、分页、幻灯片、工具页）由模板生成，
  // frontmatter 只有通用标题；这里合并三个插件的 transformPageData，
  // 按 page.params 补全每页真实标题（如 "Tag: keka"、"Posts - Page 2"、演讲/工具标题）
  transformPageData: async (pageData, ctx) => {
    await blog.transformPageData(pageData, ctx)
    await htmlPages.transformPageData(pageData, ctx)
    await slides.transformPageData(pageData, ctx)
  },

  // 静态 HTML 直接给 body 加 greyshade 主题类，避免 JS 挂载前首屏无样式（FOUC）
  transformHtml(code) {
    return code.replace('<body>', '<body class="blog">')
  },

  head: [
    ['meta', { name: 'keywords', content: 'macOS, Swift, SwiftUI, development, archive, zip, rar, 7z, productivity, NueZip, ClipboxAI, Nicasa, PetReminder, tools, open source' }],
    ['meta', { name: 'author', content: 'Terry Cai' }],
    ['link', { rel: 'icon', href: '/favicon.png' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: "w3cub | Terry Cai's Blog" }],
    ['meta', { property: 'og:description', content: "Terry Cai's personal technical blog. Creator of NueZip, ClipboxAI, Nicasa and more." }],
    ['meta', { property: 'og:url', content: 'http://blog.w3cub.com' }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:title', content: "w3cub | Terry Cai's Blog" }],
    ['meta', { name: 'twitter:description', content: "Terry Cai's personal technical blog." }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', href: '/atom.xml' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css?family=Open+Sans:400,600,700' }],
    // MathJax（对齐旧站 rdiscount generate_toc + math 支持）
    // 仅启用 $$ 与 \(...\) 分隔符，避免与正文里的 $ 变量/代码混淆
    ['script', {}, `
      window.MathJax = {
        tex: {
          inlineMath: [['\\\\(', '\\\\)']],
          displayMath: [['$$', '$$'], ['\\\\[', '\\\\]']]
        },
        options: { ignoreHtmlClass: 'no-math' }
      };
    `],
    ['script', { src: 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js', async: '' }],
    // Google Analytics（旧站同款 ga.js，UA-64597109-1）
    ['script', {}, `
      var _gaq = _gaq || [];
      _gaq.push(['_setAccount', 'UA-64597109-1']);
      _gaq.push(['_trackPageview']);
      (function() {
        var ga = document.createElement('script'); ga.type = 'text/javascript'; ga.async = true;
        ga.src = ('https:' == document.location.protocol ? 'https://ssl' : 'http://www') + '.google-analytics.com/ga.js';
        var s = document.getElementsByTagName('script')[0]; s.parentNode.insertBefore(ga, s);
      })();
    `],
    // Disqus 评论数（列表页 #disqus_thread 链接自动填充）
    ['script', { src: '//w3cub.disqus.com/count.js', async: '' }],
  ],

  themeConfig: {
    logo: '/assets/images/avatar.jpeg',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Blog', link: '/blog/archives/' },
      { text: 'Categories', link: '/blog/categories/' },
      { text: 'Tags', link: '/blog/tags/' },
      { text: 'Tools', link: '/tools/' },
      { text: 'About', link: '/about/' },
      { text: 'CV', link: '/cv/' },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/icai' }],
    footer: {
      message: 'Built with VitePress & Vue',
      copyright: '© 2015-2026 Terry Cai',
    },
  },

  // 与 Jekyll(kramdown) 行为对齐：换行 -> <br>；代码高亮用现代主题（github-dark 暗色代码块）
  markdown: {
    breaks: true,
    theme: 'github-dark',
    // 支持正文中的 [TOC] 段落 -> 自动生成目录（对齐旧站 rdiscount generate_toc）
    // 支持 ```mermaid 围栏 -> 浏览器端渲染 Mermaid 图（theme/mermaid.ts）
    config: (md) => {
      md.use(markdownTocPlugin)
      md.use(markdownItMermaid)
    },
  },

  vite: {
    plugins: [blog.vitePlugin(), htmlPages.vitePlugin(), slides.vitePlugin()],
    // @lucide/vue 会 require 一份独立的 vue，导致 SSR 下 inject() 读不到渲染实例而崩溃。
    // 将其打进 SSR bundle，统一 vue 模块实例。
    ssr: {
      noExternal: ['@lucide/vue'],
    },
    // 使用 Dart Sass 现代编译器 API，消除 legacy-js-api 弃用警告
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler',
        },
      },
    },
  },

  // VitePress 会把 plugin-vue 选项放在顶层 vue 键下
  vue: {
    template: {
      // 关闭 Vue 对 <img src="/assets/..."> 的模块导入转换，保持原路径。
      // /assets/ 下是 public 静态资源，由 VitePress 直接复制/服务。
      transformAssetUrls: false,
    },
  },
})

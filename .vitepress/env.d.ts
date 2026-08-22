/// <reference types="vitepress/client" />

// Vue SFC 模块声明（保持本文件为纯全局声明，勿加顶层 import/export）
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>
  export default component
}

declare module 'virtual:w3cub:posts' {
  import type { W3cubPost } from '../plugins/w3cub-blog'
  const posts: W3cubPost[]
  export default posts
}

declare module 'virtual:w3cub:categories' {
  import type { W3cubTaxonomy } from '../plugins/w3cub-blog'
  const categories: W3cubTaxonomy[]
  export default categories
}

declare module 'virtual:w3cub:tags' {
  import type { W3cubTaxonomy } from '../plugins/w3cub-blog'
  const tags: W3cubTaxonomy[]
  export default tags
}

declare module 'virtual:w3cub:archives' {
  import type { W3cubArchiveGroup } from '../plugins/w3cub-blog'
  const archives: W3cubArchiveGroup[]
  export default archives
}

declare module 'virtual:w3cub:page:*' {
  import type { W3cubPost } from '../plugins/w3cub-blog'
  const page: { items: W3cubPost[]; page: number; totalPages: number; total: number }
  export default page
}

declare module 'virtual:w3cub:html-pages' {
  import type { HtmlPageData } from '../plugins/html-pages'
  const pages: HtmlPageData[]
  export default pages
}

declare module 'virtual:w3cub:slides' {
  import type { SlideData } from '../plugins/slides'
  const slides: SlideData[]
  export default slides
}

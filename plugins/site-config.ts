/**
 * 站点全局配置（对齐旧站 Jekyll _config.yml 的关键项）
 *
 * 组件与插件统一从 virtual:w3cub:site 读取，避免各处写死站点数据。
 * config.ts（head/SEO/GA）与 createW3cubBlog（虚拟模块）共用本文件。
 */
export interface W3cubSocial {
  /** 图标 key（映射到组件内联 SVG） */
  icon: 'github' | 'rss' | 'weibo' | 'facebook' | 'twitter'
  url: string
  title: string
}

export interface W3cubNavItem {
  label: string
  url: string
  /** 是否在新标签页打开（外部链接） */
  external?: boolean
}

export interface W3cubSiteConfig {
  /** 站点地址（生成绝对 URL / atom / sitemap） */
  url: string
  lang: string
  title: string
  subtitle: string
  author: string
  description: string
  keywords: string
  /** 侧栏头像路径（public 下静态资源） */
  avatar: string
  /** RSS 地址 */
  rss: string
  github: string
  facebookUser?: string
  disqusShortname: string
  googleAnalyticsId: string
  /** 侧栏格言池（随机取一条） */
  mottos: string[]
  /** 主导航（侧栏第一组） */
  nav: W3cubNavItem[]
  /** 次导航（侧栏第二组：外部站点/工具箱） */
  navMore: W3cubNavItem[]
  /** 侧栏社交图标 */
  social: W3cubSocial[]
  /** 单篇文章底部分享按钮开关 */
  share: {
    weibo: boolean
    qzone: boolean
    wechat: boolean
    facebook: boolean
    twitter: boolean
  }
  /** 页脚版权 */
  copyright: string
}

export const siteConfig: W3cubSiteConfig = {
  url: 'http://blog.w3cub.com',
  lang: 'en',
  title: "w3cub | Terry Cai's Blog",
  subtitle: 'macOS Developer & Open Source Creator',
  author: 'Terry Cai',
  description:
    "Terry Cai's personal technical blog. Creator of NueZip, ClipboxAI, Nicasa and more. Sharing insights on macOS development, archive tools, productivity apps, and modern web technologies.",
  keywords:
    'macOS, Swift, SwiftUI, development, archive, zip, rar, 7z, productivity, NueZip, ClipboxAI, Nicasa, PetReminder, tools, open source',
  avatar: '/assets/images/avatar.jpeg',
  rss: '/atom.xml',
  github: 'https://github.com/icai',
  facebookUser: 'terry.cai.7921',
  disqusShortname: 'w3cub',
  googleAnalyticsId: 'UA-64597109-1',
  mottos: [
    '多数人25岁就死了，一直到75岁才埋。——Horus9527 译',
    '其实人跟树是一样的，越是向往高处的阳光，它的根就越要伸向黑暗的地底。——尼采',
  ],
  nav: [
    { label: '主页 Blog', url: '/' },
    { label: '归档 Archives', url: '/blog/archives/' },
    { label: '分类 Categories', url: '/blog/categories/' },
    { label: '标签 Tags', url: '/blog/tags/' },
    { label: '演讲 talks', url: '/slides/' },
    { label: '关于 About', url: '/about/' },
  ],
  navMore: [
    { label: '前端网址导航 Navs', url: 'http://site.w3cub.com/', external: true },
    { label: '前端工具箱 Tools', url: '/tools/' },
  ],
  social: [
    { icon: 'github', url: 'https://github.com/icai', title: 'GitHub' },
    { icon: 'rss', url: '/atom.xml', title: 'RSS' },
  ],
  share: {
    weibo: true,
    qzone: true,
    wechat: true,
    facebook: false,
    twitter: true,
  },
  copyright: 'Copyright © 2015-2026 Terry Cai',
}

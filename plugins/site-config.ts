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
    reddit: boolean
    linkedin: boolean
    telegram: boolean
    pinterest: boolean
    email: boolean
  }
  /** 页脚版权 */
  copyright: string
}

export const siteConfig: W3cubSiteConfig = {
  url: 'https://blog.w3cub.com',
  lang: 'en',
  title: "W3cub Blog",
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
    '人民不应该怕政府，政府才应该怕人民。',
    '天地不仁，以万物为刍狗；圣人不仁，以百姓为刍狗。  ——老子',
    '爱国者的责任就是保护国家不受政府侵犯——托马斯·潘恩',
    '计算机就跟比基尼一样，省去了人们许多的胡思乱想。 ——萨姆·尤因',
    '想了解一个人的个性，那就赋予他权力。 ——林肯',
    '如果你怀疑自己，那么你的立足点确实不稳固了。',
    '在民主和独裁的斗争中，纸上的宪法敌不过独裁者的刺刀。——林语堂',
    '国家是危险的机器 ——华盛顿',
    '冬天已经到来，春天还会远吗？ ——雪莱',
    '工作撵跑三个魔鬼：无聊、堕落和贫穷。',
    '老大哥在看着你。——奥威尔',
    '宗教上最深的误解——认为坏人没有宗教。——尼采',
    '国家是为人而建立，而人不是为国家而生存。——爱因斯坦',
    '肚子大不可怕，可怕的是肚子里没有好东西。——加菲猫',
    '任何有可能出错的事将会出错 ——墨菲定理',
    '管得最少，就是最好的政府。——大卫·梭罗',
    '人人生而平等 ——美国独立宣言',
    '其实人跟树是一样的，越是向往高处的阳光，它的根就越要伸向黑暗的地底。——尼采',
    '培养愚人去巩固制度是一种自我毁灭，毕竟你以为世界只有你一个；当在特定作用域下你可能看似很成功，但是对于整体却是毁灭性。',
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
    { icon: 'twitter', url: 'https://x.com/RainAchi', title: 'X (Twitter)' },
    { icon: 'facebook', url: 'https://www.facebook.com/terry.cai.7921', title: 'Facebook' },
    { icon: 'rss', url: '/atom.xml', title: 'RSS' },
  ],
  share: {
    weibo: true,
    qzone: true,
    wechat: true,
    facebook: true,
    twitter: true,
    reddit: true,
    linkedin: true,
    telegram: true,
    pinterest: false,
    email: true,
  },
  copyright: 'Copyright © 2015-2026 Terry Cai',
}

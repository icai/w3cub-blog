// 前端工具箱数据（原 source/_data/tools.yaml 转 TS）
export interface ToolItem {
  name: string
  icon: string
  title: string
  category: string
  url: string
}

export const tools: ToolItem[] = [
  { name: 'keycode', icon: 'keyboard-o', title: 'KeyCode Table', category: '常用对照表', url: '/tools/keycode/' },
  { name: 'pinyin', icon: 'paragraph', title: '中文转拼音', category: '常用工具', url: '/tools/pinyin/' },
  { name: 'mimetype', icon: 'file-code-o', title: 'HTTP Content Type', category: '常用对照表', url: '/tools/mimetype/' },
  { name: 'js', icon: 'code', title: 'JS加密/压缩/格式化/解压', category: '常用工具', url: '/tools/jspacker/' },
  { name: 'jsonyamlconvert', icon: 'exchange', title: 'Json/Yaml转换', category: '常用工具', url: '/tools/jsonyamlconvert/' },
  { name: 'js-html', icon: 'anchor', title: 'JS转HTML', category: '常用工具', url: '/tools/js-html/' },
  { name: 'jquery', icon: 'css3', title: 'jQuery 手册', category: '常用对照表', url: '/tools/jquery/' },
  { name: 'httpcode', icon: 'umbrella', title: 'HTTP状态码对照表', category: '常用对照表', url: '/tools/httpcode/' },
  { name: 'html-gov', icon: 'sitemap', title: 'HTML代码转换', category: '常用工具', url: '/tools/htmlcodegov/' },
  { name: 'symbol', icon: 'font', title: 'HTML特殊符号', category: '常用对照表', url: '/tools/htmlchar/' },
  { name: 'highlight', icon: 'header', title: '在线代码高亮', category: '常用工具', url: '/tools/highlight/' },
  { name: 'googlehosts', icon: 'globe', title: 'Google Hosts', category: '常用工具', url: '/tools/googlehosts/' },
  { name: 'css', icon: 'dedent', title: 'CSS压缩/格式化', category: '常用工具', url: '/tools/csspacker/' },
  { name: 'easing', icon: 'play', title: 'Easing速查表', category: '常用对照表', url: '/tools/easing/' },
]

export interface ToolGroup {
  name: string
  items: ToolItem[]
}

export function groupTools(): ToolGroup[] {
  const map = new Map<string, ToolItem[]>()
  for (const t of tools) {
    if (!t.category) continue
    if (!map.has(t.category)) map.set(t.category, [])
    map.get(t.category)!.push(t)
  }
  return [...map.entries()]
    .map(([name, items]) => ({ name, items }))
    .sort((a, b) => a.name.localeCompare(b.name, 'zh'))
}

/**
 * markdown-it 插件：将语言为 `mermaid` 的围栏代码块渲染为 Mermaid 占位容器。
 *
 * 构建 / SSR 阶段只输出 `<pre class="mermaid">…源码…</pre>`（源码已做 HTML 转义，
 * 避免破坏页面结构），真正的 SVG 渲染发生在浏览器端——见 theme/mermaid.ts 的
 * renderMermaid()，由 Layout.vue（博客正文）与 SlidesDeck.vue（幻灯片）在
 * 挂载与路由/翻页后调用。
 *
 * 用法（普通 Markdown 围栏，与 GitHub 写法一致）：
 *
 *     ```mermaid
 *     flowchart LR
 *       A[开始] --> B{判断}
 *     ```
 */
function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/** 本插件用到的 markdown-it renderer 最小结构（仅声明用到的 API 面） */
interface W3cubMarkdownIt {
  renderer: {
    rules: Record<string, any>
  }
}

export function markdownItMermaid(md: W3cubMarkdownIt): void {
  const originalFence = md.renderer.rules.fence

  md.renderer.rules.fence = (tokens: any[], idx: number, options: any, env: any, self: any) => {
    const token = tokens[idx]
    const lang = (token.info || '').trim().split(/\s+/)[0]
    if (lang === 'mermaid') {
      const code = escapeHtml(token.content.trim())
      return `<pre class="mermaid">${code}</pre>`
    }
    // 非 mermaid 围栏走原有高亮逻辑（Shiki / 默认）
    return originalFence ? originalFence(tokens, idx, options, env, self) : ''
  }
}

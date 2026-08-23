/**
 * 浏览器端 Mermaid 渲染助手。
 *
 * 构建期 markdown-it（markdown-mermaid.ts）已将 ```mermaid 围栏转为
 * <pre class="mermaid">…源码…</pre> 占位容器，这里在页面挂载 / 路由切换 /
 * 翻页后把占位容器渲染成 SVG。
 *
 * mermaid 体积较大（1MB+），采用动态 import 按需加载：仅当页面确实存在
 * .mermaid 容器时才拉取并渲染。已渲染（含 <svg> 子节点）的容器会被跳过，
 * 因此 SPA 路由切换、幻灯片翻页等场景下重复调用是安全的。
 */
let mermaidPromise: Promise<typeof import('mermaid')> | null = null

export async function renderMermaid(root: ParentNode = document): Promise<void> {
  const nodes = Array.from(root.querySelectorAll<HTMLElement>('.mermaid'))
  const pending = nodes.filter((n) => !n.querySelector('svg'))
  if (!pending.length) return

  if (!mermaidPromise) {
    mermaidPromise = import('mermaid')
  }
  const mermaid = (await mermaidPromise).default
  mermaid.initialize({ startOnLoad: false, securityLevel: 'strict' })

  for (const node of pending) {
    const id = `mermaid-${Math.random().toString(36).slice(2, 10)}`
    try {
      const { svg } = await mermaid.render(id, node.textContent ?? '')
      node.innerHTML = svg
      // 渲染完成：切到自然高度（配合 CSS 里 .mermaid-rendered 恢复 overflow/颜色，
      // 用状态 class 而非 :has(svg) 切换高度，避免异步渲染后触发 layout shift）
      node.classList.add('mermaid-rendered')
    } catch (err) {
      // 单个图失败不影响其余图与页面渲染
      console.error('[mermaid] render failed:', err)
      node.classList.add('mermaid-error')
    }
  }
}

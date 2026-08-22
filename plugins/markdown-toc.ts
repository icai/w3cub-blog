/**
 * markdown-it 插件：将独立的 `[TOC]` 段落替换为按标题层级生成的目录（TOC）。
 *
 * 对齐旧站 Jekyll 的 rdiscount `generate_toc` + `[TOC]` token 能力。
 * 依赖 VitePress 内置 heading anchor 插件已为 heading_open 写入 id。
 *
 * 注意：VitePress 内置的是自带 markdown-it 版本，与其类型不直接兼容，
 * 因此这里使用最小结构类型（仅声明用到的 API 面），保证接入兼容。
 */
interface TocHeading {
  level: number
  id?: string
  text: string
}

/** 本插件用到的 markdown-it 最小结构（core.ruler.push + 标准 token 树） */
interface W3cubMarkdownIt {
  core: {
    ruler: {
      push: (name: string, rule: (state: any) => void) => void
    }
  }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/** TOC 树节点 */
interface TocNode {
  text: string
  id?: string
  children: TocNode[]
}

/** 将拍平的标题序列按层级构建为嵌套树 */
function buildTocTree(headings: TocHeading[]): TocNode[] {
  const root: TocNode[] = []
  const stack: { level: number; node: TocNode }[] = []
  for (const h of headings) {
    const node: TocNode = { text: h.text, id: h.id, children: [] }
    while (stack.length && stack[stack.length - 1].level >= h.level) stack.pop()
    if (stack.length) stack[stack.length - 1].node.children.push(node)
    else root.push(node)
    stack.push({ level: h.level, node })
  }
  return root
}

/** 递归渲染嵌套 TOC（<ul><li> 结构严格配平，避免非法结束标签） */
function renderTocNodes(nodes: TocNode[]): string {
  if (!nodes.length) return ''
  let html = '<ul>'
  for (const n of nodes) {
    const anchor = n.id ? `<a href="#${n.id}">${escapeHtml(n.text)}</a>` : escapeHtml(n.text)
    html += `<li>${anchor}${renderTocNodes(n.children)}</li>`
  }
  return html + '</ul>'
}

function renderToc(headings: TocHeading[]): string {
  if (!headings.length) return ''
  return `<div class="toc">${renderTocNodes(buildTocTree(headings))}</div>`
}

export function markdownTocPlugin(md: W3cubMarkdownIt): void {
  md.core.ruler.push('w3cub_toc', (state: any) => {
    const tokens = state.tokens

    // 收集所有标题（id + 层级 + 文本）
    const headings: TocHeading[] = []
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i]
      if (t.type !== 'heading_open') continue
      const level = Number(t.tag.slice(1)) || 0
      const inline = tokens[i + 1]
      let text = ''
      if (inline && inline.type === 'inline') {
        // 去掉 VitePress heading anchor 注入的零宽空格（&ZeroWidthSpace; / \u200B）
        text = (inline.children ?? [])
          .map((c: any) => c.content ?? '')
          .join('')
          .replace(/&ZeroWidthSpace;/g, '')
          .replace(/\u200B/g, '')
      }
      const idAttr = (t.attrs ?? []).find(([k]: [string, unknown]) => k === 'id')
      const id = idAttr ? String(idAttr[1]) : undefined
      headings.push({ level, id, text: text.trim() })
    }
    if (!headings.length) return

    // 将独立的 [TOC] 段落替换为渲染后的目录
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i]
      if (t.type !== 'inline') continue
      if ((t.content ?? '').trim() !== '[TOC]') continue
      // 确保前一个 token 是 paragraph_open
      if (i === 0 || tokens[i - 1].type !== 'paragraph_open') continue

      const html = renderToc(headings)
      tokens.splice(i - 1, 3)
      const block = new state.Token('html_block', '', 0)
      block.content = html
      tokens.splice(i - 1, 0, block)
      i = Math.max(0, i - 1)
    }
  })
}

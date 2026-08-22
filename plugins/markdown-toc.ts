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

function renderToc(headings: TocHeading[]): string {
  if (!headings.length) return ''
  let html = '<div class="toc">'
  let lastLevel = 0
  for (const h of headings) {
    const level = h.level
    if (level > lastLevel) {
      html += '<ul>'
    } else {
      html += '</li>'
      for (let i = level; i < lastLevel; i++) html += '</ul></li>'
    }
    const anchor = h.id ? `<a href="#${h.id}">${escapeHtml(h.text)}</a>` : escapeHtml(h.text)
    html += `<li>${anchor}`
    lastLevel = level
  }
  for (let i = 0; i < lastLevel; i++) html += '</li></ul>'
  html += '</div>'
  return html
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
        text = (inline.children ?? []).map((c: any) => c.content ?? '').join('')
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

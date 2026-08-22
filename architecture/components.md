# Components

Two layers cooperate to build the site: **VitePress plugins** (Node-side, at
build/dev time) and **theme components** (Vue, client-side). The boundary is
sharp: plugins scan content and produce data + page mappings; components consume
that data through virtual modules and render it.

```mermaid
flowchart TB
    subgraph Node["Node / build-time (plugins/)"]
        A["w3cub-blog.ts"]
        B["slides.ts"]
        C["html-pages.ts"]
        D["site-config.ts"]
        E["permalink.ts"]
        F["markdown-toc.ts"]
        G["markdown-mermaid.ts"]
    end

    subgraph Browser["Browser / run-time (.vitepress/theme/)"]
        H["Layout.vue"]
        I["BlogIndex · BlogArchives ·<br/>BlogTags · BlogCategories"]
        J["TaxonomyPage · RedirectPage"]
        K["SlidesPage · SlidesDeck"]
        L["ToolPage · ToolsPage"]
        M["tools/*.vue (KeyCodeTool ...)"]
    end

    A --> H
    B --> K
    C --> L
    D --> H
    E --> A
    E --> B
    E --> C
    F --> H
    G --> H
    G --> K
```

## Plugin layer (`plugins/`)

| File | Responsibility |
| --- | --- |
| [w3cub-blog.ts](../plugins/w3cub-blog.ts) | Scans `docs/_posts`, builds post/tag/category data, pagination, archives, `atom.xml` feeds and `sitemap.xml` |
| [slides.ts](../plugins/slides.ts) | Scans `docs/_slides`, splits decks by `{% slide %}` tags, renders each slide to HTML with its own markdown-it instance |
| [html-pages.ts](../plugins/html-pages.ts) | Scans legacy `docs/_tools` HTML sources, keeps inline styles/scripts, generates tool page stubs |
| [site-config.ts](../plugins/site-config.ts) | Centralizes site identity (title, avatar, nav, social links, mottos) and exposes it via `virtual:w3cub:site` |
| [permalink.ts](../plugins/permalink.ts) | Shared Jekyll-style permalink template engine (`/blog/:year/:month/:day/:title/`) used by all three content plugins |
| [markdown-toc.ts](../plugins/markdown-toc.ts) | markdown-it plugin: `[TOC]` → generated table of contents |
| [markdown-mermaid.ts](../plugins/markdown-mermaid.ts) | markdown-it plugin: ```mermaid fences → `<pre class="mermaid">` placeholders rendered to SVG in the browser |

Each content plugin follows the same pattern:

1. **Scan** a source directory and parse frontmatter (js-yaml).
2. **Expose data** via a virtual module (`virtual:w3cub:posts`, `:slides`,
   `:html-pages`).
3. **Emit dynamic-route templates** (`docs/blog/tags/[slug].md` +
   `[slug].paths.ts`) so VitePress can enumerate data-driven pages without
   per-item stub files.
4. **Rewrite routes** to the permalink target and register
   `transformPageData`/`buildEnd` hooks.

## Theme layer (`.vitepress/theme/`)

| File | Responsibility |
| --- | --- |
| [Layout.vue](../.vitepress/theme/Layout.vue) | Single custom layout: greyshade left sidebar + content column, meta rendering, comments, share buttons, MathJax/Mermaid refresh on route change |
| [SlidesDeck.vue](../.vitepress/theme/components/SlidesDeck.vue) | In-page PPT player: keyboard nav, overview grid, fullscreen, progress bar; re-renders Mermaid on page flip |
| [SlidesPage.vue](../.vitepress/theme/components/SlidesPage.vue) | Talk list page (`/slides/`) |
| [BlogIndex / BlogArchives / BlogTags / BlogCategories / TaxonomyPage / RecentPosts](../.vitepress/theme/components/) | Blog list, archives, taxonomy and pagination views |
| [ToolPage / ToolsPage / tools/*.vue](../.vitepress/theme/components/) | Tool index plus dedicated Vue tools (`KeyCodeTool`, `PinyinTool`, …) mapped through `componentTools` |
| [PostComments / ShareButtons](../.vitepress/theme/components/) | Disqus comments + social share buttons |
| [mermaid.ts](../.vitepress/theme/mermaid.ts) | Client-side Mermaid renderer (dynamic import, idempotent) |
| [styles/](../.vitepress/theme/styles/) | Modular Sass: `_vars/_layout/_sidebar/_content/_slides/_tools/_pages/...` |

## Why a hand-rolled Mermaid plugin (not `vitepress-plugin-mermaid`)

- `SlidesDeck` renders each slide through `v-html`, so Mermaid must run **after**
  the HTML is injected — a markdown-it fence hook + client renderer covers both
  blog posts *and* slides with one mechanism.
- The slides pipeline uses its **own markdown-it instance** inside
  `plugins/slides.ts`; third-party plugins only patch VitePress's markdown
  config and would miss slide content entirely.
- Keeping it in-repo matches the project's plugin-first style and makes future
  extraction (the "logging system" goal) trivial.

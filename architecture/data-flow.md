# Data Flow

How a piece of content travels from a plain text file to a deployed static page.

## End-to-end pipeline

```mermaid
flowchart TD
    A["docs/_posts/<br/>2026-08-23-foo.md"] --> B["w3cub-blog.ts<br/>scan + parse frontmatter"]
    B --> C["virtual:w3cub:posts<br/>(post data incl. HTML)"]
    C --> D["rewrites() → permalink URL<br/>/blog/2026/08/23/foo/"]
    D --> E["Layout.vue renders<br/>(meta, comments, TOC)"]

    F["docs/_slides/foo.markdown"] --> G["slides.ts<br/>split by {% slide %} + md.render"]
    G --> H["virtual:w3cub:slides"]
    H --> I["SlidesDeck.vue<br/>v-html per slide"]

    J["docs/_tools/*.html"] --> K["html-pages.ts"]
    K --> L["virtual:w3cub:html-pages"]
    L --> M["ToolPage.vue /<br/>HtmlPage.vue"]
```

### 1. Sources (`docs/`)

| Directory | Format | Meaning |
| --- | --- | --- |
| `docs/_posts/*.md` | `YYYY-MM-DD-slug.md` + YAML frontmatter | Blog posts |
| `docs/_slides/*.{md,markdown}` | frontmatter + `{% slide %}` delimiters | Presentations |
| `docs/_tools/*.html` | legacy Jekyll HTML with frontmatter | Tool pages |
| `docs/public/` | static assets | copied as-is to `dist/` |

### 2. Scanning & parsing (plugins)

Each content plugin reads its source directory at build time (and watches it in
dev), parses frontmatter with **js-yaml**, and normalizes the data. Posts keep
the `<!--more-->` excerpt convention; slides are split on `{% slide %}` /
`{% slide_top %}` / `{% slide_bottom %}` and each slide is rendered with a
dedicated markdown-it instance.

### 3. Virtual modules

Processed content is exposed as Vite virtual modules so theme components import
it like any module:

```
virtual:w3cub:posts        virtual:w3cub:tags       virtual:w3cub:categories
virtual:w3cub:slides       virtual:w3cub:html-pages virtual:w3cub:site
```

Components never touch the filesystem — they consume these modules, which keeps
data flow one-directional and testable.

### 4. Permalinks & rewrites

URLs are Jekyll-style **templates** (shared `packages/blog/src/permalink.ts`, re-exported
from `@w3cub/blog`), fully configurable per content type:

```yaml
# .vitepress/config.ts
blog:   permalink: '/blog/:year/:month/:day/:title/'
slides: permalink: '/slides/:name/'
tools:  permalink: '/tools/:path/'
```

The trailing character decides the URL style:

- ends with `/` → directory-style, output `index.html` (default)
- ends with `.html` → file-style
- no extension → treated as file-style, `.html` appended

`rewrites()` maps staging template paths (e.g. `docs/blog/tags/[slug].md`) to
the permalink target so the browser sees clean URLs.

### 5. Dynamic routes

Tag/category pages, pagination, slides and tool pages are **data-driven**:
plugins generate a physical template (`[slug].md` / `[n].md` / `[name].md`)
plus a `[slug].paths.ts` enumerating all instances. VitePress builds each page
at runtime — no per-item stub files in the repo. Templates are `.gitignore`d and
auto-removed when the corresponding feature is disabled.

### 6. Rendering

Blog posts use the custom `Layout.vue`; slides use `SlidesDeck.vue`; tools use
`ToolPage.vue` (dispatching to dedicated components via `componentTools` or
falling back to `HtmlPage`). `transformPageData` fills in real titles from
`page.params`.

### 7. Mermaid (added last)

```mermaid
sequenceDiagram
    participant MD as markdown-it (build)
    participant H as HTML
    participant M as mermaid (browser)
    participant U as User

    Note over MD: ```mermaid fence
    MD->>H: <pre class="mermaid">…source…</pre>
    Note over U: page loads
    U->>M: renderMermaid() on mount / route change
    M->>M: mermaid.render(id, source)
    M-->>H: inject <svg>
```

Mermaid runs **entirely in the browser** — the build only emits a placeholder,
and the theme's `mermaid.ts` helper (dynamic-imported, idempotent) renders
`.mermaid` containers to SVG after mount and on every SPA route change / slide
flip.

### 8. Build output

```
dist/
├── index.html            # home
├── blog/<y>/<m>/<d>/<slug>/index.html
├── blog/tags|categories/<slug>/index.html
├── posts/<n>/index.html
├── slides/<name>/index.html
├── tools/<path>/index.html
├── atom.xml + sitemap.xml
└── assets/               # static + hashed assets
```

`buildEnd` (from `w3cub-blog.ts`) writes `atom.xml` (global + per tag/category)
and `sitemap.xml`. GitHub Actions builds `pnpm build` and deploys `dist/` to the
`gh-pages` branch.

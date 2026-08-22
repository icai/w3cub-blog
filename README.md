# W3cub Blog

**Read this in: [English](README.md) · [简体中文](README.zh-CN.md)**

Terry Cai's personal technical blog, rebuilt on [VitePress](https://vitepress.dev/).
Migrated from the legacy Jekyll/Octopress site — the original URL structure and
the greyshade theme are preserved, with progressive modern-frontend enhancements.

Live site: https://blog.w3cub.com

Repositories:

- New site source (this repo): https://github.com/icai/w3cub-blog
- Legacy site source (Jekyll): https://github.com/icai/icai.github.io

## Tech Stack

- [VitePress](https://vitepress.dev/) 1.6 + Vue 3
- TypeScript
- Sass (Dart Sass modern-compiler)
- Lucide icons
- MathJax 3 (`$$` / `\(...\)` math)
- Shiki (github-dark code highlighting)
- [Mermaid](https://mermaid.js.org/) 11 (diagrams in Markdown — posts & slides)

## Quick Start

Requires Node.js 22+ and pnpm.

```bash
pnpm install
pnpm dev        # local dev, default http://localhost:5173
pnpm build      # production build → dist/
pnpm preview    # preview the build output
pnpm typecheck  # TypeScript type check
```

## Directory Structure

```
├── .github/workflows/deploy.yml  # GitHub Actions auto-deploy
├── architecture/                 # Project-level architecture docs (Mermaid diagrams)
├── .vitepress/
│   ├── config.ts                 # Main VitePress config (plugins, MathJax/GA/Disqus, Mermaid)
│   └── theme/
│       ├── Layout.vue            # Custom layout (greyshade sidebar + content)
│       ├── mermaid.ts            # Client-side Mermaid renderer
│       ├── index.ts              # Theme entry
│       ├── components/           # BlogIndex / TaxonomyPage / ShareButtons / SlidesDeck ...
│       └── styles/               # Modular Sass (_vars/_layout/_sidebar/_content ...)
├── docs/
│   ├── _posts/                   # Blog post sources (YYYY-MM-DD-slug.md)
│   ├── _slides/                  # Slide sources ({% slide %} delimiters)
│   ├── blog/                     # Tag/category stubs (auto-generated)
│   ├── posts/                    # Pagination stubs (auto-generated)
│   ├── slides/                   # Slide page stubs (auto-generated)
│   └── public/                   # Static assets (images, scripts, legacy tool HTML)
├── plugins/                      # VitePress/Vite plugins
│   ├── w3cub-blog.ts             # Blog content plugin (scan/paginate/archive/atom/sitemap)
│   ├── html-pages.ts             # External HTML data source (/tools/ pages)
│   ├── slides.ts                 # Slide parsing plugin
│   ├── permalink.ts              # Shared Jekyll-style permalink engine
│   ├── markdown-toc.ts           # markdown-it plugin: [TOC] → table of contents
│   ├── markdown-mermaid.ts       # markdown-it plugin: ```mermaid → diagram
│   └── site-config.ts            # Site-wide config (title/social/share/mottos ...)
├── deploy.sh                     # One-click local build + push to gh-pages
└── dist/                          # Build output (git-ignored)
```

> **Architecture**: see the [`architecture/`](architecture/README.md) directory
> for component breakdown, data flow and roadmap.

## Content Management

### Writing a Post

Create `YYYY-MM-DD-slug.md` under `docs/_posts/`. Supported frontmatter:

```yaml
---
layout: post
title: "Post title"
date: 2026-08-22
categories: [macos, tools]
tags: [swift, nuezip]
comments: true
statement: true          # show CC BY-NC-ND notice at the bottom
translate: true          # show [译] badge next to the title
originaltitle: "Original title"  # for translated posts
originalurl: "https://..."       # link to the original article
---
```

- **Excerpt**: insert `<!--more-->` in the body to split the excerpt; list pages
  show a "Read on →" link.
- **TOC**: put `[TOC]` on its own line to auto-generate a table of contents.
- **Math**: `$$...$$` (block) or `\(...\)` (inline).
- **URL**: posts automatically map to `/blog/YYYY/MM/DD/slug/` (configurable).

### Mermaid Diagrams

Any code block tagged with the `mermaid` language is rendered as a diagram, in
both **posts and slides**:

````markdown
```mermaid
flowchart LR
  A[Start] --> B{Ready?}
  B -->|Yes| C[Ship it]
  B -->|No| D[Keep going]
```
````

Supported diagram types: `flowchart`, `sequenceDiagram`, `classDiagram`,
`stateDiagram-v2`, `gantt`, `pie`, `erDiagram`, `mindmap`, `timeline` and more.
Diagrams are rendered **client-side** by the theme (`theme/mermaid.ts`), so the
build output stays static — no server-side rendering needed. See
[architecture/data-flow.md](architecture/data-flow.md) for the rendering flow.

### Tags / Categories

The `w3cub-blog` plugin scans post frontmatter and generates
`/blog/tags/<slug>/` and `/blog/categories/<slug>/` pages, a tag cloud, archives
and pagination automatically. Each tag/category also gets its own `atom.xml`.

### Slides

Write Markdown under `docs/_slides/`, separate pages with `{% slide %}`, and
view them as a PPT at `/slides/<name>/`. Mermaid diagrams work inside slides too.

### Tool Pages

Tool pages under `/tools/` are driven by HTML sources in `docs/_tools/`
(legacy Jekyll frontmatter format; the directory can be overridden via the
`W3CUB_TOOLS_DIR` env var). The `html-pages` plugin parses these HTML files,
keeps their inline styles/scripts, and **auto-generates** the page stubs
(`docs/tools/<name>/index.md`, including jQuery manual subpages). Stubs are
auto-cleaned when their data source is removed. Selected tools are mapped to
dedicated Vue components via `componentTools` (e.g. `keycode` → `KeyCodeTool`).

## Site Configuration

Global configuration lives in [plugins/site-config.ts](plugins/site-config.ts):

- Site title/subtitle/author/avatar/motto pool
- Sidebar navigation, social icons
- Disqus shortname, Google Analytics ID, site URL
- Share button toggles (Weibo/QQ/WeChat/Facebook/Twitter/Reddit/LinkedIn/Telegram/Pinterest/Email)

Components read it through the `virtual:w3cub:site` virtual module — nothing is
hardcoded.

## Deployment

### GitHub Actions (recommended)

Pushing to `main` auto-builds and deploys to the `gh-pages` branch (GitHub Pages):

- Build command `pnpm build`, output `dist/`
- Writes `CNAME` (`blog.w3cub.com`) for the custom domain
- Set Settings → Pages source to the `gh-pages` branch

### Local script

```bash
./deploy.sh
```

Builds locally and pushes the `gh-pages` branch directly, for manual / no-CI use.

## License

MIT

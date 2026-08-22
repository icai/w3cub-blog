---
layout: slides
published: true
title: "From Jekyll to VitePress: A Blog's Progressive Evolution"
description: How an eleven-year-old Jekyll blog was progressively rebuilt on VitePress — same URLs, same look, modern machinery. Phases, data-driven pages, configurable permalinks, Mermaid, and a plan to extract a Jekyll-like logging system.
keywords: Jekyll, VitePress, Vue, Mermaid, static site, progressive enhancement, architecture, blog
date: 2026-08-23T02:00:00+08:00
comments: true
author: Terry Cai
slides: night
---

{% slide %}

## From Jekyll to VitePress

### A Blog's Progressive Evolution

#### Terry Cai

##### 2026-08-23

{% slide %}

### The journey so far

* Blog running since **2015**
* **Octopress 2 → Jekyll 3** → today
* Ten years of URLs people actually link to
* Rebuilt on VitePress in **2026**

> Rule #1: old URLs must keep working.

```mermaid
timeline
    title Eleven years
    2015 : Octopress 2
    2016 : Jekyll 3
    2026 : VitePress
```

{% slide %}

### Why rebuild, not rewrite

* Keep the **content** (Markdown, frontmatter)
* Keep the **URLs** (Jekyll permalinks)
* Keep the **look** (greyshade theme)
* Replace the **machinery** (Liquid → Vue 3 + Vite)

```mermaid
flowchart LR
    A["Jekyll era"] -->|"same content<br/>same URLs"| B["VitePress era"]
```

{% slide %}

### Phase 1 — Faithful migration

* greyshade layout → custom `Layout.vue`
* Disqus, MathJax, GA wired back
* Theme class on `<body>` **before** JS (no FOUC)

```mermaid
flowchart LR
    O["old URLs"] --> N["new engine"]
    O -. "still 200" .-> U["bookmarks / links"]
```

{% slide %}

### Phase 2 — Content becomes data

* **Scan** `docs/_posts` + parse frontmatter
* **Expose** as virtual modules
* **Emit** dynamic-route templates
* Pages for tags / categories / pagination generated automatically

```mermaid
flowchart TD
    S["Markdown sources"] --> P["w3cub-blog plugin"]
    P --> V["virtual:w3cub:posts"]
    P --> D["dynamic routes"]
    D --> O["/blog/tags/<slug>/ ..."]
```

{% slide %}

### Phase 3 — Configurable permalinks

* Jekyll-style URL templates in config, not code
* One shared `permalink.ts` engine

```yaml
blog:   '/blog/:year/:month/:day/:title/'
slides: '/slides/:name/'
tools:  '/tools/:path/'
```

* `/` → directory-style, `.html` → file-style
* Defaults reproduce the original URLs exactly

{% slide %}

### Phase 4 — Mermaid in Markdown

* `mermaid` fences → diagrams
* **Build time**: markdown-it plugin → `<pre class="mermaid">`
* **Browser**: theme renders SVG on mount / route change
* Works in posts **and** slide decks

```mermaid
sequenceDiagram
    participant B as Build
    participant P as Page
    participant M as mermaid
    B->>P: placeholder
    P->>M: render on load
    M-->>P: <svg>
```

{% slide %}

### Architecture in one picture

```mermaid
flowchart LR
    subgraph S["Sources"]
        A["posts"]
        B["slides"]
        C["tools"]
    end
    subgraph P2["Plugins"]
        D["w3cub-blog"]
        E["slides"]
        F["html-pages"]
    end
    subgraph V["Virtual modules"]
        G["posts / slides / pages / site"]
    end
    subgraph T["Theme"]
        H["Layout.vue + components"]
    end
    A --> D --> G --> H
    B --> E --> G
    C --> F --> G
```

{% slide %}

### Next step — a Jekyll-like logging system

* Blog layer is already plugin-based and theme-agnostic
* Extract into a reusable **VitePress logging system**
* Any project gets posts / tags / archives / feeds from config

```mermaid
flowchart LR
    P["@w3cub/blog plugin"] --> ANY["Any VitePress project"]
    P --> R["permalink templates"]
```

{% slide %}

### Takeaways

1. Preserve what matters — URLs & content
2. Make content **data**, not pages
3. Enhance **incrementally**, ship each step
4. Design for **extraction**

{% slide %}

## Thanks

* Source: github.com/icai/w3cub-blog
* Architecture docs: `architecture/`
* Blog post: From Jekyll to VitePress

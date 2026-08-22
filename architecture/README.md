# Architecture

> Project-level design notes for the W3cub Blog — a Jekyll/Octopress site
> progressively rebuilt on [VitePress](https://vitepress.dev/).

This directory explains **how the blog works under the hood**: the build pipeline,
the plugin layer, the theme components, and the data-flow conventions that keep
the whole thing self-contained and easy to extract later.

## Contents

| Doc | What it covers |
| --- | --- |
| [components.md](./components.md) | The VitePress plugins (`plugins/`) and theme components (`.vitepress/theme/`) |
| [data-flow.md](./data-flow.md) | From `docs/_posts|_slides|_tools` sources → virtual modules → dynamic routes → static output |
| [README.md](./README.md) | You are here — overview, high-level diagram, conventions, roadmap |

## High-level architecture

The site is a **content-driven static generator**: plain-text sources (Markdown
posts, Markdown slides, legacy HTML tool pages) are scanned by VitePress plugins,
exposed through virtual modules, and rendered into static pages. No CMS, no
database — the content lives in the repository.

```mermaid
flowchart LR
    subgraph Sources["Content Sources"]
        P["docs/_posts<br/>(Markdown posts)"]
        S["docs/_slides<br/>(Markdown slides)"]
        T["docs/_tools<br/>(legacy HTML pages)"]
    end

    subgraph Plugins["Plugin Layer (plugins/)"]
        B["w3cub-blog.ts<br/>(posts / tags / feeds)"]
        SL["slides.ts<br/>(PPT decks)"]
        H["html-pages.ts<br/>(tool pages)"]
    end

    subgraph Data["Virtual Modules"]
        VP["virtual:w3cub:posts"]
        VS["virtual:w3cub:slides"]
        VT["virtual:w3cub:html-pages"]
        VG["virtual:w3cub:site"]
    end

    subgraph Theme["Theme Components"]
        L["Layout.vue"]
        BI["BlogIndex / TaxonomyPage /<br/>SlidesDeck / ToolPage ..."]
    end

    subgraph Out["Static Output"]
        O1["/blog/... HTML pages"]
        O2["/slides/... decks"]
        O3["/tools/... tool pages"]
        O4["atom.xml + sitemap.xml"]
    end

    P --> B --> VP --> L
    S --> SL --> VS --> L
    T --> H --> VT --> L
    VG --> L
    L --> BI
    BI --> O1
    BI --> O2
    BI --> O3
    B -. feeds/sitemap .-> O4
```

## Key design principles

1. **Content is data, not pages.** Posts, slides and tools are plain files under
   `docs/_posts`, `docs/_slides`, `docs/_tools`. Pages, tag/category listings,
   pagination and tool stubs are *generated* from that data — never hand-maintained.
2. **Everything user-configurable lives in config.** Permalinks, site identity,
   nav/social links, feature toggles and Mermaid rendering are all driven by
   configuration, not hardcoded. See `data-flow.md` for the permalink system.
3. **No lock-in.** Each feature is a self-contained plugin. The blog layer is
   designed so it can be extracted into a standalone *Jekyll-like logging system
   powered by VitePress* — drop the plugin into any project and get posts, tags,
   feeds and archives for free.
4. **Progressive enhancement.** The site started as a faithful Jekyll migration
   and has been incrementally upgraded (permalink configurability, Mermaid
   diagrams, dynamic routes) without breaking the original URL structure.

## Roadmap

See [the blog post](https://blog.w3cub.com/blog/2026/08/23/project-evolution/)
and the [Project Evolution slides](../docs/_slides/project-evolution.markdown)
for the full story. The short version:

- [x] Migrate from Jekyll to VitePress, keep original URLs
- [x] Rebuild the greyshade theme as a custom VitePress layout
- [x] Configurable Jekyll-style permalinks for posts/slides/tools
- [x] Mermaid diagram support in Markdown (posts + slides)
- [ ] Extract the blog layer into a reusable plugin / standalone theme
- [ ] Chinese/English i18n for the site itself

## Conventions & lessons learned

Referenced throughout the other docs; the most important ones:

- `docs/tools` and dynamic-route template files (e.g. `docs/blog/tags/[slug].md`)
  are `.gitignore`d — they are generated artifacts, cleaned up automatically when
  their data source disappears.
- File-style permalinks (ending `.html`) leave empty directories in `dist/`.
  Harmless, but directory-style permalinks (ending `/`) are the default.
- Mermaid fences are rendered **client-side** (SVG is produced in the browser);
  the build only emits a `<pre class="mermaid">` placeholder.

# W3cub Blog

**阅读语言： [简体中文](README.zh-CN.md) · [English](README.md)**

Terry Cai 的个人技术博客（VitePress 重构版）。从旧 Jekyll/Octopress 站迁移而来，保留了原 URL 结构与 greyshade 主题风格，并针对现代前端做了渐进式增强。

在线地址：https://blog.w3cub.com

仓库：

- 新站源码（本仓库）：https://github.com/icai/w3cub-blog
- 旧站源码（Jekyll 版）：https://github.com/icai/icai.github.io

## 技术栈

- [VitePress](https://vitepress.dev/) 1.6 + Vue 3
- TypeScript
- Sass（Dart Sass modern-compiler）
- Lucide 图标
- MathJax 3（`$$` / `\(...\)` 数学公式）
- Shiki（github-dark 代码高亮）
- [Mermaid](https://mermaid.js.org/) 11（Markdown 图表，文章与幻灯片通用）

## 快速开始

要求 Node.js 22+ 与 pnpm。

```bash
pnpm install
pnpm dev        # 本地开发，默认 http://localhost:5173
pnpm build      # 生产构建，输出到 dist/
pnpm preview    # 本地预览构建产物
pnpm typecheck  # TypeScript 类型检查
```

## 目录结构

```
├── .github/workflows/deploy.yml  # GitHub Actions 自动部署
├── architecture/                 # 项目级架构文档（含 Mermaid 图）
├── .vitepress/
│   ├── config.ts                 # VitePress 主配置（插件注册、MathJax/GA/Disqus、Mermaid）
│   └── theme/
│       ├── Layout.vue            # 自定义布局（greyshade 左栏 + 右内容）
│       ├── mermaid.ts            # 浏览器端 Mermaid 渲染助手
│       ├── index.ts              # 主题入口
│       ├── components/           # BlogIndex / TaxonomyPage / ShareButtons / SlidesDeck ...
│       └── styles/               # Sass 模块化样式（_vars/_layout/_sidebar/_content ...）
├── docs/
│   ├── _posts/                   # 博客文章源（YYYY-MM-DD-slug.md）
│   ├── _slides/                  # 幻灯片源（{% slide %} 分页）
│   ├── blog/                     # 标签/分类详情页 stub（插件自动生成）
│   ├── posts/                    # 分页 stub（插件自动生成）
│   ├── slides/                   # 幻灯片页面 stub（插件自动生成）
│   └── public/                   # 静态资源（图片、脚本、旧工具页 HTML 等）
├── plugins/                      # VitePress/Vite 插件
│   ├── w3cub-blog.ts             # 博客内容插件（扫描/分页/归档/atom/sitemap）
│   ├── html-pages.ts             # 外部 HTML 页数据源（/tools/ 工具页）
│   ├── slides.ts                 # 幻灯片解析插件
│   ├── permalink.ts              # 共享的 Jekyll 风格 permalink 引擎
│   ├── markdown-toc.ts           # markdown-it 插件：[TOC] -> 目录
│   ├── markdown-mermaid.ts       # markdown-it 插件：```mermaid -> 图表
│   └── site-config.ts            # 站点全局配置（标题/社交/分享开关/格言...）
├── deploy.sh                     # 本地一键构建并推送 gh-pages
└── dist/                          # 构建产物（git 忽略）
```

> **架构**：组件拆解、数据流与路线图见 [`architecture/`](architecture/README.md) 目录。

## 内容管理

### 写文章

在 `docs/_posts/` 新建 `YYYY-MM-DD-slug.md`，frontmatter 支持：

```yaml
---
layout: post
title: "文章标题"
date: 2026-08-22
categories: [macos, tools]
tags: [swift, nuezip]
comments: true
statement: true          # 底部显示 CC BY-NC-ND 版权声明
translate: true          # 标题旁显示 [译] 徽章
originaltitle: "原文标题"  # 翻译文章原文标题（配合 translate）
originalurl: "https://..." # 翻译文章原文链接（配合 translate）
---
```

- 摘要：正文中插入 `<!--more-->` 分隔摘要，列表页显示 "Read on →" 链接。
- 目录：正文中独立一行写 `[TOC]`，自动生成本文目录。
- 数学公式：`$$...$$`（块级）或 `\(...\)`（行内）。
- 文章自动映射到原 URL：`/blog/YYYY/MM/DD/slug/`（可通过 permalink 配置）。

### Mermaid 图表

任意以 `mermaid` 为语言的围栏代码块都会渲染为图表，**文章和幻灯片通用**：

````markdown
```mermaid
flowchart LR
  A[开始] --> B{准备好了吗?}
  B -->|是| C[上线]
  B -->|否| D[继续开发]
```
````

支持的类型：`flowchart`、`sequenceDiagram`、`classDiagram`、`stateDiagram-v2`、
`gantt`、`pie`、`erDiagram`、`mindmap`、`timeline` 等。图表由主题
（`theme/mermaid.ts`）在**浏览器端**渲染，构建产物保持纯静态，无需服务端
渲染。渲染流程见 [architecture/data-flow.md](architecture/data-flow.md)。

### 标签 / 分类

`w3cub-blog` 插件自动扫描文章 frontmatter，生成 `/blog/tags/<slug>/` 与
`/blog/categories/<slug>/` 详情页、标签云、归档页与分页，无需手工维护 stub。
每个标签/分类还会生成独立的 `atom.xml` 订阅。

### 幻灯片

在 `docs/_slides/` 写 Markdown，用 `{% slide %}` 分隔每一页，访问
`/slides/<name>/` 以 PPT 形式播放。幻灯片内同样支持 Mermaid 图。

### 工具页

`/tools/` 下的工具页数据源是 `docs/_tools/` 下的 HTML 文件（旧站 Jekyll
frontmatter 格式，可从 `W3CUB_TOOLS_DIR` 环境变量覆盖目录）。`html-pages`
插件解析这些 HTML，保留原站内联样式与脚本，并在构建时**自动生成**
`docs/tools/<name>/index.md` 页面 stub（含 jQuery 手册子页），数据源删除时
对应 stub 自动清理。个别工具通过 `componentTools` 配置改用专用 Vue 组件渲染
（如 `keycode` → `KeyCodeTool`）。

## 站点配置

全局配置集中在 [plugins/site-config.ts](plugins/site-config.ts)：

- 站点标题/副标题/作者/头像/格言池
- 侧栏导航、社交图标
- Disqus shortname、Google Analytics ID、站点 URL
- 分享按钮开关（微博/QQ/微信/Facebook/Twitter/Reddit/LinkedIn/Telegram/Pinterest/Email）

组件通过 `virtual:w3cub:site` 虚拟模块读取，避免硬编码。

## 部署

### GitHub Actions（推荐）

推送到 `main` 分支即自动构建并部署到 `gh-pages` 分支（GitHub Pages）：

- 构建命令 `pnpm build`，产物目录 `dist/`
- 自动写入 `CNAME`（`blog.w3cub.com`）支持自定义域名
- 需在仓库 Settings → Pages 将来源设为 `gh-pages` 分支

### 本地脚本

```bash
./deploy.sh
```

本地构建并直接推送 `gh-pages` 分支，用于手动/无 CI 场景。

## License

MIT

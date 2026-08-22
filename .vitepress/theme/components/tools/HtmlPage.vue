<script setup lang="ts">
/**
 * HtmlPage —— 通用 HTML 数据源页面渲染器
 *
 * 从虚拟模块 virtual:w3cub:html-pages 按 name 匹配页面数据，
 * 渲染 frontmatter 标题（h1）+ 正文，注入内联样式、按需加载 jQuery、
 * 加载外部脚本并执行内联脚本。
 * 供 /tools/ 下以旧站 HTML 为权威数据源的页面使用（顶层工具 + jQuery 手册子页）。
 */
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { HtmlPageData } from '../../../../plugins/html-pages'
import pagesData from 'virtual:w3cub:html-pages'

const props = defineProps<{
  /** 页面名（相对数据源目录的文件路径），如 keycode / jquery/addBack */
  name: string
}>()

/** 本地 jQuery（按需加载，供依赖 jQuery 的旧工具脚本使用） */
const JQUERY_SRC = '/assets/javascripts/libs/jquery.min.js'

const page = computed<HtmlPageData | undefined>(() =>
  pagesData.find((p: HtmlPageData) => p.name === props.name),
)

const contentEl = ref<HTMLDivElement | null>(null)
const injected: HTMLElement[] = []

/* ---------- 样式 / 脚本注入与清理 ---------- */

function cleanupInjected() {
  while (injected.length) {
    const el = injected.pop()!
    el.remove()
  }
}

function injectScript(src: string): Promise<void> {
  return new Promise((resolve) => {
    const el = document.createElement('script')
    el.src = src
    el.async = true
    el.onload = () => resolve()
    el.onerror = () => resolve()
    document.body.appendChild(el)
    injected.push(el)
  })
}

async function mountPage() {
  cleanupInjected()
  if (!page.value) return

  try {
    // 1. 注入内联样式
    for (const css of page.value.styles) {
      const style = document.createElement('style')
      style.textContent = css
      document.head.appendChild(style)
      injected.push(style)
    }

    // 2. 等待正文 DOM 渲染完成，保证脚本能找到元素
    await new Promise((r) => requestAnimationFrame(() => r(null)))
    await new Promise((r) => requestAnimationFrame(() => r(null)))

    // 3. 依赖 jQuery 且尚未加载时，先加载本地 jQuery
    if (page.value.needsJQuery && !(window as any).jQuery) {
      await injectScript(JQUERY_SRC)
    }

    // 4. 外部脚本（按数据源顺序串行加载，保证依赖关系，如 codemirror.js 先于其它模式脚本）
    for (const src of page.value.scriptSrcs) {
      await injectScript(src)
    }

    // 5. 内联脚本（顺序执行，创建 script 元素避免 eval 作用域）
    for (const code of page.value.scripts) {
      const el = document.createElement('script')
      el.textContent = code
      document.body.appendChild(el)
      injected.push(el)
    }
  } catch (e) {
    // 单个工具脚本失败不应阻断整页渲染
    console.warn('[HtmlPage] mount failed:', e)
  }
}

onMounted(mountPage)
watch(() => props.name, mountPage)
onBeforeUnmount(cleanupInjected)
</script>

<template>
  <article class="tool" v-if="page">
    <h1>{{ page.title }}</h1>
    <hr />
    <div ref="contentEl" class="content" v-html="page.content"></div>
  </article>
  <p v-else class="html-page-missing">未找到该页面的数据源（{{ name }}）。</p>
</template>

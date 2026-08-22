<script setup lang="ts">
/**
 * ToolPage —— /tools/<slug>/ 动态路由页面分发器
 *
 * 由 docs/tools/[slug].md 模板挂载，按路由参数 page.params.slug 分发到具体工具：
 *  - 命中 componentTools 映射的工具使用专用组件（如 keycode -> KeyCodeTool、pinyin -> PinyinTool）
 *  - 其余工具交给通用 HtmlPage 渲染（读取 virtual:w3cub:html-pages 数据源）
 */
import { computed } from 'vue'
import { useData } from 'vitepress'
import htmlPages from 'virtual:w3cub:html-pages'
import { componentTools } from 'virtual:w3cub:html-pages'

const { page } = useData()
const slug = computed<string | undefined>(() => page.value.params?.slug as string | undefined)

/** slug 对应的专用组件标签（未命中则为 undefined） */
const special = computed(() =>
  slug.value ? componentTools[slug.value] ?? undefined : undefined,
)
/** 数据源是否存在（slug 未命中且无专用组件时显示缺失提示） */
const exists = computed(() =>
  !!slug.value && (!!special.value || htmlPages.some((p) => p.name === slug.value)),
)
</script>

<template>
  <template v-if="exists">
    <component v-if="special" :is="special" />
    <HtmlPage v-else :name="slug" />
  </template>
  <p v-else class="html-page-missing">未找到该工具页面的数据源（{{ slug }}）。</p>
</template>

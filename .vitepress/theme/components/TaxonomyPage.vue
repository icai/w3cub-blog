<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { CalendarDays, FolderOpen, MessageSquare, Tags } from '@lucide/vue'
import tags from 'virtual:w3cub:tags'
import categories from 'virtual:w3cub:categories'
import type { W3cubPost, W3cubTaxonomy } from '../../../plugins/w3cub-blog'

// 标签/分类详情页由博客插件动态路由模板（docs/blog/tags|categories/[slug].md）生成，
// type 与 slug 均来自 VitePress Dynamic Routes 注入的 page.params
const { page } = useData()
const type = computed<'tag' | 'category'>(() =>
  page.value.params?.type === 'category' ? 'category' : 'tag',
)
const slug = computed<string>(() => (page.value.params?.slug as string) ?? '')

const list = computed<W3cubTaxonomy[]>(() => (type.value === 'tag' ? tags : categories))
const tax = computed<W3cubTaxonomy | undefined>(() =>
  list.value.find((t) => t.slug === slug.value),
)

// 按年份分组（posts 已按日期倒序）
const years = computed<[string, W3cubPost[]][]>(() => {
  const map = new Map<string, W3cubPost[]>()
  for (const p of tax.value?.posts ?? []) {
    if (!map.has(p.year)) map.set(p.year, [])
    map.get(p.year)!.push(p)
  }
  return [...map.entries()]
})

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function fmtDate(d: string): string {
  const m = d.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (!m) return d
  return `${MONTHS[Number(m[2]) - 1] ?? m[2]} ${Number(m[3])}, ${m[1]}`
}
</script>

<template>
  <article class="post">
    <div class="entry-content">
      <h1 class="title">
        <Tags v-if="type === 'tag'" />
        <FolderOpen v-else />
        {{ type === 'tag' ? 'Tag' : 'Category' }}: {{ tax?.name ?? slug }}
      </h1>
      <p v-if="tax" class="archive-total">
        共 {{ tax.count }} 篇文章 · <a :href="type === 'tag' ? '/blog/tags/' : '/blog/categories/'">{{ type === 'tag' ? '所有标签' : '所有分类' }}</a>
      </p>
      <p v-else class="archive-total">没有找到该{{ type === 'tag' ? '标签' : '分类' }}</p>

      <div v-for="[year, ps] in years" :key="year" class="archive-group">
        <h2 class="archive-year">{{ year }}</h2>
        <ul class="archive-list">
          <li v-for="p in ps" :key="p.route">
            <CalendarDays />
            <time>{{ fmtDate(p.date) }}</time>
            <a :href="p.route">{{ p.title }}</a>
            <span v-if="p.comments" class="comments">
              <MessageSquare />
              <a :href="`${p.route}#disqus_thread`">Comments</a>
            </span>
          </li>
        </ul>
      </div>
    </div>
  </article>
</template>

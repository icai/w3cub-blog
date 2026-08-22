<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { Calendar, FolderOpen, MessageSquare, ArrowLeft, ArrowRight, ArrowRight as ArrowRightSm } from '@lucide/vue'
import posts from 'virtual:w3cub:posts'
import categoriesData from 'virtual:w3cub:categories'
import type { W3cubTaxonomy } from '../../../plugins/w3cub-blog'

// 分类名 -> slug 映射，用于渲染可点击的分类链接
const catSlug = new Map(categoriesData.map((c: W3cubTaxonomy) => [c.name, c.slug]))
function slugOf(name: string): string {
  return catSlug.get(name) ?? name.toLowerCase().replace(/\s+/g, '-')
}

const props = withDefaults(defineProps<{ page?: number }>(), { page: 1 })
const { page: routePage } = useData()
// 分页页（第 2..N 页）由博客插件动态路由模板（docs/posts/[n].md）生成，页码来自 page.params.n
const pageNum = computed(() => Number(routePage.value.params?.n) || props.page)
const pageSize = 10

const total = posts.length
const totalPages = Math.max(1, Math.ceil(total / pageSize))
const items = computed(() =>
  posts.slice((pageNum.value - 1) * pageSize, pageNum.value * pageSize),
)

const prevHref = computed(() =>
  pageNum.value > 1 ? pageNum.value === 2 ? '/' : `/posts/${pageNum.value - 1}/` : null,
)
const nextHref = computed(() =>
  pageNum.value < totalPages ? `/posts/${pageNum.value + 1}/` : null,
)

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function fmtDate(d: string): string {
  // d = YYYY-MM-DD
  const m = d.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (!m) return d
  const [, y, mo, day] = m
  return `${MONTHS[Number(mo) - 1] ?? mo} ${Number(day)}, ${y}`
}
</script>

<template>
  <div itemscope itemtype="http://schema.org/Blog">
    <article
      v-for="p in items"
      :key="p.route"
      class="post"
      itemprop="blogPost"
      itemscope
      itemtype="http://schema.org/BlogPosting"
    >
      <div class="meta">
        <div class="date">
          <Calendar />
          <time :datetime="p.date" itemprop="datePublished">{{ fmtDate(p.date) }}</time>
        </div>
        <div v-if="p.categories.length" class="cats">
          <FolderOpen />
          <a
            v-for="c in p.categories"
            :key="c"
            :href="`/blog/categories/${slugOf(c)}/`"
          >{{ c }}</a>
        </div>
        <span v-if="p.comments" class="comments">
          <MessageSquare />
          <a :href="`${p.route}#disqus_thread`">Comments</a>
        </span>
      </div>
      <h1 class="title" itemprop="name">
        <a :href="p.route" itemprop="url">{{ p.title }}</a>
        <span v-if="p.translate" class="translate-mark" title="translate">[译]</span>
      </h1>
      <div class="entry-content" itemprop="articleBody">
        <div class="excerpt" v-html="p.excerptHtml"></div>
        <a v-if="p.hasMore" :href="p.route" class="more-link">Read on <ArrowRightSm /></a>
      </div>
    </article>

    <nav id="pagenavi">
      <a v-if="prevHref" :href="prevHref" class="prev"><ArrowLeft /> Prev</a>
      <a v-if="nextHref" :href="nextHref" class="next">Next <ArrowRight /></a>
      <div class="center"><a href="/blog/archives/">Blog Archives</a></div>
    </nav>
  </div>
</template>

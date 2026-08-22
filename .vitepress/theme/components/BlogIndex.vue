<script setup lang="ts">
import { computed } from 'vue'
import { Calendar, FolderOpen, MessageSquare, ArrowLeft, ArrowRight, ArrowRight as ArrowRightSm } from '@lucide/vue'
import posts from 'virtual:w3cub:posts'
import type { W3cubPost } from '../../../plugins/w3cub-blog'

const props = withDefaults(defineProps<{ page?: number }>(), { page: 1 })
const pageSize = 10

const total = posts.length
const totalPages = Math.max(1, Math.ceil(total / pageSize))
const items = computed(() => posts.slice((props.page - 1) * pageSize, props.page * pageSize))

const prevHref = computed(() => (props.page > 1 ? props.page === 2 ? '/' : `/posts/${props.page - 1}/` : null))
const nextHref = computed(() => (props.page < totalPages ? `/posts/${props.page + 1}/` : null))

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function fmtDate(d: string): string {
  // d = YYYY-MM-DD
  const m = d.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (!m) return d
  const [, y, mo, day] = m
  return `${MONTHS[Number(mo) - 1] ?? mo} ${Number(day)}, ${y}`
}

function catsText(p: W3cubPost): string {
  return p.categories.join(' ')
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
          {{ catsText(p) }}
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

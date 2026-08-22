<script setup lang="ts">
import { Archive, CalendarDays } from '@lucide/vue'
import archives from 'virtual:w3cub:archives'
import { computed } from 'vue'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const total = computed(() => archives.reduce((n, g) => n + g.months.reduce((m, x) => m + x.posts.length, 0), 0))

function monthName(m: string): string {
  return MONTHS[Number(m) - 1] ?? m
}

function fmtDate(p: { date: string }): string {
  const m = p.date.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (!m) return p.date
  return `${monthName(m[2])} ${Number(m[3])}, ${m[1]}`
}
</script>

<template>
  <article class="post">
    <div class="entry-content">
      <h1 class="title">博客归档 Archives</h1>
      <p class="archive-total">共 {{ total }} 篇文章</p>
      <div v-for="g in archives" :key="g.year" class="archive-group">
        <h2 class="archive-year"><Archive /> {{ g.year }}</h2>
        <div v-for="m in g.months" :key="m.month" class="archive-month">
          <h3>{{ monthName(m.month) }}</h3>
          <ul class="archive-list">
            <li v-for="p in m.posts" :key="p.route">
              <CalendarDays />
              <time>{{ fmtDate(p) }}</time>
              <a :href="p.route">{{ p.title }}</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </article>
</template>

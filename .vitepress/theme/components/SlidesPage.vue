<script setup lang="ts">
import { ArrowRight, CalendarDays, Presentation } from '@lucide/vue'
import slides from 'virtual:w3cub:slides'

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
        <Presentation />
        演讲 talks
      </h1>
      <p class="slides-total">共 {{ slides.length }} 场演讲</p>

      <div class="slide-list">
        <a v-for="s in slides" :key="s.url" class="slide-card" :href="s.url">
          <span class="slide-icon"><Presentation /></span>
          <span class="slide-body">
            <span class="slide-title">{{ s.title }}</span>
            <span v-if="s.description" class="slide-desc">{{ s.description }}</span>
            <span class="slide-meta">
              <CalendarDays :size="14" />
              <time>{{ fmtDate(s.date) }}</time>
              <span class="slide-open">查看演示 <ArrowRight :size="14" /></span>
            </span>
          </span>
        </a>
      </div>
    </div>
  </article>
</template>

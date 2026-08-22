<script setup lang="ts">
import { FolderOpen } from '@lucide/vue'
import categories from 'virtual:w3cub:categories'
import { computed } from 'vue'

const total = computed(() => categories.reduce((n, c) => n + c.count, 0))
</script>

<template>
  <article class="post">
    <div class="entry-content">
      <h1 class="title">分类 Categories</h1>
      <p class="archive-total">共 {{ categories.length }} 个分类 / {{ total }} 篇文章</p>
      <ul class="archive-list">
        <li v-for="c in categories" :key="c.slug">
          <a :href="`/blog/categories/${c.slug}/`">{{ c.name }}</a>
          <span class="count">({{ c.count }})</span>
        </li>
      </ul>
    </div>
  </article>
</template>

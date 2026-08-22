<script setup lang="ts">
import { Tags } from '@lucide/vue'
import tags from 'virtual:w3cub:tags'
import { computed } from 'vue'

const total = computed(() => tags.reduce((n, t) => n + t.count, 0))
</script>

<template>
  <article class="post">
    <div class="entry-content">
      <h1 class="title"><Tags /> 标签 Tags</h1>
      <p class="archive-total">共 {{ tags.length }} 个标签 / {{ total }} 篇文章</p>
      <div class="tag-cloud">
        <a
          v-for="t in tags"
          :key="t.slug"
          class="tag"
          :href="`/blog/tags/${t.slug}/`"
          :title="`${t.name} (${t.count})`"
        >
          {{ t.name }}
        </a>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import posts from 'virtual:w3cub:posts'
import { computed } from 'vue'

const props = withDefaults(defineProps<{ count?: number }>(), { count: 5 })

const items = computed(() => posts.slice(0, props.count))
</script>

<template>
  <ul>
    <li v-for="p in items" :key="p.route">
      <a :href="p.route">{{ p.title }}</a>
    </li>
  </ul>
</template>

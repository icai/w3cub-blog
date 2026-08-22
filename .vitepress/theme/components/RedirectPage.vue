<script setup lang="ts">
import { onMounted } from 'vue'

const props = withDefaults(defineProps<{ to?: string }>(), { to: '/' })

onMounted(() => {
  window.location.href = props.to
})
</script>

<template>
  <article class="post">
    <div class="entry-content">
      <p>页面即将跳转… <a :href="to">如果没有自动跳转，请点击这里</a></p>
    </div>
  </article>
</template>

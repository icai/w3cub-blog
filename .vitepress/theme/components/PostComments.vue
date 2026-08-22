<script setup lang="ts">
import { MessageSquare } from '@lucide/vue'
import { computed, nextTick, onMounted, watch } from 'vue'
import { useRoute } from 'vitepress'
import posts from 'virtual:w3cub:posts'
import type { W3cubPost } from '../../../plugins/w3cub-blog'

const route = useRoute()

const SHORTNAME = 'w3cub'

// 单篇文章路由：/blog/YYYY/MM/DD/slug/
const isPostPath = (path: string) => /^\/blog\/\d{4}\/\d{2}\/\d{2}\/[^/]+\/$/.test(path)

const post = computed<W3cubPost | undefined>(() =>
  posts.find((p: W3cubPost) => p.route === route.path)
)

const enabled = computed(
  () => isPostPath(route.path) && !!post.value && post.value.comments !== false
)

function mountThread(p: W3cubPost) {
  const d = document as any
  if (!document.getElementById('disqus_thread')) return

  // 已加载过：SPA 切换文章时用 reset 重载
  if (d.DISQUS) {
    d.DISQUS.reset({
      reload: true,
      config() {
        this.page.url = p.url
        this.page.identifier = p.url
      },
    })
    return
  }

  // 首次加载：先声明 config 再注入 embed.js
  d.disqus_config = function () {
    this.page.url = p.url
    this.page.identifier = p.url
  }
  const s = document.createElement('script')
  s.src = `https://${SHORTNAME}.disqus.com/embed.js`
  s.setAttribute('data-timestamp', String(+new Date()))
  s.async = true
  document.head.appendChild(s)
}

onMounted(() => {
  if (enabled.value && post.value) mountThread(post.value)
})

watch(
  () => route.path,
  () => {
    if (enabled.value && post.value) {
      nextTick(() => mountThread(post.value!))
    }
  }
)
</script>

<template>
  <div v-if="enabled" class="post-comments">
    <h3 id="comments" class="comment-title"><MessageSquare /> Comments</h3>
    <div id="disqus_thread"></div>
    <noscript>
      Please enable JavaScript to view the
      <a href="https://disqus.com/?ref_noscript">comments powered by Disqus.</a>
    </noscript>
  </div>
</template>

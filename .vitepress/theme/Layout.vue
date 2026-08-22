<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'
import { Calendar, FolderOpen, Tags, MessageSquare, Menu, Rss } from '@lucide/vue'
import PostComments from './components/PostComments.vue'
import ShareButtons from './components/ShareButtons.vue'
import { renderMermaid } from './mermaid'
import posts from 'virtual:w3cub:posts'
import site from 'virtual:w3cub:site'
import tagsData from 'virtual:w3cub:tags'
import categoriesData from 'virtual:w3cub:categories'
import type { W3cubPost, W3cubTaxonomy } from '../../plugins/w3cub-blog'

const route = useRoute()

// 标签/分类名 -> slug 映射，用于渲染可点击的标签/分类链接
const tagSlug = new Map(tagsData.map((t: W3cubTaxonomy) => [t.name, t.slug]))
const catSlug = new Map(categoriesData.map((c: W3cubTaxonomy) => [c.name, c.slug]))
function slugOf(map: Map<string, string>, name: string): string {
  return map.get(name) ?? name.toLowerCase().replace(/\s+/g, '-')
}

// 移动端侧栏抽屉开关
const menuOpen = ref(false)
function toggleMenu() {
  menuOpen.value = !menuOpen.value
}
function closeMenu() {
  menuOpen.value = false
}

// 当前页对应的单篇文章（用于单篇页渲染文章结构）
const post = computed<W3cubPost | undefined>(() =>
  posts.find((p: W3cubPost) => p.route === route.path)
)

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function fmtDate(d: string): string {
  const m = d.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (!m) return d
  const [, y, mo, day] = m
  return `${MONTHS[Number(mo) - 1] ?? mo} ${Number(day)}, ${y}`
}

const motto = site.mottos[Math.floor(Math.random() * site.mottos.length)]

onMounted(() => {
  document.body.classList.add('blog')
  renderMermaid()
})

// SPA 路由切换后：关闭移动端抽屉 + 刷新 Disqus 评论数 + 重新排版 MathJax + 渲染 Mermaid
// 新页面的 markdown 内容为异步加载，nextTick 后可能尚未挂载，故再以 setTimeout 兜底
// （renderMermaid 幂等：已渲染的图会跳过，多调用无害）
watch(
  () => route.path,
  () => {
    menuOpen.value = false
    const w = window as any
    w.DISQUSWIDGETS?.getCount()
    w.MathJax?.typesetPromise?.()
    nextTick(renderMermaid)
    setTimeout(renderMermaid, 120)
  }
)
</script>

<template>
  <div class="container">
    <!-- 侧栏 -->
    <div class="sidebar" :class="{ open: menuOpen }">
      <div class="intrude-less">
        <header id="header" class="inner">
          <div class="profilepic">
            <img :src="site.avatar" :alt="site.title" />
          </div>
          <h1><a href="/">{{ site.title }}</a></h1>
          <p class="subtitle">{{ site.subtitle }}</p>
          <nav id="main-nav">
            <ul class="main">
              <li v-for="item in site.nav" :key="item.url">
                <a :href="item.url">{{ item.label }}</a>
              </li>
            </ul>
            <ul class="main">
              <li v-for="item in site.navMore" :key="item.url">
                <a :href="item.url" :target="item.external ? '_blank' : undefined">{{ item.label }}</a>
              </li>
            </ul>
          </nav>
          <nav id="sub-nav">
            <div class="social">
              <a
                v-for="item in site.social"
                :key="item.icon"
                class="social-link"
                :href="item.url"
                :target="item.url.startsWith('http') ? '_blank' : undefined"
                :title="item.title"
                :aria-label="item.title"
              >
                <svg v-if="item.icon === 'github'" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path
                    d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
                  />
                </svg>
                <svg v-else-if="item.icon === 'twitter'" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path
                    d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                  />
                </svg>
                <svg v-else-if="item.icon === 'facebook'" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path
                    d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                  />
                </svg>
                <Rss v-else-if="item.icon === 'rss'" :size="20" />
              </a>
            </div>
          </nav>
          <!-- <section class="recent-posts">
            <h3>Recent Posts</h3>
            <RecentPosts :count="5" />
          </section> -->
          <section class="aboutme">
            <p class="motto">{{ motto }}</p>
          </section>
        </header>
      </div>
    </div>

    <!-- 顶栏（移动端） -->
    <div id="topbar" class="topbar">
      <div class="btn-bar" role="button" aria-label="Toggle menu" @click="toggleMenu">
        <Menu />
      </div>
      <h1><a href="/">{{ site.title }}</a></h1>
      <a class="me" href="/about/"><img :src="site.avatar" :alt="site.title" /></a>
    </div>
    <div id="sidebar-mask" v-show="menuOpen" @click="closeMenu"></div>

    <!-- 主栏 -->
    <div class="main-col">
      <div class="main-col-container">
        <div id="content" class="inner">
          <!-- 单篇文章页：按 greyshade 结构包装（meta 栏 + 标题 + entry-content） -->
          <template v-if="post">
            <article class="post" itemscope itemtype="http://schema.org/BlogPosting">
              <div class="meta">
                <div class="date">
                  <Calendar />
                  <time :datetime="post.date" itemprop="datePublished">{{ fmtDate(post.date) }}</time>
                </div>
                <span v-if="post.categories.length" class="cats">
                  <FolderOpen />
                  <a
                    v-for="c in post.categories"
                    :key="c"
                    :href="`/blog/categories/${slugOf(catSlug, c)}/`"
                  >{{ c }}</a>
                </span>
                <span v-if="post.tags.length" class="tags">
                  <Tags />
                  <a
                    v-for="t in post.tags"
                    :key="t"
                    :href="`/blog/tags/${slugOf(tagSlug, t)}/`"
                  >{{ t }}</a>
                </span>
                <span v-if="post.comments" class="comments">
                  <MessageSquare />
                  <a :href="`${post.route}#disqus_thread`">Comments</a>
                </span>
              </div>
              <h1 class="title" itemprop="name">
                {{ post.title }}
                <span v-if="post.translate" class="translate-mark" title="translate">[译]</span>
              </h1>
              <template v-if="post.translate && post.originaltitle && post.originalurl">
                <h3 class="original-title">
                  原文:
                  <a :href="post.originalurl" target="_blank" rel="noopener">{{ post.originaltitle }}</a>
                </h3>
              </template>
              <div class="entry-content" itemprop="articleBody">
                <Content />
              </div>
              <div v-if="post.statement" class="post-statement">
                <p>
                  原创文章，版权声明：自由转载-非商用-非衍生-保持署名 |
                  <a href="http://creativecommons.org/licenses/by-nc-nd/3.0/deed.zh" target="_blank" rel="noopener">
                    Creative Commons BY-NC-ND 3.0
                  </a>
                </p>
              </div>
              <ShareButtons />
            </article>
          </template>
          <template v-else>
            <Content />
          </template>
          <!-- Disqus 评论（仅单篇文章页显示） -->
          <PostComments />
        </div>
      </div>
      <footer id="footer" class="inner">
        Powered by <a href="https://vitepress.dev/">VitePress</a>, Hosted by
        <a href="https://pages.github.com">Github Pages</a>.<br />
        Design credit: <a href="http://shashankmehta.in/archive/2012/greyshade.html">Shashank Mehta</a>.
        <a href="https://github.com/icai/icai.github.io/tree/source" target="_blank">Source Code</a>.
        {{ site.copyright }}
      </footer>
    </div>
  </div>
</template>

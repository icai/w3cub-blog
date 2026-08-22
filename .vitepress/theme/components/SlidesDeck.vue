<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData } from 'vitepress'
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Expand,
  Grid2x2,
  Minimize,
  Presentation,
} from '@lucide/vue'
import slides from 'virtual:w3cub:slides'
import { renderMermaid } from '../mermaid'

// 演讲名来自动态路由参数 page.params.name（docs/slides/[name].md 模板）
const { page } = useData()
const deck = computed<string | undefined>(() => page.value.params?.name as string | undefined)

const slide = computed(() => slides.find((s) => s.name === deck.value))
const htmls = computed(() => slide.value?.slidesHtml ?? [])
const total = computed(() => htmls.value.length)

/** reveal.js 主题 -> 强调色（用于 --slide-accent） */
const THEME_ACCENT: Record<string, string> = {
  black: '#eeeeee',
  white: '#222222',
  league: '#ffffff',
  sky: '#0b7285',
  beige: '#333333',
  simple: '#333333',
  serif: '#333333',
  night: '#e7ad52',
  moon: '#93a1a1',
  solarized: '#268bd2',
  blood: '#a23b3b',
}

const accent = computed(() => THEME_ACCENT[slide.value?.theme ?? ''] ?? '#2563eb')

const cur = ref(0)
const overview = ref(false)
const isFullscreen = ref(false)
const stage = ref<HTMLElement | null>(null)

function goto(i: number) {
  if (i < 0 || i >= total.value) return
  cur.value = i
  if (overview.value) overview.value = false
}

const next = () => goto(cur.value + 1)
const prev = () => goto(cur.value - 1)

/** 点击舞台：普通点击下一张；总览模式下点击跳到对应页 */
function onStageClick(e: MouseEvent) {
  if (overview.value) return
  const t = e.target as HTMLElement
  if (t.closest('a')) return
  next()
}

function toggleOverview() {
  if (total.value === 0) return
  overview.value = !overview.value
}

async function toggleFullscreen() {
  if (!stage.value) return
  try {
    if (!document.fullscreenElement) {
      await stage.value.requestFullscreen()
    } else {
      await document.exitFullscreen()
    }
  } catch {
    /* 用户拒绝或不支持时忽略 */
  }
}

function onKey(e: KeyboardEvent) {
  switch (e.key) {
    case 'ArrowRight':
    case 'PageDown':
      next()
      break
    case 'ArrowLeft':
    case 'PageUp':
      prev()
      break
    case 'Home':
      goto(0)
      break
    case 'End':
      goto(total.value - 1)
      break
    case ' ':
      e.preventDefault()
      next()
      break
    case 'Escape':
      if (overview.value) overview.value = false
      else if (document.fullscreenElement) document.exitFullscreen()
      break
    case 'o':
    case 'O':
    case 'g':
    case 'G':
      toggleOverview()
      break
    case 'f':
    case 'F':
      toggleFullscreen()
      break
  }
}

function onFullscreenChange() {
  isFullscreen.value = !!document.fullscreenElement
}

// 源数据变化（热更新）时把当前页收敛回合法区间
watch(
  () => total.value,
  (n) => {
    if (cur.value >= n) cur.value = Math.max(0, n - 1)
  },
)

// 当前页 / 总览切换后，把该页里 ```mermaid 围栏渲染成 SVG
// （v-html 每次切换都会重建 DOM，因此要随 cur/overview 变化重新渲染；
//  renderMermaid 幂等，已渲染的图会跳过）
function refreshMermaid() {
  nextTick(() => {
    if (stage.value) renderMermaid(stage.value)
  })
}

watch([cur, overview], refreshMermaid)

onMounted(() => {
  window.addEventListener('keydown', onKey)
  document.addEventListener('fullscreenchange', onFullscreenChange)
  refreshMermaid()
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.removeEventListener('fullscreenchange', onFullscreenChange)
})
</script>

<template>
  <article class="post">
    <div class="entry-content">
      <!-- 演示页数据不存在时提示 -->
      <p v-if="!slide" class="deck-missing">
        未找到演示 <code>{{ deck }}</code>，请返回
        <a href="/slides/">演讲列表</a>。
      </p>

      <div
        v-else
        class="deck"
        :style="{ '--slide-accent': accent }"
      >
        <!-- 顶栏 -->
        <div class="deck-head">
          <a class="deck-back" href="/slides/">
            <ArrowLeft />
            <span>Talks</span>
          </a>
          <h2 class="deck-title">{{ slide.title }}</h2>
          <div class="deck-actions">
            <button
              type="button"
              class="deck-btn"
              :title="overview ? '退出总览 (O)' : '总览 (O)'"
              aria-label="总览"
              @click="toggleOverview"
            >
              <Grid2x2 />
            </button>
            <button
              type="button"
              class="deck-btn"
              :title="isFullscreen ? '退出全屏 (F)' : '全屏 (F)'"
              aria-label="全屏"
              @click="toggleFullscreen"
            >
              <Expand v-if="!isFullscreen" />
              <Minimize v-else />
            </button>
          </div>
        </div>

        <!-- 舞台 -->
        <div ref="stage" class="deck-stage" @click="onStageClick">
          <!-- 总览网格 -->
          <div v-if="overview" class="deck-overview">
            <button
              v-for="(h, i) in htmls"
              :key="i"
              type="button"
              class="deck-ov"
              :class="{ cur: i === cur }"
              @click.stop="goto(i)"
            >
              <span class="deck-ov-num">{{ i + 1 }}</span>
              <span class="deck-ov-body" v-html="h" />
            </button>
          </div>

          <!-- 当前页 -->
          <div v-else class="deck-slide">
            <div class="deck-slide-inner" v-html="htmls[cur]" />
          </div>

          <div v-if="!overview" class="deck-hint">
            <span>← → 翻页</span>
            <span>空格 下一页</span>
            <span>O 总览</span>
            <span>F 全屏</span>
          </div>
        </div>

        <!-- 进度条 -->
        <div class="deck-progress">
          <i :style="{ width: total ? ((cur + 1) / total) * 100 + '%' : '0%' }" />
        </div>

        <!-- 底栏 -->
        <div class="deck-foot">
          <button type="button" class="deck-nav" :disabled="cur === 0" @click="prev">
            <ChevronLeft />
            <span>上一页</span>
          </button>
          <span class="deck-count">{{ cur + 1 }} / {{ total }}</span>
          <button type="button" class="deck-nav" :disabled="cur === total - 1" @click="next">
            <span>下一页</span>
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  </article>
</template>

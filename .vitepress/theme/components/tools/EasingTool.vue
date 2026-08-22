<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

type EasingFn = (p: number) => number

/* ---------- 基础缓动函数（jQuery UI 原版 Penner 方程） ---------- */
const baseFns: Record<string, EasingFn> = {
  Quad: (p) => p * p,
  Cubic: (p) => p * p * p,
  Quart: (p) => p * p * p * p,
  Quint: (p) => p * p * p * p * p,
  Expo: (p) => p ** 6,
  Sine: (p) => 1 - Math.cos((p * Math.PI) / 2),
  Circ: (p) => 1 - Math.sqrt(1 - p * p),
  Elastic: (p) =>
    p === 0 || p === 1
      ? p
      : -Math.pow(2, 8 * (p - 1)) * Math.sin(((p - 1) * 80 - 7.5) * Math.PI) / 15,
  Back: (p) => p * p * (3 * p - 2),
  Bounce: (p) => {
    let pow2 = 0
    let bounce = 4
    while (p < ((pow2 = Math.pow(2, --bounce)) - 1) / 11) {}
    return 1 / Math.pow(4, 3 - bounce) - 7.5625 * Math.pow((pow2 * 3 - 2) / 22 - p, 2)
  },
}

/* 四种缓动模式（含旧站扩展的 easeOutIn） */
const modes: { key: string; label: string; apply: (fn: EasingFn) => EasingFn }[] = [
  { key: 'easeIn', label: 'easeIn · 加速进入', apply: (fn) => fn },
  { key: 'easeOut', label: 'easeOut · 减速退出', apply: (fn) => (p) => 1 - fn(1 - p) },
  {
    key: 'easeInOut',
    label: 'easeInOut · 先快后慢',
    apply: (fn) => (p) => (p < 0.5 ? fn(2 * p) / 2 : 1 - fn(2 - 2 * p) / 2),
  },
  {
    key: 'easeOutIn',
    label: 'easeOutIn · 先慢后快（扩展）',
    apply: (fn) => (p) => (p < 0.5 ? 0.5 * (1 - fn(1 - 2 * p)) : 0.5 * fn(2 * p - 1) + 0.5),
  },
]

/* ---------- 曲线采样（生成 SVG polyline 点集） ---------- */
const SAMPLES = 64
const VW = 100
const VH = 120

function buildPoints(fn: EasingFn): string {
  const pts: string[] = []
  for (let i = 0; i <= SAMPLES; i++) {
    const p = i / SAMPLES
    const v = Math.max(-0.03, Math.min(1.1, fn(p))) // 允许 Back/Elastic 轻微越界
    const x = (3 + p * (VW - 6)).toFixed(2)
    const y = Math.max(2, Math.min(VH - 2, VH - 8 - v * (VH - 16))).toFixed(2)
    pts.push(`${x},${y}`)
  }
  return pts.join(' ')
}

interface EasingEntry {
  name: string
  fn: EasingFn
  points: string
}

const families = modes.map((mode) => ({
  key: mode.key,
  label: mode.label,
  items: Object.keys(baseFns).map((name): EasingEntry => {
    const fn = mode.apply(baseFns[name])
    return { name: mode.key + name, fn, points: buildPoints(fn) }
  }),
}))

const byName = new Map<string, EasingEntry>(
  families.flatMap((f) => f.items).map((e) => [e.name, e]),
)

/* ---------- 演示动画（rAF 驱动） ---------- */
const selected = ref('easeInOutBounce')
const running = ref(false)
const duration = ref(1500)
const progress = ref(0) // 线性时间进度 0..1
const easedVal = ref(0) // 缓动位移 0..1

let rafId = 0

function run(name = selected.value) {
  selected.value = name
  cancelAnimationFrame(rafId)
  const fn = byName.get(name)!.fn
  const dur = duration.value
  const start = performance.now()
  running.value = true
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / dur)
    progress.value = p
    easedVal.value = fn(p)
    if (p < 1) {
      rafId = requestAnimationFrame(tick)
    } else {
      running.value = false
    }
  }
  rafId = requestAnimationFrame(tick)
}

onMounted(() => run())
onBeforeUnmount(() => cancelAnimationFrame(rafId))
</script>

<template>
  <div class="tool-app easing-app">
    <!-- 演示区 -->
    <section class="ez-stage">
      <div class="ez-stage-head">
        <div class="ez-selected">
          <span class="ez-selected-label">当前缓动</span>
          <b>{{ selected }}</b>
        </div>
        <button class="tool-primary ez-play" type="button" :disabled="running" @click="run()">
          {{ running ? '播放中…' : '重播' }}
        </button>
      </div>

      <div class="ez-track">
        <div class="ez-rail"></div>
        <div class="ez-ball" :style="{ left: easedVal * 100 + '%' }"></div>
      </div>

      <div class="ez-controls">
        <div class="ez-progress">
          <span>线性时间</span>
          <div class="ez-progress-bar"><i :style="{ width: progress * 100 + '%' }"></i></div>
        </div>
        <div class="ez-eased">
          <span>缓动位移</span>
          <b>{{ easedVal.toFixed(3) }}</b>
        </div>
        <label class="ez-duration">
          时长
          <input v-model.number="duration" type="range" min="300" max="3000" step="100" />
          <b>{{ duration }}ms</b>
        </label>
      </div>

      <p class="tool-hint">点击下方任意曲线卡片即可选中并演示该缓动效果。</p>
    </section>

    <!-- 曲线网格 -->
    <section v-for="fam in families" :key="fam.key" class="ez-family">
      <h2>{{ fam.label }}</h2>
      <div class="ez-grid">
        <button
          v-for="c in fam.items"
          :key="c.name"
          class="ez-card"
          :class="{ active: c.name === selected }"
          type="button"
          :title="`演示 ${c.name}`"
          @click="run(c.name)"
        >
          <svg viewBox="0 0 100 120" preserveAspectRatio="none">
            <polyline :points="c.points" />
          </svg>
          <span class="ez-name">{{ c.name }}</span>
        </button>
      </div>
    </section>
  </div>
</template>

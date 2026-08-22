<script setup lang="ts">
import { onMounted, onBeforeUnmount, reactive, ref } from 'vue'

// 特殊键映射（keyCode -> 名称，与旧站一致）
const specialKeys: Record<number, string> = {
  8: 'backspace', 9: 'tab', 13: 'return', 16: 'shift', 17: 'ctrl', 18: 'alt', 19: 'pause',
  20: 'capslock', 27: 'esc', 32: 'space', 33: 'pageup', 34: 'pagedown', 35: 'end', 36: 'home',
  37: 'left', 38: 'up', 39: 'right', 40: 'down', 45: 'insert', 46: 'del',
  96: '0', 97: '1', 98: '2', 99: '3', 100: '4', 101: '5', 102: '6', 103: '7',
  104: '8', 105: '9', 106: '*', 107: '+', 109: '-', 110: '.', 111: '/',
  112: 'f1', 113: 'f2', 114: 'f3', 115: 'f4', 116: 'f5', 117: 'f6', 118: 'f7', 119: 'f8',
  120: 'f9', 121: 'f10', 122: 'f11', 123: 'f12', 144: 'numlock', 145: 'scroll', 188: ',', 190: '.',
  191: '/', 224: 'meta',
}

interface KeyItem {
  id: string
  label: string
}

const baseKeys: KeyItem[] = [
  { id: '_esc', label: 'esc' },
  { id: '_tab', label: 'tab' },
  { id: '_space', label: 'space' },
  { id: '_return', label: 'return' },
  { id: '_backspace', label: 'backspace' },
  { id: '_scroll', label: 'scroll' },
  { id: '_capslock', label: 'capslock' },
  { id: '_numlock', label: 'numlock' },
  { id: '_pause', label: 'pause' },
  { id: '_insert', label: 'insert' },
  { id: '_home', label: 'home' },
  { id: '_del', label: 'del' },
  { id: '_end', label: 'end' },
  { id: '_pageup', label: 'pageup' },
  { id: '_pagedown', label: 'pagedown' },
  { id: '_left', label: '←' },
  { id: '_up', label: '↑' },
  { id: '_right', label: '→' },
  { id: '_down', label: '↓' },
  { id: '_f1', label: 'f1' },
  { id: '_f2', label: 'f2' },
  { id: '_f3', label: 'f3' },
  { id: '_f4', label: 'f4' },
  { id: '_f5', label: 'f5' },
  { id: '_f6', label: 'f6' },
  { id: '_f7', label: 'f7' },
  { id: '_f8', label: 'f8' },
  { id: '_f9', label: 'f9' },
  { id: '_f10', label: 'f10' },
  { id: '_f11', label: 'f11' },
  { id: '_f12', label: 'f12' },
]

const digits: KeyItem[] = '0123456789'.split('').map(n => ({
  id: `_${n}`,
  label: `${n} (${48 + Number(n)})`,
}))

const letters: KeyItem[] = 'abcdefghijklmnopqrstuvwxyz'.split('').map(c => ({
  id: `_${c}`,
  label: `${c} (${c.charCodeAt(0)})`,
}))

const mods = ['Ctrl', 'Shift', 'Alt'] as const

// 组合键：Ctrl/Shift/Alt × 字母
const letterCombos = mods.map(mod => ({
  title: mod,
  items: letters.map(k => ({
    id: `_${mod}_${k.label.slice(0, 1)}`,
    label: `${mod}+${k.label.slice(0, 1)}`,
  })),
}))

// 组合键：Ctrl/Shift/Alt × 特殊键
const specialCombos = mods.map(mod => ({
  title: mod,
  items: baseKeys.map(k => ({
    id: `_${mod}_${k.id.slice(1)}`,
    label: `${mod}+${k.label}`,
  })),
}))

const groups: { title: string; items: KeyItem[] }[] = [
  { title: 'Special Keys', items: baseKeys },
  { title: '0-9 Digits', items: digits },
  { title: 'A-Z Letters', items: letters },
]

// 最近一次按键信息（用于顶部实时显示）
const lastKey = ref('—')
const last = reactive({
  key: '—',
  code: '—',
  keyCode: '—',
  which: '—',
})
const modsState = reactive({ Ctrl: false, Shift: false, Alt: false, Meta: false })

const timers = new Map<string, ReturnType<typeof setTimeout>>()

function highlight(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  el.classList.add('active')
  const old = timers.get(id)
  if (old) clearTimeout(old)
  timers.set(id, setTimeout(() => el.classList.remove('active'), 1000))
}

function onKeydown(e: KeyboardEvent) {
  // 更新顶部实时显示
  lastKey.value = e.key === ' ' ? 'space' : e.key
  last.key = e.key || '—'
  last.code = e.code || '—'
  last.keyCode = String(e.keyCode ?? e.which)
  last.which = String(e.which)
  modsState.Ctrl = e.ctrlKey
  modsState.Shift = e.shiftKey
  modsState.Alt = e.altKey
  modsState.Meta = e.metaKey

  // 匹配并高亮对应按键格
  const special = specialKeys[e.which]
  const keyName = special || String.fromCharCode(e.keyCode).toLowerCase()
  let modif = ''
  if (e.ctrlKey || e.metaKey) modif += 'Ctrl_'
  if (e.shiftKey) modif += 'Shift_'
  if (e.altKey) modif += 'Alt_'
  highlight('_' + modif + keyName)

  // 保留 Ctrl+C 的复制行为，其余按键阻止默认（避免页面滚动等）
  if (!(keyName === 'c' && e.ctrlKey)) {
    e.preventDefault()
    e.stopPropagation()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown, true)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown, true)
  timers.forEach(t => clearTimeout(t))
  timers.clear()
})
</script>

<template>
  <div class="tool-app keycode-app">
    <!-- 实时按键显示 -->
    <div class="kc-hero">
      <div class="kc-hero-main">
        <div class="kc-key-big">{{ lastKey }}</div>
        <p class="kc-prompt">按下任意键实时查看 key / keyCode / code</p>
      </div>
      <div class="kc-details">
        <div class="kc-detail"><span>key</span><b>{{ last.key }}</b></div>
        <div class="kc-detail"><span>code</span><b>{{ last.code }}</b></div>
        <div class="kc-detail"><span>keyCode</span><b>{{ last.keyCode }}</b></div>
        <div class="kc-detail"><span>which</span><b>{{ last.which }}</b></div>
      </div>
      <div class="kc-mods">
        <span
          v-for="(m, name) in modsState"
          :key="name"
          class="kc-mod"
          :class="{ on: m }"
        >{{ name }}</span>
      </div>
    </div>

    <!-- 按键网格 -->
    <div v-for="g in groups" :key="g.title" class="kc-group">
      <h2>{{ g.title }}</h2>
      <div class="kc-grid">
        <span v-for="k in g.items" :key="k.id" :id="k.id" class="kc-key">{{ k.label }}</span>
      </div>
    </div>

    <!-- 组合键：字母 -->
    <div class="kc-group">
      <h2>Modifier + Letters</h2>
      <div v-for="g in letterCombos" :key="'l' + g.title" class="kc-combo">
        <h3>{{ g.title }}</h3>
        <div class="kc-grid">
          <span v-for="k in g.items" :key="k.id" :id="k.id" class="kc-key kc-key-sm">{{ k.label }}</span>
        </div>
      </div>
    </div>

    <!-- 组合键：特殊键 -->
    <div class="kc-group">
      <h2>Modifier + Special Keys</h2>
      <div v-for="g in specialCombos" :key="'s' + g.title" class="kc-combo">
        <h3>{{ g.title }}</h3>
        <div class="kc-grid">
          <span v-for="k in g.items" :key="k.id" :id="k.id" class="kc-key kc-key-sm">{{ k.label }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { loadScripts } from './scriptLoader'

const ready = ref(false)
const loading = ref(true)
const error = ref('')
const code = ref('')
const tabsize = ref('2')

declare global {
  interface Window {
    pack_js: (base64: number) => void
    unpack: () => void
    do_js_beautify: () => boolean
    Empty: () => void
  }
}

async function init() {
  try {
    // jspacker.js 内含 js_beautify / Packer / reformat；htmlformat.js 提供 style_html
    await loadScripts([
      '/assets/javascripts/tools/jspacker.js',
      '/assets/javascripts/tools/htmlformat.js',
    ])
    ready.value = true
  } catch {
    error.value = '脚本加载失败，请刷新页面重试。'
  } finally {
    loading.value = false
  }
}

onMounted(init)

function sync() {
  ;(document.getElementById('pcontent') as HTMLTextAreaElement).value = code.value
}

function run(fn: () => void) {
  if (!ready.value) return
  sync()
  fn()
  code.value = (document.getElementById('pcontent') as HTMLTextAreaElement).value
}

function format() {
  run(() => window.do_js_beautify())
}
function pack(mode: number) {
  run(() => window.pack_js(mode))
}
function unpack() {
  run(() => window.unpack())
}
function clearAll() {
  code.value = ''
}
</script>

<template>
  <div class="tool-app">
    <h2>贴入Javascript/HTML代码：</h2>
    <textarea id="pcontent" v-model="code" class="tool-textarea tool-textarea-lg" placeholder="粘贴 JavaScript 或 HTML 代码…"></textarea>
    <div class="tool-actions">
      <label class="tool-label">
        缩进
        <select id="tabsize" v-model="tabsize" :disabled="!ready">
          <option value="1">制表符缩进</option>
          <option value="2">2个空格缩进</option>
          <option value="4">4个空格缩进</option>
          <option value="8">8个空格缩进</option>
        </select>
      </label>
      <button class="tool-primary" :disabled="!ready" @click="format">格式化</button>
      <button :disabled="!ready" @click="pack(0)">普通压缩</button>
      <button :disabled="!ready" @click="pack(1)">加密压缩</button>
      <button :disabled="!ready" @click="unpack">解压</button>
      <button @click="clearAll">清空</button>
    </div>
    <p v-if="loading" class="tool-tip">脚本加载中…</p>
    <p v-if="error" class="tool-tip tool-error">{{ error }}</p>
  </div>
</template>

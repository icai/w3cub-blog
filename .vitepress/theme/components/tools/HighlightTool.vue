<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { loadScripts } from './scriptLoader'

const ready = ref(false)
const loading = ref(true)
const error = ref('')
const code = ref('')
const getcode = ref('')

declare global {
  interface Window {
    doHighlight: (type: string) => void
  }
}

async function init() {
  try {
    await loadScripts([
      '/assets/javascripts/tools/highlight/codemirror.js',
      '/assets/javascripts/tools/highlight/runmode.js',
      '/assets/javascripts/tools/highlight/htmlmixed.js',
      '/assets/javascripts/tools/highlight/css.js',
      '/assets/javascripts/tools/highlight/javascript.js',
      '/assets/javascripts/tools/highlight/xml.js',
      '/assets/javascripts/tools/highlight/php.js',
      '/assets/javascripts/tools/highlight/clike.js',
    ])
    ready.value = true
  } catch {
    error.value = '代码高亮脚本加载失败，请刷新页面重试。'
  } finally {
    loading.value = false
  }
}

onMounted(init)

function doHighlight(type: string) {
  if (!ready.value) return
  ;(document.getElementById('code') as HTMLTextAreaElement).value = code.value
  window.doHighlight(type)
  getcode.value = (document.getElementById('getcode') as HTMLTextAreaElement).value
}
</script>

<template>
  <div class="tool-app">
    <h2>贴入要高亮代码：</h2>
    <textarea id="code" v-model="code" class="tool-textarea" placeholder="粘贴 HTML / CSS / JS / XML / PHP 代码…"></textarea>
    <div class="tool-actions">
      <button class="tool-primary" :disabled="!ready" @click="doHighlight('text/html')">HTML</button>
      <button :disabled="!ready" @click="doHighlight('text/css')">CSS</button>
      <button :disabled="!ready" @click="doHighlight('text/javascript')">Javascript</button>
      <button :disabled="!ready" @click="doHighlight('application/xml')">XML</button>
      <button :disabled="!ready" @click="doHighlight('application/x-httpd-php')">PHP</button>
    </div>
    <h2>复制以下代码到编辑器（html模式）：</h2>
    <textarea id="getcode" v-model="getcode" class="tool-textarea tool-textarea-sm" placeholder="高亮后的 HTML 代码将显示在这里" readonly></textarea>
    <h2>高亮预览：</h2>
    <pre id="output" class="tool-output tool-highlight-preview"></pre>
    <p v-if="loading" class="tool-tip">脚本加载中…</p>
    <p v-if="error" class="tool-tip tool-error">{{ error }}</p>
  </div>
</template>

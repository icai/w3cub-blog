<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { loadScript } from './scriptLoader'

const ready = ref(false)
const content = ref('')
const result = ref('')
const loading = ref(true)
const error = ref('')

declare global {
  interface Window {
    trans: () => void
    copy: (obj: string) => void
    remove: () => void
  }
}

async function init() {
  try {
    await loadScript('/assets/javascripts/tools/pinyin.js')
    ready.value = true
  } catch {
    error.value = '拼音字典加载失败，请刷新页面重试。'
  } finally {
    loading.value = false
  }
}

onMounted(init)

function onTrans() {
  if (!ready.value) return
  content.value = (document.getElementById('contentPY') as HTMLTextAreaElement).value
  window.trans()
  result.value = (document.getElementById('result') as HTMLTextAreaElement).value
}

function onCopy() {
  if (!ready.value) return
  window.copy('result')
}

function onRemove() {
  if (!ready.value) return
  window.remove()
  result.value = ''
}

function onClearInput() {
  content.value = ''
  result.value = ''
}
</script>

<template>
  <div class="tool-app">
    <h2>贴入要转换成拼音的文字:</h2>
    <textarea id="contentPY" v-model="content" class="tool-textarea" placeholder="请输入中文文字…"></textarea>
    <div class="tool-actions">
      <button class="tool-primary" :disabled="!ready" @click="onTrans">查拼音</button>
      <button :disabled="!ready" @click="onCopy">复制</button>
      <button :disabled="!ready" @click="onRemove">清空结果</button>
      <button @click="onClearInput">清空输入</button>
    </div>
    <p v-if="loading" class="tool-tip">拼音字典加载中…</p>
    <p v-if="error" class="tool-tip tool-error">{{ error }}</p>
    <h2>相应的拼音:</h2>
    <textarea id="result" v-model="result" class="tool-textarea" placeholder="转换结果将显示在这里" readonly></textarea>
  </div>
</template>

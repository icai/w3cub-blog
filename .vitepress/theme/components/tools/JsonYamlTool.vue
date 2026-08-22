<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { loadScript } from './scriptLoader'

const ready = ref(false)
const loading = ref(true)
const error = ref('')
const jsonCode = ref('')
const yamlCode = ref('')

declare global {
  interface Window {
    YAML?: {
      stringify: (input: unknown, inline?: number, spaces?: number) => string
      parse: (input: string) => unknown
    }
  }
}

async function init() {
  try {
    await loadScript('/assets/javascripts/tools/yaml2json.js')
    ready.value = true
  } catch {
    error.value = 'YAML 解析脚本加载失败，请刷新页面重试。'
  } finally {
    loading.value = false
  }
}

onMounted(init)

function toYaml() {
  if (!ready.value) return
  try {
    const data = JSON.parse(jsonCode.value)
    yamlCode.value = window.YAML!.stringify(data)
  } catch {
    yamlCode.value = 'convert Error, check your data please.'
  }
}

function toJson() {
  if (!ready.value) return
  try {
    const data = window.YAML!.parse(yamlCode.value)
    jsonCode.value = JSON.stringify(data, null, '  ')
  } catch {
    jsonCode.value = 'convert Error, check your data please.'
  }
}
</script>

<template>
  <div class="tool-app">
    <p class="tool-tip">贴入要转换代码</p>
    <h2>Json代码:</h2>
    <textarea id="json" v-model="jsonCode" class="tool-textarea" placeholder='{"key": "value"}'></textarea>
    <div class="tool-actions">
      <button class="tool-primary" :disabled="!ready" @click="toYaml">Json转Yaml ↓</button>
      <button :disabled="!ready" @click="toJson">Yaml转Json ↑</button>
    </div>
    <h2>Yaml代码:</h2>
    <textarea id="yaml" v-model="yamlCode" class="tool-textarea" placeholder="key: value"></textarea>
    <p v-if="loading" class="tool-tip">脚本加载中…</p>
    <p v-if="error" class="tool-tip tool-error">{{ error }}</p>
  </div>
</template>

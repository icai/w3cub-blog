<script setup lang="ts">
import { ref } from 'vue'
import { hanziToPinyin } from '../../../../plugins/pinyin'

const content = ref('')
const result = ref('')

function onTrans() {
  result.value = hanziToPinyin(content.value, { toneType: 'symbol' })
}

async function onCopy() {
  if (!result.value) return
  try {
    await navigator.clipboard.writeText(result.value)
    alert('复制成功。')
  } catch {
    // 忽略剪贴板权限异常
  }
}

function onRemove() {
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
      <button class="tool-primary" @click="onTrans">查拼音</button>
      <button @click="onCopy">复制</button>
      <button @click="onRemove">清空结果</button>
      <button @click="onClearInput">清空输入</button>
    </div>
    <h2>相应的拼音:</h2>
    <textarea id="result" v-model="result" class="tool-textarea" placeholder="转换结果将显示在这里" readonly></textarea>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const code = ref('')
const result = ref('')

// 与原 csspacker.js 一致
function formatCss(s: string): string {
  s = s.replace(/\s*([{}\:;,])\s*/g, '$1')
  s = s.replace(/;\s*;/g, ';')
  s = s.replace(/,[\s.#\d]*{/g, '{')
  s = s.replace(/([^\s])\{([^\s])/g, '$1 {\n\t$2')
  s = s.replace(/([^\s])\}([^\n]*)/g, '$1\n}\n$2')
  s = s.replace(/([^\s]);([^\s}])/g, '$1;\n\t$2')
  return s
}

function packCss(s: string): string {
  s = s.replace(/\/\*(.|\n)*?\*\//g, '')
  s = s.replace(/\s*([{}\:;,])\s*/g, '$1')
  s = s.replace(/,[\s.#\d]*{/g, '{')
  s = s.replace(/;\s*;/g, ';')
  s = s.replace(/;\s*}/g, '}')
  s = s.replace(/^\s*(\S+(\s+\S+)*)\s*$/, '$1')
  return s
}

function packNorCss(s: string): string {
  s = s.replace(/\/\*(.|\n)*?\*\//g, '')
  s = s.replace(/\s*([{}\:;,])\s*/g, '$1')
  s = s.replace(/,[\s.#\d]*{/g, '{')
  s = s.replace(/;\s*;/g, ';')
  s = s.replace(/;\s*}/g, '}')
  s = s.replace(/([^\s])\{([^\s])/g, '$1{$2')
  s = s.replace(/([^\s])\}([^\n]s*)/g, '$1}\n$2')
  return s
}

function run(mode: 'pack' | 'packNor' | 'format') {
  const input = code.value
  if (mode === 'pack') result.value = packCss(input)
  else if (mode === 'packNor') result.value = packNorCss(input)
  else result.value = formatCss(input)
}
</script>

<template>
  <div class="tool-app">
    <h2>贴入要格式化或压缩的CSS代码：</h2>
    <textarea id="code" v-model="code" class="tool-textarea" placeholder="粘贴 CSS 代码…"></textarea>
    <div class="tool-actions">
      <button class="tool-primary" @click="run('pack')">高级压缩</button>
      <button @click="run('packNor')">普通压缩</button>
      <button @click="run('format')">格式化</button>
    </div>
    <h2>转换后的CSS代码：</h2>
    <textarea id="packer" v-model="result" class="tool-textarea" placeholder="转换结果将显示在这里" readonly></textarea>
  </div>
</template>

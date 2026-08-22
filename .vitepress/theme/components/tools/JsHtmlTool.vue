<script setup lang="ts">
import { ref } from 'vue'

const code = ref('')
const result = ref('')

function rechange() {
  result.value = code.value
    .replace(/document\.writeln\("/g, '')
    .replace(/"\);/g, '')
    .replace(/\\"/g, '"')
    .replace(/\\'/g, "'")
    .replace(/\\\//g, '/')
    .replace(/\\\\/g, '\\')
}
</script>

<template>
  <div class="tool-app">
    <h2>贴入要转换的Javascript代码:</h2>
    <textarea id="code" v-model="code" class="tool-textarea" placeholder="document.writeln(&quot;...&quot;);" @input="rechange"></textarea>
    <h2>相应的HTML代码:</h2>
    <textarea id="result" v-model="result" class="tool-textarea" placeholder="转换结果将实时显示在这里" readonly></textarea>
  </div>
</template>

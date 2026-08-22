<script setup lang="ts">
import { ref } from 'vue'

const input = ref('')
const output = ref('')

type Lang = 'javascript' | 'asp' | 'php' | 'jsp' | 'perl' | 'vbnet' | 'sws'

// 与原 htmlcodecov.js 一致：prefix + 每行转义内容按 join 连接 + suffix
const RULES: Record<Lang, { prefix: string; join: string; suffix: string }> = {
  javascript: { prefix: 'document.writeln("', join: '");\ndocument.writeln("', suffix: '");' },
  asp: { prefix: '<%\nResponse.Write "', join: '"\nResponse.Write "', suffix: '"\n%>' },
  php: { prefix: '<?php\necho "', join: '\\n";\necho "', suffix: '\\n";\n?>' },
  jsp: { prefix: '<%\nout.println("', join: '");\nout.println("', suffix: '");\n%>' },
  perl: { prefix: 'print "', join: '\\n";\nprint "', suffix: '\\n";' },
  vbnet: { prefix: '<%\nResponse.Write ("', join: '");\nResponse.Write ("', suffix: '");\n%>' },
  sws: { prefix: 'STRING "', join: '"\nSTRING "', suffix: '"' },
}

const EMPTY: Record<Lang, string> = {
  javascript: '',
  asp: '<%\n%>',
  php: '<?php\n?>',
  jsp: '<%\n%>',
  perl: 'print ""',
  vbnet: '<%\n%>',
  sws: 'STRING ""',
}

function esc(s: string): string {
  return s
    .replace(/\\/g, '\\\\')
    .replace(/\\/g, '\\/')
    .replace(/'/g, "\\'")
    .replace(/"/g, '\\"')
}

function convert(lang: Lang) {
  const raw = input.value
  if (!raw) {
    output.value = EMPTY[lang]
    return
  }
  const r = RULES[lang]
  const lines = esc(raw).split('\n')
  output.value = r.prefix + lines.join(r.join) + r.suffix
}
</script>

<template>
  <div class="tool-app">
    <h2>贴入要转换的HTML代码：</h2>
    <textarea id="textarea_content" v-model="input" class="tool-textarea" placeholder="粘贴 HTML 代码…"></textarea>
    <div class="tool-actions">
      <button class="tool-primary" @click="convert('javascript')">转为JavaScript</button>
      <button @click="convert('php')">转为PHP</button>
      <button @click="convert('jsp')">转为JSP</button>
      <button @click="convert('asp')">转为ASP</button>
      <button @click="convert('perl')">转为Perl</button>
      <button @click="convert('sws')">转为Sws</button>
      <button @click="convert('vbnet')">转为Vb.net</button>
    </div>
    <h2>转换结果：</h2>
    <textarea id="textarea_result" v-model="output" class="tool-textarea" placeholder="转换结果将显示在这里" readonly></textarea>
  </div>
</template>

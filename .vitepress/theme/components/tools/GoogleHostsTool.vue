<script setup lang="ts">
import { onMounted, ref } from 'vue'

const HOSTS_URL =
  'https://raw.githubusercontent.com/googlehosts/hosts/master/hosts-files/hosts'
const STORAGE_KEY = '_yhost'

const code = ref('loading')
const ycode = ref('')
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  // 从 localStorage 读取自定义 hosts
  try {
    const cached = JSON.parse(localStorage.getItem(STORAGE_KEY) || '""')
    ycode.value = typeof cached === 'string' ? cached : ''
  } catch {
    ycode.value = ''
  }

  try {
    const res = await fetch(HOSTS_URL)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.text()
    code.value = ycode.value ? `${ycode.value}\n\n${data}` : data
  } catch {
    code.value = 'Failure, refresh page please.'
    error.value = '获取 hosts 失败，请检查网络后刷新页面。'
  } finally {
    loading.value = false
  }
})

function onCustomChange() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ycode.value))
  } catch {
    /* ignore */
  }
}
</script>

<template>
  <div class="tool-app">
    <h2>Google Hosts</h2>
    <textarea id="code" v-model="code" class="tool-textarea" rows="18" readonly></textarea>

    <h2>Your customize（修改后会自动保存到本地）:</h2>
    <textarea id="ycode" v-model="ycode" class="tool-textarea" rows="3" placeholder="localStorage in your browser native" @change="onCustomChange"></textarea>
    <p v-if="loading" class="tool-tip">正在从网络获取 hosts…</p>
    <p v-if="error" class="tool-tip tool-error">{{ error }}</p>

    <h3>How to change hosts?</h3>
    <h4>windows:</h4>
    <pre><code>notepad %windir%\system32\drivers\etc\hosts</code></pre>
    <h4>ubuntu:</h4>
    <pre><code>sudo gedit /etc/hosts
sudo /etc/init.d/networking restart</code></pre>
  </div>
</template>

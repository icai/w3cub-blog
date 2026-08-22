<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  ArrowLeftRight,
  BookOpen,
  Braces,
  Code,
  Code2,
  FileCode,
  GitFork,
  Globe,
  Heading,
  Keyboard,
  Languages,
  Play,
  Search,
  Table,
  Type,
  Wrench,
} from '@lucide/vue'
import type { Component } from 'vue'
import { tools, groupTools } from '../data/tools'
import type { ToolItem } from '../data/tools'

// 旧 FontAwesome 图标名 -> Lucide 组件映射
const ICONS: Record<string, Component> = {
  'keyboard-o': Keyboard, // KeyCode 对照表
  paragraph: Languages, // 中文转拼音
  'file-code-o': FileCode, // HTTP Content Type
  code: Code, // JS 加密/压缩
  exchange: ArrowLeftRight, // Json/Yaml 转换
  anchor: Braces, // JS 转 HTML
  css3: BookOpen, // jQuery 手册
  umbrella: Table, // HTTP 状态码对照表
  sitemap: GitFork, // HTML 代码转换
  font: Type, // HTML 特殊符号
  header: Heading, // 在线代码高亮
  globe: Globe, // Google Hosts
  dedent: Code2, // CSS 压缩/格式化
  play: Play, // Easing 速查表
}

// 工具简述（补充信息，仅首页展示用）
const DESCRIPTIONS: Record<string, string> = {
  keycode: '实时检测键盘按键码（keyCode），覆盖特殊键、数字、字母与组合键',
  pinyin: '将中文汉字转换为带声调或不带声调的拼音',
  mimetype: '常见文件扩展名对应的 HTTP Content-Type 对照速查',
  jspacker: 'JS 代码格式化、普通压缩与加密压缩、解压还原',
  jsonyamlconvert: 'JSON 与 YAML 双向转换，粘贴即转',
  'js-html': '将 document.write 形式的 JS 代码还原为 HTML 片段',
  jquery: 'jQuery API 中文速查手册，覆盖选择器、事件、AJAX 等',
  httpcode: 'HTTP 状态码分类与含义对照速查表',
  htmlcodegov: 'HTML 代码一键转换为 JS / PHP / JSP / ASP 等语言',
  htmlchar: 'HTML 特殊符号与实体编码对照表（命名实体、十进制）',
  highlight: '在线代码高亮，支持 HTML / CSS / JS / XML / PHP',
  googlehosts: '自动获取 Google Hosts 并支持本地自定义追加',
  csspacker: 'CSS 代码高级压缩、普通压缩与格式化',
  easing: 'jQuery Easing 缓动函数曲线速查',
}

const keyword = ref('')
const groups = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  if (!q) return groupTools()
  const matched = tools.filter(
    (t) =>
      t.title.toLowerCase().includes(q) ||
      t.name.toLowerCase().includes(q) ||
      (DESCRIPTIONS[t.name] ?? '').toLowerCase().includes(q)
  )
  const map = new Map<string, ToolItem[]>()
  for (const t of matched) {
    if (!t.category) continue
    if (!map.has(t.category)) map.set(t.category, [])
    map.get(t.category)!.push(t)
  }
  return [...map.entries()]
    .map(([name, items]) => ({ name, items }))
    .sort((a, b) => a.name.localeCompare(b.name, 'zh'))
})
</script>

<template>
  <article class="post">
    <div class="entry-content">
      <h1 class="title">
        <Wrench />
        前端工具箱
      </h1>

      <div class="toolbox">
        <!-- 搜索框 -->
        <div class="tool-search">
          <Search :size="16" />
          <input
            v-model="keyword"
            type="search"
            placeholder="搜索工具，如「压缩」「拼音」「状态码」…"
            aria-label="搜索工具"
          />
        </div>

        <p v-if="keyword && !groups.length" class="tool-empty">没有找到匹配的工具，换个关键词试试。</p>

        <div v-for="g in groups" :key="g.name" class="tool-group">
          <h2 class="tool-group-title">{{ g.name }}</h2>
          <ul class="tool-grid">
            <li v-for="t in g.items" :key="t.url">
              <a class="tool-card" :href="t.url">
                <span class="tool-icon">
                  <component :is="ICONS[t.icon]" v-if="ICONS[t.icon]" />
                </span>
                <span class="tool-body">
                  <span class="tool-name">{{ t.title }}</span>
                  <span v-if="DESCRIPTIONS[t.name]" class="tool-desc">{{ DESCRIPTIONS[t.name] }}</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </article>
</template>

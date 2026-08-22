<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vitepress'
import { Share2, X } from '@lucide/vue'
import posts from 'virtual:w3cub:posts'
import site from 'virtual:w3cub:site'
import type { W3cubPost } from '../../../plugins/w3cub-blog'

const route = useRoute()

const post = computed<W3cubPost | undefined>(() =>
  posts.find((p: W3cubPost) => p.route === route.path)
)

// 仅单篇文章页显示分享按钮
const enabled = computed(() => !!post.value)

const shareUrl = computed(() => encodeURIComponent(post.value?.url ?? window.location.href))
const shareTitle = computed(() => encodeURIComponent(post.value?.title ?? document.title))

interface ShareItem {
  key: string
  label: string
  href?: string
  qr?: boolean
}

const buttons = computed<ShareItem[]>(() => {
  const s = site.share
  const items: ShareItem[] = []
  if (s.weibo) {
    items.push({
      key: 'weibo',
      label: '微博',
      href: `http://service.weibo.com/share/share.php?url=${shareUrl.value}&title=${shareTitle.value}`,
    })
  }
  if (s.qzone) {
    items.push({
      key: 'qzone',
      label: 'QQ空间',
      href: `https://sns.qzone.qq.com/cgi-bin/qzshare/cgi_qzshare_onekey?url=${shareUrl.value}&title=${shareTitle.value}`,
    })
  }
  if (s.wechat) items.push({ key: 'wechat', label: '微信', qr: true })
  if (s.facebook) {
    items.push({
      key: 'facebook',
      label: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl.value}`,
    })
  }
  if (s.twitter) {
    items.push({
      key: 'twitter',
      label: 'Twitter',
      href: `https://twitter.com/intent/tweet?url=${shareUrl.value}&text=${shareTitle.value}`,
    })
  }
  if (s.reddit) {
    items.push({
      key: 'reddit',
      label: 'Reddit',
      href: `https://www.reddit.com/submit?url=${shareUrl.value}&title=${shareTitle.value}`,
    })
  }
  if (s.linkedin) {
    items.push({
      key: 'linkedin',
      label: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl.value}`,
    })
  }
  if (s.telegram) {
    items.push({
      key: 'telegram',
      label: 'Telegram',
      href: `https://t.me/share/url?url=${shareUrl.value}&text=${shareTitle.value}`,
    })
  }
  if (s.pinterest) {
    items.push({
      key: 'pinterest',
      label: 'Pinterest',
      href: `https://pinterest.com/pin/create/button/?url=${shareUrl.value}&description=${shareTitle.value}`,
    })
  }
  if (s.email) {
    items.push({
      key: 'email',
      label: 'Email',
      href: `mailto:?subject=${shareTitle.value}&body=${shareUrl.value}`,
    })
  }
  return items
})

// 微信分享：展示二维码弹层（用公共二维码 API 生成）
const wechatOpen = ref(false)
const qrSrc = computed(() => {
  const data = post.value?.url ?? window.location.href
  return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=8&data=${encodeURIComponent(data)}`
})

function openShare(item: ShareItem) {
  if (item.qr) {
    wechatOpen.value = true
    return
  }
  window.open(item.href, '_blank', 'noopener,noreferrer,width=720,height=520')
}
</script>

<template>
  <div v-if="enabled && buttons.length" class="share-buttons">
    <span class="share-label"><Share2 /> Share</span>
    <button
      v-for="item in buttons"
      :key="item.key"
      type="button"
      class="share-btn"
      :class="`share-${item.key}`"
      @click="openShare(item)"
    >
      {{ item.label }}
    </button>

    <!-- 微信二维码弹层 -->
    <div v-if="wechatOpen" class="share-modal" @click.self="wechatOpen = false">
      <div class="share-modal-card">
        <button type="button" class="share-modal-close" aria-label="Close" @click="wechatOpen = false">
          <X />
        </button>
        <p>打开微信扫一扫，分享到朋友圈</p>
        <img :src="qrSrc" alt="WeChat QR code" width="200" height="200" />
      </div>
    </div>
  </div>
</template>

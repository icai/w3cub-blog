// 动态加载公共静态 JS 资源（/assets/javascripts/tools/*.js）
// 仅客户端执行（onMounted），SSR/构建期不会运行。
const loaded = new Set<string>()
const pending = new Map<string, Promise<void>>()

export function loadScript(src: string): Promise<void> {
  if (loaded.has(src)) return Promise.resolve()
  const existing = pending.get(src)
  if (existing) return existing
  const p = new Promise<void>((resolve, reject) => {
    const s = document.createElement('script')
    s.src = src
    s.async = true
    s.onload = () => {
      loaded.add(src)
      resolve()
    }
    s.onerror = () => reject(new Error(`Failed to load ${src}`))
    document.head.appendChild(s)
  })
  pending.set(src, p)
  return p
}

export function loadScripts(srcs: string[]): Promise<void> {
  return Promise.all(srcs.map(loadScript)).then(() => undefined)
}

// 读取元素 value（兼容旧工具脚本通过 getElementById 读写）
export function getVal(id: string): string {
  return (document.getElementById(id) as HTMLTextAreaElement | null)?.value ?? ''
}

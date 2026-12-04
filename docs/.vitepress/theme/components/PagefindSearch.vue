<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface PagefindResultItem {
  id: string
  data: () => Promise<{
    url: string
    excerpt: string
    meta: { title?: string }
  }>
}

interface SearchHit {
  url: string
  title: string
  excerpt: string
}

const query = ref('')
const results = ref<SearchHit[]>([])
const loading = ref(false)
const pagefindReady = ref(false)
const devNotice = ref(false)
let pfInstance: { search: (q: string) => Promise<{ results: PagefindResultItem[] }> } | null = null

onMounted(async () => {
  try {
    const pfUrl = '/pagefind/pagefind.js'
    const mod = await import(/* @vite-ignore */ pfUrl)
    await mod.init?.()
    pfInstance = mod
    pagefindReady.value = true

    const params = new URLSearchParams(window.location.search)
    const initialQ = params.get('q')
    if (initialQ) {
      query.value = initialQ
      await runSearch()
    }
  } catch {
    devNotice.value = true
  }
})

async function runSearch() {
  const q = query.value.trim()
  if (!q) {
    results.value = []
    return
  }
  if (!pfInstance) return
  loading.value = true
  try {
    const res = await pfInstance.search(q)
    const loaded = await Promise.all(
      res.results.slice(0, 20).map(async (item) => {
        const d = await item.data()
        return {
          url: d.url,
          title: d.meta?.title || d.url,
          excerpt: d.excerpt
        }
      })
    )
    results.value = loaded
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="vf-card vf-search-box">
    <div class="vf-search-input-row">
      <input
        v-model="query"
        type="search"
        placeholder="输入关键词搜索：例如 光速云、Clash Verge Rev、IEPL、免费 VPN、节点超时..."
        aria-label="全站全文搜索"
        @input="runSearch"
        @keydown.enter="runSearch"
      />
      <button type="button" class="vf-btn-primary" @click="runSearch">搜索</button>
    </div>

    <div v-if="devNotice" class="vf-search-notice">
      <strong>提示：</strong>Pagefind 全文索引在静态构建（<code>npm run build</code>）后生成。当前若处于 <code>vitepress dev</code> 开发预览模式，请先执行构建并使用 <code>npm run preview</code> 体验完整全文检索。
    </div>

    <div v-if="loading" class="vf-search-status">正在检索全站索引...</div>

    <div v-else-if="query.trim() && results.length === 0 && pagefindReady" class="vf-search-empty">
      未找到与“<strong>{{ query }}</strong>”相关的页面。建议尝试更简短的关键词，如“光速云”、“VLESS”、“Clash”、“免费 VPN”。
    </div>

    <ul v-else-if="results.length > 0" class="vf-search-results">
      <li v-for="hit in results" :key="hit.url" class="vf-search-item">
        <a :href="hit.url" class="vf-search-title">{{ hit.title }}</a>
        <div class="vf-search-url">{{ hit.url }}</div>
        <p class="vf-search-excerpt" v-html="hit.excerpt" />
      </li>
    </ul>
  </div>
</template>

<style scoped>
.vf-search-input-row {
  display: flex;
  gap: 0.6rem;
}
.vf-search-input-row input {
  flex: 1;
  padding: 0.65rem 0.9rem;
  border: 1px solid var(--vf-border);
  border-radius: 8px;
  font-size: 0.95rem;
  background: var(--vf-bg);
  color: var(--vf-text);
}
.vf-search-input-row input:focus {
  outline: 2px solid var(--vf-blue);
  border-color: var(--vf-blue);
}
.vf-btn-primary {
  padding: 0.65rem 1.25rem;
  background: var(--vf-blue);
  color: #fff;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}
.vf-btn-primary:hover {
  background: var(--vf-blue-hover);
}
.vf-search-notice, .vf-search-status, .vf-search-empty {
  margin-top: 1rem;
  padding: 0.85rem 1rem;
  border-radius: 8px;
  background: var(--vf-bg-soft);
  border: 1px solid var(--vf-border);
  font-size: 0.9rem;
  color: var(--vf-text-muted);
}
.vf-search-results {
  list-style: none;
  padding: 0;
  margin: 1.25rem 0 0;
  display: grid;
  gap: 0.85rem;
}
.vf-search-item {
  padding: 0.9rem 1rem;
  border: 1px solid var(--vf-border);
  border-radius: 8px;
  background: var(--vf-bg);
}
.vf-search-title {
  font-weight: 600;
  font-size: 1rem;
  color: var(--vf-blue);
  text-decoration: none;
}
.vf-search-url {
  font-size: 0.78rem;
  color: var(--vf-text-muted);
  margin: 0.15rem 0 0.4rem;
}
.vf-search-excerpt {
  font-size: 0.88rem;
  color: var(--vf-text);
  margin: 0;
}
</style>

<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useData, useRoute } from 'vitepress'
import { computed, ref, onMounted, onUnmounted } from 'vue'

const { Layout } = DefaultTheme
const { page, frontmatter } = useData()
const route = useRoute()

const readingProgress = ref(0)
function updateProgress() {
  if (typeof window === 'undefined') return
  const doc = document.documentElement
  const scrollTop = window.scrollY || doc.scrollTop
  const scrollHeight = doc.scrollHeight - doc.clientHeight
  readingProgress.value = scrollHeight > 0 ? Math.min(100, Math.round((scrollTop / scrollHeight) * 100)) : 0
}
onMounted(() => {
  updateProgress()
  window.addEventListener('scroll', updateProgress, { passive: true })
})
onUnmounted(() => {
  if (typeof window !== 'undefined') window.removeEventListener('scroll', updateProgress)
})

const sectionLabels: Record<string, string> = {
  'free-vpn': '免费 VPN',
  airport: '机场推荐',
  brands: '品牌数据库',
  reviews: '深度评测',
  comparisons: '横向对比',
  pricing: '价格比较',
  clients: '客户端',
  tutorials: '配置教程',
  troubleshooting: '故障诊断',
  knowledge: '网络知识',
  network: '网络协议',
  reports: '网络性能实验室',
  risk: '风险情报',
  tools: '测试与工具',
  about: '关于与声明'
}

const breadcrumbs = computed(() => {
  const path = route.path.replace(/\.html$/, '').replace(/\/$/, '')
  const parts = path.split('/').filter(Boolean)
  const items = [{ label: '首页', href: '/' }]
  if (parts.length === 0) return items

  const first = parts[0]
  if (sectionLabels[first]) {
    items.push({ label: sectionLabels[first], href: `/${first}/` })
  }
  if (parts.length > 1 && parts[1] !== 'index') {
    items.push({
      label: frontmatter.value.title || page.value.title || parts[1],
      href: route.path
    })
  }
  return items
})

const showDocMeta = computed(() => {
  return frontmatter.value.layout !== 'home' && !route.path.endsWith('/404.html')
})

const showAffiliateNote = computed(() => {
  const p = route.path
  return (
    p.startsWith('/brands/') ||
    p.startsWith('/reviews/') ||
    p.startsWith('/airport/') ||
    p.startsWith('/pricing/') ||
    p.startsWith('/comparisons/')
  )
})
</script>

<template>
  <Layout>
    <template #nav-bar-content-after>
      <a href="/tools/search.html" class="vf-nav-search-btn" aria-label="全站搜索">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <span>搜索</span>
      </a>
    </template>

    <template #doc-before>
      <div v-if="showDocMeta" class="vf-reading-progress-wrap" aria-hidden="true">
        <div class="vf-reading-progress-bar" :style="{ width: readingProgress + '%' }" />
      </div>
      <div v-if="showDocMeta" class="vf-doc-header" data-pagefind-ignore>
        <nav class="vf-breadcrumb" aria-label="面包屑导航">
          <template v-for="(item, i) in breadcrumbs" :key="item.href">
            <span v-if="i > 0" aria-hidden="true">/</span>
            <a v-if="i < breadcrumbs.length - 1" :href="item.href">{{ item.label }}</a>
            <span v-else aria-current="page">{{ item.label }}</span>
          </template>
        </nav>

        <div class="vf-meta-strip">
          <span v-if="frontmatter.category" class="vf-badge vf-badge-blue">{{ frontmatter.category }}</span>
          <span class="vf-meta-date">核实日期：{{ frontmatter.updated || frontmatter.date || '2026-12-03' }}</span>
          <span class="vf-meta-source">来源规范：基于公开资料与用户核实档案</span>
        </div>

        <div v-if="showAffiliateNote" class="vf-disclosure-bar">
          <strong>商业透明度说明：</strong>本页面可能包含商业推广链接（含 <code>rel="nofollow sponsored noopener"</code>）。通过推广链接注册或购买可能为本站带来佣金，但商业合作与推广排序不等于独立实测性能排名。
        </div>
      </div>
    </template>

    <template #layout-bottom>
      <footer class="vf-footer">
        <div class="vf-footer-inner">
          <div class="vf-footer-brand">
            <div class="vf-footer-title">VPN免费 · vpnfree.biz</div>
            <p class="vf-footer-desc">
              中文 VPN、机场代理、网络协议、第三方客户端教程与数据透明评测平台。所有未获原始实测证据的数据均明确标注来源与“待核实”边界。
            </p>
            <p class="vf-footer-contact">
              Telegram 联系与纠错：<a href="https://t.me/XXFF555333" target="_blank" rel="noopener noreferrer">@XXFF555333</a>
            </p>
          </div>
          <div class="vf-footer-links">
            <div>
              <h4>核心专题</h4>
              <ul>
                <li><a href="/free-vpn/">免费 VPN 指南</a></li>
                <li><a href="/airport/">机场推荐专题</a></li>
                <li><a href="/brands/">33 家品牌数据库</a></li>
                <li><a href="/reviews/gsy.html">光速云深度评测</a></li>
              </ul>
            </div>
            <div>
              <h4>客户端与工具</h4>
              <ul>
                <li><a href="/clients/">代理客户端大全</a></li>
                <li><a href="/tutorials/">配置与订阅教程</a></li>
                <li><a href="/tools/plan-comparator.html">机场套餐比较器</a></li>
                <li><a href="/reports/">网络性能实验室</a></li>
              </ul>
            </div>
            <div>
              <h4>信任与规范</h4>
              <ul>
                <li><a href="/about/">关于本站</a></li>
                <li><a href="/about/methodology.html">评测方法与来源</a></li>
                <li><a href="/about/disclosure.html">商业推广声明</a></li>
                <li><a href="/about/privacy.html">隐私政策</a></li>
                <li><a href="/about/sitemap.html">HTML 网站地图</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div class="vf-footer-bottom">
          <span>© 2026 VPN免费 (vpnfree.biz) · VPNFREE NETWORK KNOWLEDGE</span>
          <span>含推广链接页面均已明示 · 不作绝对安全或收录承诺</span>
        </div>
      </footer>
    </template>
  </Layout>
</template>

<style scoped>
.vf-nav-search-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-left: 0.75rem;
  padding: 0.35rem 0.75rem;
  border: 1px solid var(--vf-border);
  border-radius: 8px;
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--vf-text-muted);
  background: var(--vf-bg-soft);
  text-decoration: none;
  transition: all 0.15s ease;
}
.vf-nav-search-btn:hover {
  border-color: var(--vf-blue);
  color: var(--vf-blue);
  background: var(--vf-blue-tint);
}
.vf-doc-header {
  margin-bottom: 1.25rem;
}
.vf-reading-progress-wrap {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  z-index: 999;
  background: transparent;
  pointer-events: none;
}
.vf-reading-progress-bar {
  height: 100%;
  background: linear-gradient(90deg, var(--vf-blue), #38BDF8);
  transition: width 0.1s linear;
}
@media (prefers-reduced-motion: reduce) {
  .vf-reading-progress-bar { transition: none; }
}
.vf-meta-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.8rem;
  color: var(--vf-text-muted);
}
.vf-footer {
  border-top: 1px solid var(--vf-border);
  background: var(--vf-bg-soft);
  padding: 2.5rem 1.5rem 1.5rem;
  margin-top: 3rem;
}
.vf-footer-inner {
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.3fr 2fr;
  gap: 2rem;
}
.vf-footer-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--vf-navy);
  margin-bottom: 0.6rem;
}
.vf-footer-desc, .vf-footer-contact {
  font-size: 0.85rem;
  color: var(--vf-text-muted);
  line-height: 1.65;
  margin: 0.4rem 0;
}
.vf-footer-links {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}
.vf-footer-links h4 {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--vf-navy);
  margin: 0 0 0.6rem;
}
.vf-footer-links ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.vf-footer-links li {
  margin: 0.35rem 0;
}
.vf-footer-links a {
  font-size: 0.84rem;
  color: var(--vf-text-muted);
  text-decoration: none;
}
.vf-footer-links a:hover {
  color: var(--vf-blue);
}
.vf-footer-bottom {
  max-width: 1280px;
  margin: 1.75rem auto 0;
  padding-top: 1rem;
  border-top: 1px solid var(--vf-border);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: 0.78rem;
  color: var(--vf-text-muted);
}
@media (max-width: 768px) {
  .vf-footer-inner { grid-template-columns: 1fr; }
  .vf-footer-links { grid-template-columns: 1fr 1fr; }
}
</style>

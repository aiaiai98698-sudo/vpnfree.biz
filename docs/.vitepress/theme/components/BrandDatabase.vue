<script setup lang="ts">
import { ref, computed } from 'vue'
import brandsRaw from '../../../../data/brands/brands.json'

interface Brand {
  brand_id: string
  archive_no: number
  name: string
  slug: string
  accent_color: string
  description: string
  founded_at: string
  affiliate_url: string
  coupon: string | null
  protocols: string[]
  routes: string[]
  regions: string[]
  clients_mode: string
  clients: string[]
  verification_status: string
  display_order: number
  historical_status: 'active' | 'historical'
  is_primary_recommended: boolean
  entry_monthly_price: number | null
  entry_annual_price: number | null
  entry_traffic_gb: number | null
}

const brands = brandsRaw as Brand[]
const search = ref('')
const statusFilter = ref<'all' | 'active' | 'historical'>('active')
const clientFilter = ref<'all' | 'both' | 'custom_only'>('all')
const sortBy = ref<'display_order' | 'monthly_price' | 'annual_price'>('display_order')

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return brands
    .filter((b) => {
      if (statusFilter.value !== 'all' && b.historical_status !== statusFilter.value) return false
      if (clientFilter.value === 'both' && b.clients_mode !== 'both' && b.clients_mode !== 'third_party_only') return false
      if (clientFilter.value === 'custom_only' && b.clients_mode !== 'custom_only') return false
      if (!q) return true
      return (
        b.name.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        b.protocols.join(' ').toLowerCase().includes(q) ||
        b.routes.join(' ').toLowerCase().includes(q)
      )
    })
    .sort((a, b) => {
      if (sortBy.value === 'monthly_price') {
        return (a.entry_monthly_price ?? 9999) - (b.entry_monthly_price ?? 9999)
      }
      if (sortBy.value === 'annual_price') {
        return (a.entry_annual_price ?? 9999) - (b.entry_annual_price ?? 9999)
      }
      return a.display_order - b.display_order
    })
})

function clientModeLabel(mode: string) {
  if (mode === 'both') return '自研 + 第三方订阅'
  if (mode === 'custom_only') return '仅专属客户端'
  if (mode === 'third_party_only') return '第三方订阅'
  if (mode === 'third_party_onetime') return '自研 + 一次性订阅'
  return '待核实'
}
</script>

<template>
  <div class="vf-brand-db">
    <div class="vf-filter-bar vf-card">
      <input
        v-model="search"
        type="search"
        placeholder="搜索品牌名、协议 (VLESS/Trojan)、专线 (IEPL/IPLC)..."
        aria-label="搜索机场品牌"
      />
      <select v-model="statusFilter" aria-label="档案状态筛选">
        <option value="active">当前收录品牌 ({{ brands.filter(b => b.historical_status === 'active').length }})</option>
        <option value="historical">历史归档品牌 ({{ brands.filter(b => b.historical_status === 'historical').length }})</option>
        <option value="all">全部 33 家档案</option>
      </select>
      <select v-model="clientFilter" aria-label="客户端方式筛选">
        <option value="all">全部客户端方式</option>
        <option value="both">支持第三方订阅 (Clash/小火箭)</option>
        <option value="custom_only">仅专属客户端 (免配置)</option>
      </select>
      <select v-model="sortBy" aria-label="排序方式">
        <option value="display_order">按商业展示顺序</option>
        <option value="monthly_price">按月付入门价从低到高</option>
        <option value="annual_price">按年付入门价从低到高</option>
      </select>
    </div>

    <div class="vf-db-summary">
      当前显示 <strong>{{ filtered.length }}</strong> 家品牌档案（共 {{ brands.length }} 家）。商业展示顺序不代表独立实测性能排名。
    </div>

    <div v-if="filtered.length === 0" class="vf-card vf-empty-state">
      没有符合当前筛选条件的品牌。请尝试清空搜索词或切换“全部 33 家档案”。
    </div>

    <div v-else class="vf-brand-grid">
      <article
        v-for="b in filtered"
        :key="b.brand_id"
        class="vf-card vf-brand-card"
        :style="{ borderTop: `3px solid ${b.accent_color || '#2563EB'}` }"
      >
        <div class="vf-brand-top">
          <div class="vf-brand-id-row">
            <span class="vf-monogram" :style="{ background: b.accent_color || '#0F172A' }">
              {{ b.name.slice(0, 2) }}
            </span>
            <div>
              <h3 class="vf-brand-name">
                <a :href="`/brands/${b.slug}.html`">{{ b.name }}</a>
              </h3>
              <span class="vf-brand-founded">运营记录：{{ b.founded_at || '待核实' }} · 档案 #{{ String(b.archive_no).padStart(2, '0') }}</span>
            </div>
          </div>
          <span v-if="b.is_primary_recommended" class="vf-badge vf-badge-blue">第一主推</span>
          <span v-else-if="b.historical_status === 'historical'" class="vf-badge vf-badge-orange">历史档案</span>
          <span v-else-if="b.display_order <= 14" class="vf-badge vf-badge-green">重点推荐</span>
          <span v-else class="vf-badge vf-badge-gray">收录档案</span>
        </div>

        <p class="vf-brand-desc">{{ b.description }}</p>

        <div class="vf-brand-specs">
          <div>
            <span class="vf-spec-k">入门月付</span>
            <span class="vf-spec-v">{{ b.entry_monthly_price ? `¥${b.entry_monthly_price}/月` : '待核实' }}</span>
          </div>
          <div>
            <span class="vf-spec-k">入门年付</span>
            <span class="vf-spec-v">{{ b.entry_annual_price ? `¥${b.entry_annual_price}/年` : '待核实' }}</span>
          </div>
          <div>
            <span class="vf-spec-k">协议</span>
            <span class="vf-spec-v">{{ b.protocols.join('/') }}</span>
          </div>
          <div>
            <span class="vf-spec-k">客户端</span>
            <span class="vf-spec-v">{{ clientModeLabel(b.clients_mode) }}</span>
          </div>
        </div>

        <div class="vf-brand-actions">
          <a :href="`/brands/${b.slug}.html`" class="vf-btn-outline">查看完整档案</a>
          <a
            :href="b.affiliate_url"
            target="_blank"
            rel="nofollow sponsored noopener"
            class="vf-btn-go"
          >
            {{ b.historical_status === 'historical' ? '历史入口' : '官网注册' }} ↗
          </a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.vf-filter-bar {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 0.75rem;
  margin-bottom: 1rem;
}
.vf-filter-bar input,
.vf-filter-bar select {
  padding: 0.55rem 0.75rem;
  border: 1px solid var(--vf-border);
  border-radius: 8px;
  font-size: 0.88rem;
  background: var(--vf-bg);
  color: var(--vf-text);
}
.vf-db-summary {
  font-size: 0.86rem;
  color: var(--vf-text-muted);
  margin-bottom: 1rem;
}
.vf-empty-state {
  text-align: center;
  color: var(--vf-text-muted);
  padding: 2rem;
}
.vf-brand-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 1.1rem;
}
.vf-brand-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.85rem;
}
.vf-brand-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.5rem;
}
.vf-brand-id-row {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}
.vf-monogram {
  width: 38px;
  height: 38px;
  border-radius: 9px;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.85rem;
  flex-shrink: 0;
}
.vf-brand-name {
  margin: 0 !important;
  font-size: 1.05rem !important;
  line-height: 1.3;
}
.vf-brand-name a {
  color: var(--vf-navy);
  text-decoration: none;
}
.vf-brand-name a:hover {
  color: var(--vf-blue);
}
.vf-brand-founded {
  font-size: 0.75rem;
  color: var(--vf-text-muted);
}
.vf-brand-desc {
  font-size: 0.85rem;
  color: var(--vf-text-muted);
  line-height: 1.55;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.vf-brand-specs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.45rem 0.75rem;
  padding: 0.65rem 0.75rem;
  background: var(--vf-bg-soft);
  border-radius: 8px;
  font-size: 0.8rem;
}
.vf-spec-k {
  display: block;
  color: var(--vf-text-muted);
  font-size: 0.72rem;
}
.vf-spec-v {
  font-weight: 600;
  color: var(--vf-navy);
}
.vf-brand-actions {
  display: flex;
  gap: 0.6rem;
}
.vf-btn-outline, .vf-btn-go {
  flex: 1;
  text-align: center;
  padding: 0.48rem 0.6rem;
  border-radius: 8px;
  font-size: 0.84rem;
  font-weight: 600;
  text-decoration: none !important;
}
.vf-btn-outline {
  border: 1px solid var(--vf-border);
  color: var(--vf-navy) !important;
  background: var(--vf-bg);
}
.vf-btn-outline:hover {
  border-color: var(--vf-blue);
  color: var(--vf-blue) !important;
}
.vf-btn-go {
  background: var(--vf-blue);
  color: #fff !important;
}
.vf-btn-go:hover {
  background: var(--vf-blue-hover);
}
@media (max-width: 900px) {
  .vf-filter-bar { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 560px) {
  .vf-filter-bar { grid-template-columns: 1fr; }
}
</style>

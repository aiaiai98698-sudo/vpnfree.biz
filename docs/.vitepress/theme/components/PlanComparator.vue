<script setup lang="ts">
import { ref, computed } from 'vue'
import plansRaw from '../../../../data/pricing/plans.json'
import brandsRaw from '../../../../data/brands/brands.json'

interface Plan {
  plan_id: string
  brand_id: string
  plan_name: string
  billing_cycle: string
  actual_price: number
  monthly_equivalent: number | null
  traffic_gb: number | null
  traffic_cycle: string
  traffic_multiplier: string
  device_limit: string
  discount: string | null
  is_custom: boolean
  is_historical: boolean
}

interface Brand {
  brand_id: string
  name: string
  routes: string[]
  historical_status: string
}

const plans = plansRaw as Plan[]
const brands = brandsRaw as Brand[]
const brandMap = new Map(brands.map((b) => [b.brand_id, b]))

const selectedCycle = ref<string>('月付')
const selectedBrand = ref<string>('all')
const includeCustom = ref(false)
const includeHistorical = ref(false)
const sortBy = ref<'price_asc' | 'per_gb_asc' | 'traffic_desc'>('price_asc')

const cycles = ['月付', '年付', '一次性付费', '季付', '半年付', '全部']

const activeBrands = computed(() =>
  brands.filter((b) => includeHistorical.value || b.historical_status === 'active')
)

const filteredPlans = computed(() => {
  return plans
    .filter((p) => {
      const b = brandMap.get(p.brand_id)
      if (!b) return false
      if (!includeHistorical.value && (p.is_historical || b.historical_status === 'historical')) return false
      if (!includeCustom.value && p.is_custom) return false
      if (selectedCycle.value !== '全部' && p.billing_cycle !== selectedCycle.value) return false
      if (selectedBrand.value !== 'all' && p.brand_id !== selectedBrand.value) return false
      return true
    })
    .map((p) => {
      const b = brandMap.get(p.brand_id)!
      const costPerGb =
        p.traffic_gb && p.traffic_gb > 0
          ? p.billing_cycle === '一次性付费' || p.billing_cycle === '1年'
            ? p.actual_price / p.traffic_gb
            : (p.monthly_equivalent ?? p.actual_price) / p.traffic_gb
          : null
      return {
        ...p,
        brand_name: b.name,
        routes_text: b.routes.slice(0, 2).join(' / '),
        cost_per_gb: costPerGb
      }
    })
    .sort((a, b) => {
      if (sortBy.value === 'per_gb_asc') {
        return (a.cost_per_gb ?? 999) - (b.cost_per_gb ?? 999)
      }
      if (sortBy.value === 'traffic_desc') {
        return (b.traffic_gb ?? 0) - (a.traffic_gb ?? 0)
      }
      return a.actual_price - b.actual_price
    })
})
</script>

<template>
  <div class="vf-comparator">
    <div class="vf-card vf-comp-controls">
      <div class="vf-cycle-tabs">
        <button
          v-for="c in cycles"
          :key="c"
          type="button"
          class="vf-tab-btn"
          :class="{ active: selectedCycle === c }"
          @click="selectedCycle = c"
        >
          {{ c }}
        </button>
      </div>

      <div class="vf-comp-selects">
        <select v-model="selectedBrand" aria-label="筛选品牌">
          <option value="all">全部品牌</option>
          <option v-for="b in activeBrands" :key="b.brand_id" :value="b.brand_id">
            {{ b.name }}
          </option>
        </select>

        <select v-model="sortBy" aria-label="排序方式">
          <option value="price_asc">按实际付款金额从低到高</option>
          <option value="per_gb_asc">按每 GB 成本从低到高</option>
          <option value="traffic_desc">按流量配额从高到低</option>
        </select>

        <label class="vf-chk">
          <input v-model="includeCustom" type="checkbox" />
          <span>包含独享定制套餐</span>
        </label>

        <label class="vf-chk">
          <input v-model="includeHistorical" type="checkbox" />
          <span>包含历史归档套餐</span>
        </label>
      </div>
    </div>

    <div class="vf-comp-meta">
      共匹配 <strong>{{ filteredPlans.length }}</strong> 档套餐。注：一次性流量包按总流量计算每 GB 成本，不折算月均价格。
    </div>

    <div class="vf-table-wrap">
      <table>
        <thead>
          <tr>
            <th>品牌</th>
            <th>套餐名称</th>
            <th>计费周期</th>
            <th>实际付款</th>
            <th>月均折算</th>
            <th>流量配额</th>
            <th>每 GB 成本</th>
            <th>设备限制</th>
            <th>线路资料</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in filteredPlans.slice(0, 80)" :key="p.plan_id">
            <td><a :href="`/brands/${p.brand_id}.html`"><strong>{{ p.brand_name }}</strong></a></td>
            <td>{{ p.plan_name }}</td>
            <td><span class="vf-badge vf-badge-gray">{{ p.billing_cycle }}</span></td>
            <td><strong>¥{{ p.actual_price }}</strong></td>
            <td>{{ p.monthly_equivalent !== null ? `¥${p.monthly_equivalent}/月` : '—' }}</td>
            <td>{{ p.traffic_gb ? `${p.traffic_gb} GB` : '待核实' }} ({{ p.traffic_cycle }})</td>
            <td>{{ p.cost_per_gb !== null ? `¥${p.cost_per_gb.toFixed(3)}/GB` : '—' }}</td>
            <td>{{ p.device_limit || '待核实' }}</td>
            <td>{{ p.routes_text || '待核实' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.vf-comp-controls {
  display: grid;
  gap: 0.9rem;
  margin-bottom: 1rem;
}
.vf-cycle-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}
.vf-tab-btn {
  padding: 0.4rem 0.85rem;
  border: 1px solid var(--vf-border);
  border-radius: 8px;
  background: var(--vf-bg);
  color: var(--vf-text-muted);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
}
.vf-tab-btn.active {
  background: var(--vf-blue);
  color: #fff;
  border-color: var(--vf-blue);
}
.vf-comp-selects {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem;
}
.vf-comp-selects select {
  padding: 0.45rem 0.7rem;
  border: 1px solid var(--vf-border);
  border-radius: 8px;
  font-size: 0.85rem;
  background: var(--vf-bg);
}
.vf-chk {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.84rem;
  color: var(--vf-text-muted);
  cursor: pointer;
}
.vf-comp-meta {
  font-size: 0.85rem;
  color: var(--vf-text-muted);
  margin-bottom: 0.75rem;
}
.vf-table-wrap {
  overflow-x: auto;
}
</style>

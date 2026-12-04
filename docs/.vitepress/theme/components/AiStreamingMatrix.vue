<script setup lang="ts">
import { ref, computed } from 'vue'
import brandsRaw from '../../../../data/brands/brands.json'

interface Brand {
  brand_id: string
  name: string
  historical_status: string
  display_order: number
  ai_support: { chatgpt: string; claude: string; gemini: string; note: string }
  streaming: { netflix: string; disney: string; youtube: string; hbo: string; tiktok: string; spotify: string; note: string }
}

const brands = brandsRaw as Brand[]
const filterStatus = ref<'active' | 'all'>('active')
const search = ref('')

const rows = computed(() => {
  const q = search.value.trim().toLowerCase()
  return brands
    .filter((b) => filterStatus.value === 'all' || b.historical_status === 'active')
    .filter((b) => !q || b.name.toLowerCase().includes(q))
    .sort((a, b) => a.display_order - b.display_order)
})

function badgeClass(val: string) {
  if (val === '支持') return 'vf-badge vf-badge-green'
  if (val === '视节点而定') return 'vf-badge vf-badge-blue'
  if (val === '不支持') return 'vf-badge vf-badge-red'
  return 'vf-badge vf-badge-orange'
}
</script>

<template>
  <div class="vf-matrix">
    <div class="vf-card vf-matrix-bar">
      <input v-model="search" type="search" placeholder="筛选品牌名称..." aria-label="筛选品牌" />
      <select v-model="filterStatus" aria-label="档案状态">
        <option value="active">当前收录品牌</option>
        <option value="all">全部 33 家档案</option>
      </select>
    </div>

    <div class="vf-table-wrap">
      <table>
        <thead>
          <tr>
            <th>品牌</th>
            <th>ChatGPT</th>
            <th>Claude</th>
            <th>Gemini</th>
            <th>Netflix</th>
            <th>Disney+</th>
            <th>YouTube</th>
            <th>TikTok</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in rows" :key="b.brand_id">
            <td><a :href="`/brands/${b.brand_id}.html`"><strong>{{ b.name }}</strong></a></td>
            <td><span :class="badgeClass(b.ai_support?.chatgpt)">{{ b.ai_support?.chatgpt || '待核实' }}</span></td>
            <td><span :class="badgeClass(b.ai_support?.claude)">{{ b.ai_support?.claude || '待核实' }}</span></td>
            <td><span :class="badgeClass(b.ai_support?.gemini)">{{ b.ai_support?.gemini || '待核实' }}</span></td>
            <td><span :class="badgeClass(b.streaming?.netflix)">{{ b.streaming?.netflix || '待核实' }}</span></td>
            <td><span :class="badgeClass(b.streaming?.disney)">{{ b.streaming?.disney || '待核实' }}</span></td>
            <td><span :class="badgeClass(b.streaming?.youtube)">{{ b.streaming?.youtube || '待核实' }}</span></td>
            <td><span :class="badgeClass(b.streaming?.tiktok)">{{ b.streaming?.tiktok || '待核实' }}</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.vf-matrix-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1rem;
}
.vf-matrix-bar input,
.vf-matrix-bar select {
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--vf-border);
  border-radius: 8px;
  font-size: 0.88rem;
  background: var(--vf-bg);
}
.vf-matrix-bar input { flex: 1; min-width: 200px; }
.vf-table-wrap { overflow-x: auto; }
</style>

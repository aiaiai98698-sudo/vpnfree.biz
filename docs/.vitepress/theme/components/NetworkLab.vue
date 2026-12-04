<script setup lang="ts">
import { ref, computed } from 'vue'
import speedtestsRaw from '../../../../data/tests/speedtests.json'

interface RegionMetric {
  region: string
  latency_ms: number | null
  download_mbps: number | null
}

interface SpeedtestRecord {
  brand_id: string
  brand_name: string
  source_type: string
  is_independent_measurement: boolean
  is_peak_hour: boolean
  test_date: string
  regions: RegionMetric[]
  note?: string
}

const records = speedtestsRaw as SpeedtestRecord[]
const selectedBrand = ref<string>('all')
const selectedRegion = ref<string>('all')

const regionsList = ['香港', '台湾', '新加坡', '日本', '美国']

const filtered = computed(() => {
  return records
    .filter((r) => selectedBrand.value === 'all' || r.brand_id === selectedBrand.value)
    .map((r) => ({
      ...r,
      visibleRegions: r.regions.filter(
        (m) => (selectedRegion.value === 'all' || m.region === selectedRegion.value) && m.download_mbps !== null
      )
    }))
    .filter((r) => r.visibleRegions.length > 0)
})

function barWidth(mbps: number | null) {
  if (!mbps) return '0%'
  const pct = Math.min(100, Math.round((mbps / 600) * 100))
  return `${pct}%`
}
</script>

<template>
  <div class="vf-lab-panel">
    <div class="vf-lab-topbar">
      <div>
        <div class="vf-lab-title">DARK NETWORK OBSERVATORY · 历史测速观测台</div>
        <div class="vf-lab-sub">状态：VENDOR / USER PROVIDED TEXT · 非晚高峰记录 · 不作独立实测排名</div>
      </div>
      <div class="vf-lab-filters">
        <select v-model="selectedBrand" aria-label="筛选品牌">
          <option value="all">全部有记录品牌 ({{ records.length }})</option>
          <option v-for="r in records" :key="r.brand_id" :value="r.brand_id">{{ r.brand_name }}</option>
        </select>
        <select v-model="selectedRegion" aria-label="筛选地区">
          <option value="all">全部地区</option>
          <option v-for="reg in regionsList" :key="reg" :value="reg">{{ reg }}</option>
        </select>
      </div>
    </div>

    <div class="vf-lab-cards">
      <div v-for="rec in filtered" :key="rec.brand_id" class="vf-lab-card">
        <div class="vf-lab-card-head">
          <div>
            <a :href="`/brands/${rec.brand_id}.html`" class="vf-lab-brand">{{ rec.brand_name }}</a>
            <span class="vf-lab-date vf-mono"> · {{ rec.test_date }}</span>
          </div>
          <span class="vf-lab-status">User Provided · Non-Peak</span>
        </div>

        <div class="vf-lab-bars">
          <div v-for="m in rec.visibleRegions" :key="m.region" class="vf-bar-row">
            <div class="vf-bar-label">
              <span>{{ m.region }}</span>
              <span class="vf-mono vf-bar-nums">
                {{ m.latency_ms ?? '—' }}ms · {{ m.download_mbps ?? '—' }} Mbps
              </span>
            </div>
            <div class="vf-bar-track">
              <div class="vf-bar-fill" :style="{ width: barWidth(m.download_mbps) }" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.vf-lab-topbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--vf-lab-border);
  margin-bottom: 1.25rem;
}
.vf-lab-title {
  font-size: 1rem;
  font-weight: 700;
  color: #F8FAFC;
  letter-spacing: 0.04em;
}
.vf-lab-sub {
  font-size: 0.78rem;
  color: #F59E0B;
  margin-top: 0.2rem;
}
.vf-lab-filters {
  display: flex;
  gap: 0.6rem;
}
.vf-lab-filters select {
  background: var(--vf-lab-card);
  color: var(--vf-lab-text);
  border: 1px solid #334155;
  border-radius: 6px;
  padding: 0.4rem 0.7rem;
  font-size: 0.84rem;
}
.vf-lab-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 1rem;
}
.vf-lab-card {
  background: var(--vf-lab-card);
  border: 1px solid var(--vf-lab-border);
  border-radius: 10px;
  padding: 1rem;
}
.vf-lab-card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.85rem;
  gap: 0.5rem;
}
.vf-lab-brand {
  color: #38BDF8;
  font-weight: 700;
  text-decoration: none;
}
.vf-lab-date {
  font-size: 0.76rem;
  color: var(--vf-lab-muted);
}
.vf-lab-status {
  font-size: 0.68rem;
  padding: 0.15rem 0.45rem;
  border-radius: 4px;
  background: rgba(245, 158, 11, 0.15);
  color: #FBBF24;
  border: 1px solid rgba(245, 158, 11, 0.35);
}
.vf-lab-bars {
  display: grid;
  gap: 0.6rem;
}
.vf-bar-label {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  margin-bottom: 0.22rem;
  color: #E2E8F0;
}
.vf-bar-nums {
  color: #93C5FD;
}
.vf-bar-track {
  height: 6px;
  background: #1E293B;
  border-radius: 999px;
  overflow: hidden;
}
.vf-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #2563EB, #38BDF8);
  border-radius: 999px;
}
</style>

<script setup lang="ts">
import { ref, computed } from 'vue'
import clientsRaw from '../../../../data/clients/clients.json'
import brandsRaw from '../../../../data/brands/brands.json'

interface Client {
  client_id: string
  name: string
  platforms: string[]
  kernels: string[]
  protocols: string[]
  subscription_formats: string[]
  pricing_type: string
  official_repo_type: string
  official_url: string
  maintenance_warning: string | null
  summary: string
}

interface Brand {
  brand_id: string
  name: string
  clients_mode: string
  protocols: string[]
  historical_status: string
}

const clients = clientsRaw as Client[]
const brands = brandsRaw as Brand[]

const selectedPlatform = ref<string>('Windows')
const selectedProtocol = ref<string>('全部')
const selectedFormat = ref<string>('全部')

const platforms = ['Windows', 'Android', 'iOS', 'macOS', 'Linux', 'OpenWrt']
const protocols = ['全部', 'VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2']
const formats = ['全部', 'Clash YAML', 'Mihomo YAML', 'sing-box JSON', '通用订阅']

const matchingClients = computed(() => {
  return clients.filter((c) => {
    if (!c.platforms.includes(selectedPlatform.value)) return false
    if (selectedProtocol.value !== '全部' && !c.protocols.includes(selectedProtocol.value)) return false
    if (selectedFormat.value !== '全部' && !c.subscription_formats.some((f) => f.includes(selectedFormat.value))) {
      return false
    }
    return true
  })
})

const compatibleBrands = computed(() => {
  return brands
    .filter((b) => b.historical_status === 'active')
    .map((b) => {
      let status = '待核实'
      let badge = 'vf-badge-orange'
      if (b.clients_mode === 'both' || b.clients_mode === 'third_party_only') {
        status = '已确认支持第三方订阅'
        badge = 'vf-badge-green'
      } else if (b.clients_mode === 'third_party_onetime') {
        status = '品牌资料声称（仅限一次性订阅）'
        badge = 'vf-badge-blue'
      } else if (b.clients_mode === 'custom_only') {
        status = '不支持第三方（仅专属客户端）'
        badge = 'vf-badge-red'
      }
      return { ...b, status, badge }
    })
})
</script>

<template>
  <div class="vf-compat">
    <div class="vf-card vf-compat-filters">
      <label class="vf-f">
        <span>操作系统平台</span>
        <select v-model="selectedPlatform">
          <option v-for="p in platforms" :key="p" :value="p">{{ p }}</option>
        </select>
      </label>
      <label class="vf-f">
        <span>代理协议</span>
        <select v-model="selectedProtocol">
          <option v-for="pr in protocols" :key="pr" :value="pr">{{ pr }}</option>
        </select>
      </label>
      <label class="vf-f">
        <span>订阅格式</span>
        <select v-model="selectedFormat">
          <option v-for="fm in formats" :key="fm" :value="fm">{{ fm }}</option>
        </select>
      </label>
    </div>

    <h3>1. 符合条件的第三方客户端（{{ matchingClients.length }} 款）</h3>
    <div class="vf-client-grid">
      <div v-for="c in matchingClients" :key="c.client_id" class="vf-card vf-client-item">
        <div class="vf-client-head">
          <strong>{{ c.name }}</strong>
          <span class="vf-badge vf-badge-blue">{{ c.pricing_type }}</span>
        </div>
        <p class="vf-client-sum">{{ c.summary }}</p>
        <div class="vf-client-meta">
          <span>内核：{{ c.kernels.join(' / ') }}</span>
          <span>格式：{{ c.subscription_formats.join(' / ') }}</span>
        </div>
        <div v-if="c.maintenance_warning" class="vf-warn-note">
          ⚠️ {{ c.maintenance_warning }}
        </div>
      </div>
    </div>

    <h3>2. 收录机场第三方订阅兼容状态对照</h3>
    <div class="vf-table-wrap">
      <table>
        <thead>
          <tr>
            <th>机场品牌</th>
            <th>兼容状态</th>
            <th>支持协议</th>
            <th>详情档案</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in compatibleBrands" :key="b.brand_id">
            <td><strong>{{ b.name }}</strong></td>
            <td><span :class="['vf-badge', b.badge]">{{ b.status }}</span></td>
            <td>{{ b.protocols.join(' / ') }}</td>
            <td><a :href="`/brands/${b.brand_id}.html`">查看档案 →</a></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.vf-compat-filters {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.9rem;
  margin-bottom: 1.5rem;
}
.vf-f {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.85rem;
  font-weight: 600;
}
.vf-f select {
  padding: 0.5rem 0.7rem;
  border: 1px solid var(--vf-border);
  border-radius: 8px;
  background: var(--vf-bg);
}
.vf-client-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 0.9rem;
  margin: 0.75rem 0 1.75rem;
}
.vf-client-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}
.vf-client-sum {
  font-size: 0.84rem;
  color: var(--vf-text-muted);
  margin: 0.5rem 0;
  line-height: 1.55;
}
.vf-client-meta {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  font-size: 0.78rem;
  color: var(--vf-navy);
}
.vf-warn-note {
  margin-top: 0.6rem;
  padding: 0.45rem 0.65rem;
  border-radius: 6px;
  background: var(--vf-orange-bg);
  color: #92400E;
  font-size: 0.78rem;
}
.vf-table-wrap { overflow-x: auto; }
@media (max-width: 768px) {
  .vf-compat-filters { grid-template-columns: 1fr; }
}
</style>

<script setup lang="ts">
import { ref, computed } from 'vue'
import providersRaw from '../../../../data/free-vpn/providers.json'

interface FreeProvider {
  provider_id: string
  name: string
  service_type: string
  monthly_traffic: string
  device_limit: string
  requires_registration: boolean
  email_required: boolean
  speed_limit: string
  streaming_support: string
  privacy_policy_note: string
  audit_status: string
  official_url: string
  last_verified: string
}

const providers = providersRaw as FreeProvider[]
const requireNoReg = ref(false)
const requireUnlimitedTraffic = ref(false)
const requireAudited = ref(false)

const filtered = computed(() => {
  return providers.filter((p) => {
    if (requireNoReg.value && p.requires_registration) return false
    if (requireUnlimitedTraffic.value && !p.monthly_traffic.includes('不限流量')) return false
    if (requireAudited.value && !p.audit_status.includes('已通过')) return false
    return true
  })
})
</script>

<template>
  <div class="vf-free-selector">
    <div class="vf-card vf-free-filters">
      <label class="vf-chk">
        <input v-model="requireNoReg" type="checkbox" />
        <span>必须免注册 / 免邮箱</span>
      </label>
      <label class="vf-chk">
        <input v-model="requireUnlimitedTraffic" type="checkbox" />
        <span>必须不限每月流量</span>
      </label>
      <label class="vf-chk">
        <input v-model="requireAudited" type="checkbox" />
        <span>必须有独立安全审计记录</span>
      </label>
    </div>

    <div v-if="filtered.length === 0" class="vf-card vf-empty">
      没有同时满足以上全部苛刻条件的免费 VPN。建议取消“免注册”或“不限流量”中的一项，或评估低预算年付代理方案（如光速云 ¥99/年）。
    </div>

    <div v-else class="vf-free-grid">
      <article v-for="p in filtered" :key="p.provider_id" class="vf-card vf-free-card">
        <div class="vf-free-head">
          <h4>{{ p.name }}</h4>
          <span class="vf-badge vf-badge-green">{{ p.service_type }}</span>
        </div>
        <ul class="vf-free-list">
          <li><strong>每月流量：</strong>{{ p.monthly_traffic }}</li>
          <li><strong>设备限制：</strong>{{ p.device_limit }}</li>
          <li><strong>注册要求：</strong>{{ p.requires_registration ? '需要注册' : '免注册' }}{{ p.email_required ? '（需邮箱）' : '' }}</li>
          <li><strong>速度与流媒体：</strong>{{ p.speed_limit }}；{{ p.streaming_support }}</li>
          <li><strong>隐私与审计：</strong>{{ p.privacy_policy_note }}（{{ p.audit_status }}）</li>
        </ul>
        <div class="vf-free-foot">
          <span>核实日期：{{ p.last_verified }}</span>
          <a :href="p.official_url" target="_blank" rel="noopener noreferrer">官方网站 ↗</a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.vf-free-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  margin-bottom: 1.1rem;
}
.vf-chk {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
}
.vf-empty {
  color: var(--vf-text-muted);
  font-size: 0.9rem;
}
.vf-free-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
}
.vf-free-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.6rem;
}
.vf-free-head h4 {
  margin: 0;
  font-size: 1.05rem;
  color: var(--vf-navy);
}
.vf-free-list {
  margin: 0;
  padding-left: 1.1rem;
  font-size: 0.84rem;
  color: var(--vf-text-muted);
  display: grid;
  gap: 0.35rem;
}
.vf-free-foot {
  margin-top: 0.9rem;
  padding-top: 0.6rem;
  border-top: 1px solid var(--vf-border);
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  color: var(--vf-text-muted);
}
.vf-free-foot a {
  color: var(--vf-blue);
  font-weight: 600;
  text-decoration: none;
}
</style>

<script setup lang="ts">
import { ref, computed } from 'vue'

const videoHoursPerDay = ref(1)
const videoQuality = ref<'720p' | '1080p' | '4k'>('1080p')
const webHoursPerDay = ref(2)
const aiRequestsPerDay = ref(30)
const downloadsGbPerMonth = ref(10)
const workHoursPerDay = ref(1)
const multiplier = ref(1)

const qualityRateGbPerHour: Record<'720p' | '1080p' | '4k', number> = {
  '720p': 0.9,
  '1080p': 1.8,
  '4k': 7.0
}

const breakdown = computed(() => {
  const days = 30
  const videoGb = videoHoursPerDay.value * qualityRateGbPerHour[videoQuality.value] * days
  const webGb = webHoursPerDay.value * 0.12 * days
  const aiGb = (aiRequestsPerDay.value * 0.004) * days
  const workGb = workHoursPerDay.value * 0.08 * days
  const dlGb = downloadsGbPerMonth.value
  const rawTotal = videoGb + webGb + aiGb + workGb + dlGb
  const billedTotal = rawTotal * multiplier.value
  return {
    videoGb: Math.round(videoGb),
    webGb: Math.round(webGb * 10) / 10,
    aiGb: Math.round(aiGb * 10) / 10,
    workGb: Math.round(workGb * 10) / 10,
    dlGb,
    rawTotal: Math.round(rawTotal),
    billedTotal: Math.round(billedTotal)
  }
})

const recommendedTier = computed(() => {
  const t = breakdown.value.billedTotal
  if (t <= 70) return { label: '轻量入门档 (50–70 GB/月)', note: '可优先关注年付轻量方案，如光速云轻量版 (¥99/年 · 69GB/月)' }
  if (t <= 170) return { label: '日常标准档 (120–170 GB/月)', note: '适合主流月付入门套餐，如光速云极速版 (¥25/月 · 168GB/月)' }
  if (t <= 350) return { label: '进阶流媒体档 (200–350 GB/月)', note: '可考虑光速云流光版 (¥34/月 · 268GB/月) 或中阶月付方案' }
  return { label: '重度大流量档 (500 GB+/月)', note: '建议选择光速云量子版 (568GB) / 无界版 (900GB) 等大流量套餐' }
})
</script>

<template>
  <div class="vf-card vf-calc">
    <div class="vf-calc-grid">
      <div class="vf-calc-controls">
        <label class="vf-field">
          <span>每日海外视频时长：<strong>{{ videoHoursPerDay }} 小时</strong></span>
          <input v-model.number="videoHoursPerDay" type="range" min="0" max="8" step="0.5" />
        </label>

        <label class="vf-field">
          <span>视频清晰度</span>
          <select v-model="videoQuality">
            <option value="720p">720p 高清 (约 0.9 GB/小时)</option>
            <option value="1080p">1080p 全高清 (约 1.8 GB/小时)</option>
            <option value="4k">4K 超清 (约 7.0 GB/小时)</option>
          </select>
        </label>

        <label class="vf-field">
          <span>每日网页浏览与社媒：<strong>{{ webHoursPerDay }} 小时</strong></span>
          <input v-model.number="webHoursPerDay" type="range" min="0" max="10" step="0.5" />
        </label>

        <label class="vf-field">
          <span>每日 AI 工具对话/生图次数：<strong>{{ aiRequestsPerDay }} 次</strong></span>
          <input v-model.number="aiRequestsPerDay" type="range" min="0" max="200" step="10" />
        </label>

        <label class="vf-field">
          <span>每日远程办公 / 文档同步：<strong>{{ workHoursPerDay }} 小时</strong></span>
          <input v-model.number="workHoursPerDay" type="range" min="0" max="10" step="0.5" />
        </label>

        <label class="vf-field">
          <span>每月大文件/安装包下载：<strong>{{ downloadsGbPerMonth }} GB</strong></span>
          <input v-model.number="downloadsGbPerMonth" type="range" min="0" max="200" step="5" />
        </label>

        <label class="vf-field">
          <span>节点流量倍率</span>
          <select v-model.number="multiplier">
            <option :value="1">1x 标准倍率（多数全节点×1机场）</option>
            <option :value="1.5">1.5x 倍率节点</option>
            <option :value="2">2x 高倍率专线</option>
          </select>
        </label>
      </div>

      <div class="vf-lab-panel vf-calc-result">
        <div class="vf-lab-header">
          <span class="vf-badge vf-badge-blue">TRAFFIC ESTIMATOR</span>
          <span class="vf-lab-muted">按 30 天/月估算</span>
        </div>
        <div class="vf-big-metric">
          <span class="vf-mono">{{ breakdown.billedTotal }}</span>
          <span class="vf-unit">GB / 月（计费估算）</span>
        </div>
        <p class="vf-raw-sub">实际原始传输约 {{ breakdown.rawTotal }} GB × {{ multiplier }}x 倍率</p>

        <div class="vf-breakdown-list">
          <div><span>视频流媒体</span><span class="vf-mono">{{ breakdown.videoGb }} GB</span></div>
          <div><span>网页与社媒</span><span class="vf-mono">{{ breakdown.webGb }} GB</span></div>
          <div><span>AI 工具交互</span><span class="vf-mono">{{ breakdown.aiGb }} GB</span></div>
          <div><span>远程办公同步</span><span class="vf-mono">{{ breakdown.workGb }} GB</span></div>
          <div><span>文件下载</span><span class="vf-mono">{{ breakdown.dlGb }} GB</span></div>
        </div>

        <div class="vf-tier-box">
          <div class="vf-tier-title">{{ recommendedTier.label }}</div>
          <div class="vf-tier-note">{{ recommendedTier.note }}</div>
        </div>

        <p class="vf-disclaimer">
          注：此数值为基于常见带宽模型的参考估算，实际消耗会受到视频码率波动、缓存预加载、自动更新及节点倍率规则影响。
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.vf-calc-grid {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 1.5rem;
  align-items: start;
}
.vf-calc-controls {
  display: grid;
  gap: 0.9rem;
}
.vf-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.88rem;
  color: var(--vf-text);
}
.vf-field select {
  padding: 0.5rem 0.7rem;
  border: 1px solid var(--vf-border);
  border-radius: 8px;
  background: var(--vf-bg);
}
.vf-lab-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}
.vf-lab-muted {
  font-size: 0.78rem;
  color: var(--vf-lab-muted);
}
.vf-big-metric {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
}
.vf-big-metric .vf-mono {
  font-size: 2.5rem;
  font-weight: 700;
  color: #38BDF8;
}
.vf-unit {
  font-size: 0.9rem;
  color: var(--vf-lab-muted);
}
.vf-raw-sub {
  font-size: 0.82rem;
  color: var(--vf-lab-muted);
  margin: 0.25rem 0 1rem;
}
.vf-breakdown-list {
  display: grid;
  gap: 0.45rem;
  padding: 0.85rem 0;
  border-top: 1px solid var(--vf-lab-border);
  border-bottom: 1px solid var(--vf-lab-border);
  font-size: 0.86rem;
}
.vf-breakdown-list > div {
  display: flex;
  justify-content: space-between;
}
.vf-tier-box {
  margin-top: 1rem;
  padding: 0.8rem 1rem;
  background: #1E293B;
  border-radius: 8px;
  border-left: 3px solid #38BDF8;
}
.vf-tier-title {
  font-weight: 600;
  font-size: 0.92rem;
  color: #F8FAFC;
}
.vf-tier-note {
  font-size: 0.82rem;
  color: #CBD5E1;
  margin-top: 0.25rem;
}
.vf-disclaimer {
  font-size: 0.76rem;
  color: var(--vf-lab-muted);
  margin: 0.85rem 0 0;
  line-height: 1.5;
}
@media (max-width: 768px) {
  .vf-calc-grid { grid-template-columns: 1fr; }
}
</style>

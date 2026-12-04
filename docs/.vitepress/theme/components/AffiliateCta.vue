<script setup lang="ts">
defineProps<{
  brandName: string
  affiliateUrl: string
  coupon?: string | null
  couponNote?: string | null
  isPrimary?: boolean
  isHistorical?: boolean
}>()
</script>

<template>
  <div class="vf-cta-box" :class="{ 'is-primary': isPrimary, 'is-historical': isHistorical }">
    <div class="vf-cta-main">
      <div class="vf-cta-title">
        <span>{{ brandName }}</span>
        <span v-if="isPrimary" class="vf-badge vf-badge-blue">本站商业第一主推</span>
        <span v-else-if="isHistorical" class="vf-badge vf-badge-orange">历史档案（链接仅供参考）</span>
      </div>
      <div v-if="coupon" class="vf-cta-coupon">
        资料记载优惠码：<code>{{ coupon }}</code>
        <span v-if="couponNote">（{{ couponNote }}）</span>
      </div>
      <div class="vf-cta-disclosure">
        含推广链接，通过链接注册可能为本站带来佣金；具体套餐价格与可用性以服务商官方页面为准。
      </div>
    </div>
    <div class="vf-cta-action">
      <a
        :href="affiliateUrl"
        target="_blank"
        rel="nofollow sponsored noopener"
        class="vf-cta-btn"
      >
        {{ isHistorical ? '查看历史入口' : `前往 ${brandName} 官网` }} ↗
      </a>
    </div>
  </div>
</template>

<style scoped>
.vf-cta-box {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1.1rem 1.25rem;
  border: 1px solid var(--vf-border);
  border-radius: 12px;
  background: var(--vf-bg-soft);
  margin: 1.25rem 0;
}
.vf-cta-box.is-primary {
  border-color: #93C5FD;
  background: #EFF6FF;
}
.vf-cta-box.is-historical {
  border-color: #FDE68A;
  background: #FFFBEB;
}
.vf-cta-title {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--vf-navy);
}
.vf-cta-coupon {
  margin-top: 0.35rem;
  font-size: 0.86rem;
  color: var(--vf-text);
}
.vf-cta-disclosure {
  margin-top: 0.35rem;
  font-size: 0.78rem;
  color: var(--vf-text-muted);
}
.vf-cta-btn {
  display: inline-flex;
  align-items: center;
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  background: var(--vf-blue);
  color: #fff !important;
  font-weight: 600;
  font-size: 0.9rem;
  text-decoration: none !important;
  white-space: nowrap;
}
.vf-cta-btn:hover {
  background: var(--vf-blue-hover);
}
</style>

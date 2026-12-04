# 全站一级专题升级前审计报告 (pillar-page-audit.md)

**审计日期：** 2026-12-03  
**项目域名：** `vpnfree.biz`（VPN免费）  
**技术框架：** VitePress 1.6.4 + Vue 3 + Pagefind 1.6.0  
**统计口径：** `scripts/audit-pillar-content.mjs`（解析构建后 HTML 中的 `[data-pillar-body]`，剔除 `<table>`、`<pre>`、`<code>`、`<h1-h6>`、`<nav>`、`<svg>`、按钮、推广声明与交互组件，仅统计 `\p{Script=Han}` 有效汉字）。

---

## 1. 一级专题清单与升级前基线

| 优先级 | 真实 URL | 页面类型 | 适用万字门槛 | 升级前有效汉字 | 差额 | 升级前状态 |
|---|---|---|---:|---:|---:|---|
| **S** | `/free-vpn/` | 核心指南专题 | 是 | 1,878 | 8,122 | 正文偏短，需补齐 14 章深度系统论述 |
| **S** | `/airport/` | 核心商业推荐专题 | 是 | 320 | 9,680 | 仅含摘要与列表，缺少系统选型与品牌群组分析 |
| **S** | `/brands/` | 混合型品牌库与选型专题 | 是 | 3,150（含组件SSR） | 6,850+ | 依赖交互卡片，缺少独立可阅读万字数据库指南 |
| **A** | `/pricing/` | 价格与套餐专题 | 是 | 261 | 9,739 | 仅含交互比较器与简短提示，缺少价格工程正文 |
| **A** | `/clients/` | 客户端知识总览专题 | 是 | 950 | 9,050 | 仅含平台导航表，缺少内核、协议与安全体系正文 |
| **A** | `/tutorials/` | 教程与故障诊断总览 | 是 | 582 | 9,418 | 仅含文章入口，缺少系统化配置与排障方法论 |
| **B** | `/knowledge/` | 网络技术知识库总览 | 是 | 950 | 9,050 | 仅含概念概览，缺少底层网络工程深度正文 |

---

## 2. 豁免万字门槛的功能/工具/政策页面清单

根据总指令第 03 节与 07.1 节规定，以下页面属于纯交互工具、全文检索、法律声明或静态地图，不强行套用万字正文门槛：
- `/tools/`、`/tools/search.html`、`/tools/plan-comparator.html`、`/tools/traffic-calculator.html`、`/tools/client-compatibility.html`、`/tools/ai-streaming-matrix.html`、`/tools/free-vpn-selector.html`：纯交互式计算与检索工具页。
- `/reports/`：Dark Network Observatory 数据可视化仪表盘页。
- `/about/`、`/about/methodology.html`、`/about/disclosure.html`、`/about/privacy.html`、`/about/sitemap.html`：信任规范、法律声明与 HTML 网站地图页。
- `/404.html`：错误引导页。

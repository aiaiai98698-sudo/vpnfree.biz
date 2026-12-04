# 关键词规划与 SEO/GEO 映射 (KEYWORD-MAP.md)

**优先级标记说明：** 当前未导入第三方商业搜索量工具或 Google Search Console 真实曝光数据，所有关键词优先级均标记为 `战略估计`，存储在 `data/keywords/keywords.json` 中，共覆盖 13 个核心分类。

## 核心主题集群与 URL 归属
1. **免费 VPN 核心词**：`/free-vpn/`、`/free-vpn/recommendations-2026.html`、`/tools/free-vpn-selector.html`
2. **免费 VPN 风险与对比**：`/free-vpn/security-privacy-risks.html`、`/free-vpn/free-vs-paid.html`、`/free-vpn/vpn-vs-airport.html`
3. **机场推荐与主推品牌**：`/airport/`、`/reviews/gsy.html`、`/pricing/gsy.html`
4. **品牌实体词（33 家）**：`/brands/` 及 `/brands/<slug>.html`
5. **价格与套餐决策**：`/pricing/`、`/tools/plan-comparator.html`、`/tools/traffic-calculator.html`
6. **客户端与教程**：`/clients/`、`/clients/clash-verge-rev.html`、`/clients/v2rayn.html`、`/clients/shadowrocket.html`
7. **技术与排障**：`/knowledge/iepl-iplc-bgp.html`、`/knowledge/traffic-multiplier.html`、`/troubleshooting/node-timeout.html`

## 持续增长接口
使用 `node scripts/import-search-console.mjs <gsc-export.csv>` 可直接解析 Google Search Console / Bing Webmaster Tools 导出的查询报表，自动识别高曝光低点击页面与多页面关键词竞争。

# 数据质量规范与校验记录 (DATA-QUALITY.md)

## 核心数据质量规则
1. **唯一标识校验**：33 家品牌 `brand_id` 与 `slug` 严格唯一（`npm run audit:brands`）。
2. **套餐周期隔离**：230 条套餐记录中，月付、季付、半年付、年付、两年付、三年付、一次性付费及 1 年总流量套餐独立存储；一次性流量包禁止换算为 `monthly_equivalent`（`npm run audit:pricing`）。
3. **推广链接集中管理**：33 家推广入口集中存储于 `data/affiliate/links.json`，光速云主推链接 `https://sahude.gsyvipaff.com/#/?code=keqgvT5Y` 完整无误；快狸重复前缀已修正。
4. **历史与缺失隔离**：灵动云、浪网、边缘节点、宇宙云标记为 `historical_status: "historical"`，不进入当前商业推荐榜；缺失协议或完整价格表的字段统一标记为 `待核实`。
5. **测速来源声明**：`data/tests/speedtests.json` 中 18 条记录均标注 `is_independent_measurement: false`、`source_type: "user_provided_text"`。

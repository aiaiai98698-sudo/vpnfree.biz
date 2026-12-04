# 上线前 SEO 基础设施基线审计 (prelaunch-seo-audit.md)

**审计日期：** 2026-12-04  
**正式域名：** `https://vpnfree.biz`  
**站点状态：** 本地静态构建已完成，尚未部署至正式 Apache 生产主机，尚未提交至搜索引擎站长平台（生产状态与平台收录均为 `unknown / awaiting-deployment`）。

## 1. 技术栈与基础设施基线
- **框架与版本：** VitePress 1.6.4 + Vue 3 + Pagefind 1.6.0
- **构建命令：** `npm run build`（输出目录 `docs/.vitepress/dist/`）
- **QA 命令：** `npm run qa`（6 项基础审计 + 构建 + Pagefind + 三层万字门槛 + 上线前全站验收）
- **URL 规范：** 统一采用 `https://vpnfree.biz/...` 绝对路径与 `.html` 静态尾缀（`cleanUrls: false`），不依赖 Apache `mod_rewrite`。
- **历史资产保护：** 保留全部 92 个已建页面、33 家品牌数据库（230 档套餐）及 33 篇万字级核心正文（7 一级 + 17 二级 + 9 三级 + 首页万字正文）。

# 网站架构设计 (SITE-ARCHITECTURE.md)

## 1. 信息架构与八大一级入口
1. **首页 (`/`)**：原创简白科技编辑风入口，串联免费 VPN、光速云主推、33 家品牌库、客户端指南与 7 大交互工具。
2. **免费 VPN (`/free-vpn/`)**：面向免费 VPN 自然搜索流量，严格区分免费套餐、试用、退款期与机场代理。
3. **机场推荐 (`/airport/`)**：商业决策与消费引导中枢，串联光速云深度评测、价格表、横向对比与风险情报。
4. **品牌数据库 (`/brands/`)**：33 家编号品牌全量档案库，支持搜索、筛选、状态标记与独立详情页。
5. **客户端 (`/clients/`)**：覆盖 Windows、Android、iOS、macOS、Linux、OpenWrt 六大平台。
6. **教程与诊断 (`/tutorials/`, `/troubleshooting/`)**：订阅导入、TUN 模式、节点超时排查等实操内容。
7. **网络知识 (`/knowledge/`, `/network/`)**：IEPL/IPLC/BGP 线路、流量倍率、AI/流媒体兼容性、协议原理。
8. **测试与工具 (`/tools/`, `/reports/`)**：Pagefind 全文搜索、套餐比较器、流量计算器、客户端兼容性查询、网络性能实验室、AI/流媒体矩阵、免费 VPN 选择器。

## 2. 技术栈与 URL 策略
- **VitePress 1.x + Vue 3 + Pagefind**：纯静态 HTML 输出至 `docs/.vitepress/dist/`。
- **URL 策略**：保留 `.html` 尾缀（`cleanUrls: false`），确保在未启用 `mod_rewrite` 的 Apache 虚拟主机上 100% 正常访问，本地 `vitepress preview` 与生产环境完全一致。
- **双视觉体系**：正文采用简白科技编辑风（深海军蓝 `#0F172A` + 科技蓝 `#2563EB`），实验室图表与性能报告采用深色观测台风格（`#0B1120`）。

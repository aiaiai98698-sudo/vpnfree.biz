# 全站二级专题升级前审计与总索引 (secondary-topic-audit.md)

**审计日期：** 2026-12-03  
**项目域名：** `vpnfree.biz`（VPN免费）  
**统计脚本：** `scripts/audit-secondary-content.mjs`（解析 `[data-topic-content]`，排除表格、代码块、标题、导航、推广声明与交互组件，仅统计 `\p{Script=Han}` 有效汉字）。

---

## 1. 全站 17 个二级 Topic Hub 清单与升级前基线

| 优先级 | 专题名称 | 所属一级专题 | 规范 URL | 主关键词（战略估计） | 升级前有效汉字 | 差额 |
|---|---|---|---|---|---:|---:|
| **S** | 2026 免费 VPN 推荐与比较 | `/free-vpn/` | `/free-vpn/recommendations-2026.html` | 2026 免费 VPN 推荐 | 1,281 | 8,719 |
| **S** | VPN 与机场代理的本质区别 | `/free-vpn/` | `/free-vpn/vpn-vs-airport.html` | VPN 和机场的区别 | 1,172 | 8,828 |
| **S** | 光速云机场深度评测 | `/airport/` | `/reviews/gsy.html` | 光速云机场评测 | 1,793 | 8,207 |
| **S** | 重点机场品牌横向对比 | `/airport/` | `/comparisons/` | 机场横向对比 | 212 | 9,788 |
| **A** | 免费 VPN 安全性与隐私风险 | `/free-vpn/` | `/free-vpn/security-privacy-risks.html` | 免费 VPN 安全吗 | 1,551 | 8,449 |
| **A** | 免费 VPN 与付费 VPN 区别 | `/free-vpn/` | `/free-vpn/free-vs-paid.html` | 免费 VPN 付费 VPN 区别 | 1,014 | 8,986 |
| **A** | 各平台免费 VPN 选择指南 | `/free-vpn/` | `/free-vpn/platforms.html` | 电脑手机免费 VPN | 1,276 | 8,724 |
| **A** | 光速云套餐价格指南 | `/pricing/` | `/pricing/gsy.html` | 光速云套餐价格 | 205 | 9,795 |
| **A** | 机场风险情报与避坑指南 | `/airport/` | `/risk/` | 机场跑路避坑 | 1,858 | 8,142 |
| **A** | 代理连接故障诊断中心 | `/tutorials/` | `/troubleshooting/` | 机场连接故障排查 | 480 | 9,520 |
| **A** | 代理协议原理与底层架构 | `/knowledge/` | `/network/` | VLESS Trojan 协议原理 | 1,083 | 8,917 |
| **A** | Windows 代理客户端指南 | `/clients/` | `/clients/windows.html` | Windows 代理客户端 | 1,371 | 8,629 |
| **A** | Android 代理客户端指南 | `/clients/` | `/clients/android.html` | Android 代理客户端 | 917 | 9,083 |
| **A** | iOS / iPadOS 代理客户端指南 | `/clients/` | `/clients/ios.html` | iPhone 代理客户端 | 865 | 9,135 |
| **B** | macOS 代理客户端指南 | `/clients/` | `/clients/macos.html` | macOS 代理客户端 | 752 | 9,248 |
| **B** | Linux 代理客户端指南 | `/clients/` | `/clients/linux.html` | Linux 代理客户端 | 663 | 9,337 |
| **B** | OpenWrt 软路由代理指南 | `/clients/` | `/clients/openwrt.html` | OpenWrt 软路由客户端 | 836 | 9,164 |

---

## 2. 现有三级长尾文章与实体页面归属（不批量重写）

- **客户端与操作三级文章**：`/clients/clash-verge-rev.html`、`/clients/v2rayn.html`、`/clients/shadowrocket.html`、`/tutorials/subscription-import.html`、`/tutorials/tun-vs-system-proxy.html`、`/troubleshooting/node-timeout.html`
- **技术与线路三级文章**：`/knowledge/iepl-iplc-bgp.html`、`/knowledge/traffic-multiplier.html`、`/knowledge/ai-streaming-compatibility.html`
- **品牌实体档案页**：`/brands/<slug>.html`（共 33 页）

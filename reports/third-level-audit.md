# 全站三级长尾文章与品牌实体审计报告 (third-level-audit.md)

**审计日期：** 2026-12-03  
**项目域名：** `vpnfree.biz`（VPN免费）  
**统计脚本：** `scripts/audit-third-level-content.mjs`（解析 `[data-content-body]`，排除表格、代码块、标题、导航、推广声明与交互组件，仅统计 `\p{Script=Han}` 有效汉字）。

---

## 1. 适用万字门槛的 9 篇三级长尾深度文章基线

| 文章 ID | 优先级 | 上级专题 | 类型 | 规范 URL | 主关键词（战略估计） | 升级前汉字 | 差额 |
|---|---|---|---|---|---|---:|---:|
| L3-01 | **S** | `/clients/` | 操作教程 | `/clients/clash-verge-rev.html` | Clash Verge Rev 教程 | 1,385 | 8,615 |
| L3-02 | **A** | `/clients/` | 操作教程 | `/clients/v2rayn.html` | v2rayN 教程 | 1,290 | 8,710 |
| L3-03 | **S** | `/clients/` | 操作教程 | `/clients/shadowrocket.html` | Shadowrocket 小火箭教程 | 1,292 | 8,708 |
| L3-04 | **S** | `/tutorials/` | 操作教程 | `/tutorials/subscription-import.html` | 机场订阅导入教程 | 942 | 9,058 |
| L3-05 | **A** | `/tutorials/` | 知识解释 | `/tutorials/tun-vs-system-proxy.html` | TUN 模式和系统代理区别 | 892 | 9,108 |
| L3-06 | **S** | `/troubleshooting/` | 故障诊断 | `/troubleshooting/node-timeout.html` | 机场节点超时排查 | 1,236 | 8,764 |
| L3-07 | **A** | `/knowledge/` | 技术研究 | `/knowledge/iepl-iplc-bgp.html` | IEPL IPLC BGP 区别 | 1,419 | 8,581 |
| L3-08 | **A** | `/knowledge/` | 知识解释 | `/knowledge/traffic-multiplier.html` | 机场流量倍率计算 | 1,226 | 8,774 |
| L3-09 | **S** | `/knowledge/` | 场景研究 | `/knowledge/ai-streaming-compatibility.html` | ChatGPT 流媒体解锁兼容性 | 1,215 | 8,785 |

---

## 2. 品牌实体档案页与深度评测页职责边界（第 04、11.1 节）

- **旗舰品牌深度评测页**：`/reviews/gsy.html`（光速云深度评测）已在二级升级阶段完成万字级建设（12,563 有效汉字）。
- **品牌实体档案页（33 页）**：`/brands/<slug>.html`（01 光速云至 33 边缘节点）属于**实体知识页（Entity Page）**，承担标准化档案、套餐价格、AI/流媒体矩阵、历史测速记录与冲突留档展示，依据第 11.1 节“实体索引或交易详情采用与用户任务相匹配的长度”列为已审查实体页，不强制扩写为万字长文，避免与 `/brands/`、`/reviews/gsy.html` 及 `/comparisons/` 产生关键词内耗。

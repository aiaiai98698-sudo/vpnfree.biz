<div align="center">
  <img src="./docs/public/logos/site-avatar.webp" alt="VPN免费 Logo" width="84" height="84" style="border-radius: 50%;" />
  <h1>VPN免费 · vpnfree.biz</h1>
  <p><strong>中文 VPN、机场代理、网络协议、第三方客户端教程与数据透明评测平台</strong></p>
  <p>
    <img src="https://img.shields.io/badge/VitePress-1.6.4-2563EB?style=flat-square&logo=vitepress" alt="VitePress" />
    <img src="https://img.shields.io/badge/Vue-3-10B981?style=flat-square&logo=vuedotjs" alt="Vue 3" />
    <img src="https://img.shields.io/badge/Pagefind-1.6.0-0F172A?style=flat-square" alt="Pagefind" />
    <img src="https://img.shields.io/badge/Pages-92_HTML-2563EB?style=flat-square" alt="92 Pages" />
    <img src="https://img.shields.io/badge/Brands-33_Archive-0EA5E9?style=flat-square" alt="33 Brands" />
  </p>
</div>

---

## 项目概览

**VPN免费（`vpnfree.biz`）** 是一个面向中文用户的网络服务知识与评测平台。全站采用 **“简白科技编辑风 + Dark Network Observatory 深色性能观测台”** 双视觉体系，基于结构化 JSON 数据底座驱动页面、交互工具与 SEO/GEO/AEO 基础设施，严格区分「已核实资料」「品牌资料声称」「用户提供历史记录」与「待核实」边界。

### 核心数据规模（已通过 `npm run qa` 校验）
- **静态页面规模**：**92 个静态 HTML 页面**（`sitemap.xml` 收录 **90 个**可索引规范 URL，排除 `404.html` 与 `noindex` 搜索页）
- **万字级深度内容矩阵**：首页（`10,065` 字）+ **7 个一级 Pillar Page** + **17 个二级 Topic Hub** + **9 篇三级长尾深度文章**，全部通过 `>= 10,000` 纯汉字门槛自动化校验
- **结构化品牌与套餐底座**：**33 家机场品牌档案**（含 14 家商业展示顺序、11 家独立品牌深度评测、4 家 `historical` 历史归档隔离）与 **230 档全周期套餐记录**
- **客户端与免费 VPN 库**：覆盖 **6 大平台**（Windows / Android / iOS / macOS / Linux / OpenWrt）**25 款第三方客户端**资料与 **6 款合规免费 VPN** 档案
- **站内中文全文检索**：基于 Pagefind 构建，通过 `data-pagefind-body` 降噪精准索引 **90 个正文页面 / 80,952 个词条**

---

## 交互工具与核心组件

| 组件 | 对应页面 | 核心能力 |
|---|---|---|
| `PagefindSearch.vue` | `/tools/search.html` | 本地静态中文全文搜索（支持关键词摘要与移动端检索） |
| `BrandDatabase.vue` | `/brands/` | 33 家品牌实时搜索、状态隔离筛选、客户端模式筛选与价格排序 |
| `PlanComparator.vue` | `/tools/plan-comparator.html` | 230 档套餐跨周期对比与每 GB 单位成本计算（隔离一次性包与定制版） |
| `TrafficCalculator.vue` | `/tools/traffic-calculator.html` | 按视频画质、AI 使用、网页办公与节点倍率估算月度流量需求 |
| `ClientCompatibility.vue` | `/tools/client-compatibility.html` | 按系统、协议与订阅格式查询客户端与机场兼容状态 |
| `NetworkLab.vue` | `/reports/` | Dark Network Observatory 风格历史测速观测台（明示非晚高峰来源） |
| `AiStreamingMatrix.vue` | `/tools/ai-streaming-matrix.html` | ChatGPT、Claude、Gemini、Netflix 等 AI 与流媒体支持矩阵 |
| `FreeVpnSelector.vue` | `/tools/free-vpn-selector.html` | 按免注册、不限流量、独立审计条件筛选合规免费 VPN |
| `AffiliateCta.vue` | 全站商业评测/档案 | 集中读取推广配置，统一输出 `rel="nofollow sponsored noopener"` 与佣金声明 |

---

## 技术栈与目录结构

```text
vpnfree.biz/
├── docs/                       # VitePress 内容与主题工程
│   ├── .vitepress/
│   │   ├── config.mts          # 导航、侧边栏、Sitemap、Pagefind 降噪与静态 JSON-LD 注入
│   │   └── theme/              # Site DNA、Layout.vue（面包屑/阅读进度条）与 9 个 Vue 组件
│   ├── public/                 # 静态资源（.htaccess、robots.txt、头像、光速云实测图）
│   ├── free-vpn/               # 免费 VPN 专题与深度指南
│   ├── airport/                # 机场推荐指南
│   ├── brands/                 # 33 家机场品牌数据库与独立档案页
│   ├── reviews/                # 11 家重点品牌独立深度评测中心
│   ├── pricing/                # 套餐价格比较专题
│   ├── clients/                # 六大平台第三方代理客户端指南与教程
│   ├── tutorials/              # 订阅导入与 TUN/系统代理教程
│   ├── troubleshooting/        # 代理连接故障诊断与超时排查
│   ├── knowledge/ & network/   # IEPL/IPLC/BGP、流量倍率、AI/流媒体与协议原理
│   ├── tools/ & reports/       # 交互工具中心与网络性能实验室
│   └── about/                  # 关于本站、评测方法、推广声明、隐私政策与 HTML 地图
├── data/                       # 统一结构化 JSON 数据底座（品牌/套餐/推广/客户端/测速/历史/关键词）
├── scripts/                    # 12 个自动化脚本（品牌/套餐/链接/SEO/Schema/三层万字/上线前验收/IndexNow）
└── reports/                    # 各阶段审计报告、URL 清单与站长平台接入指南
```

---

## 快速开始与质量验收

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器
npm run dev

# 3. 运行全站自动化 QA 流水线（6项基础审计 + 静态构建 + Pagefind + 三层万字验收 + 上线前全站验收）
npm run qa

# 4. 本地预览最终静态构建产物 (http://localhost:4173/)
npm run preview
```

---

## Apache 静态部署

1. 执行 `npm run build` 生成静态产物至 `docs/.vitepress/dist/`。
2. 将 `docs/.vitepress/dist/` 内全部内容（包含 `.htaccess`、`sitemap.xml`、`robots.txt`、`404.html`、`pagefind/`）上传至 Apache 站点根目录。
3. 本站采用 `.html` 静态路由（`cleanUrls: false`），**无需开启 `mod_rewrite`** 即可直接运行。
4. 站长平台接入（Google Search Console、Bing Webmaster Tools、百度、神马）与 IndexNow 操作步骤详见 [reports/search-platform-setup.md](./reports/search-platform-setup.md)。

---

## 联系与透明度

- **官方网站**：`https://vpnfree.biz`
- **Telegram 联系与纠错**：`@XXFF555333`
- **商业透明度**：本站包含商业推广链接（统一标记 `rel="nofollow sponsored noopener"`），商业主推顺序与展示位不代表独立实测性能排名第一。

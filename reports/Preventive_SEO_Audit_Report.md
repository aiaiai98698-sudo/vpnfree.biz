# 高级预防性 SEO 与 GEO 全站审计报告 (`Preventive_SEO_Audit_Report.md`)

**审计对象：** `vpnfree.biz`（构建产物 `docs/.vitepress/dist/`，共 92 个静态 HTML 页面）  
**审计日期：** 2026-12-04  
**审计模式：** 只读审计（未修改任何站点源码、配置或内容文件）

---

## 1. 核心健康评分表（0–100 分）

| 审计维度 | 权重占比 | 得分 | 核心诊断说明 |
|---|---:|---:|---|
| **索引与抓取机制** | 25% | **96** | `robots.txt`、`sitemap.xml`（90 个规范 URL，排除 404 与搜索页）、92 页自引用 HTTPS Canonical 全部 `PASS`；仅 `robots.txt` 中 `Disallow: /tools/search` 建议同步明确 `.html` 及 `noindex` 控制。 |
| **站群风控与合规** | 25% | **65** | 无共用 GA4/百度统计/AdSense ID，无物理路径泄露（`PASS`）；但发现 **2 处**历史记录纯文本 URL 被 Markdown 自动识别为外链，既未加 `rel="nofollow sponsored noopener"` 又粘连了中文标点，触发外链风控红线。 |
| **内容深度与 GEO** | 20% | **84** | 首页与 33 篇一/二/三级核心页面均达 10,065–15,954 纯汉字且具备 Answer-First 与 `<table>` 对比表；但 33 个 `/brands/*.html` 实体页字数在 633–1,143 汉字且 H2 骨架高度一致（模板指纹），且全站未使用 `<details>/<summary>` 包裹 FAQ。 |
| **E-E-A-T 与信任** | 15% | **95** | 具备完整的 `/about/`、`/about/methodology.html`、`/about/disclosure.html`、`/about/privacy.html` 信任页面与 Telegram 联系方式；无虚假星级评分或虚构用户评价；2026-10-19 测速均明确标注非独立实测边界（`PASS`）。 |
| **Schema 与 SERP** | 15% | **35** | 全站 92 页 `title` 与 `description` 0 重复（`PASS`）；但构建后的静态 HTML 中 `<script type="application/ld+json">` **全部为空标签**（`Unexpected end of JSON input`），导致爬虫无法读取结构化数据；且全站缺少 `FAQPage` Schema。 |
| **综合总分** | **100%** | **77.4** | 基础抓取与长文厚度极强，但存在 **2 项 P0 级技术渲染/外链红线**，修复后可快速提升至 93+ 分。 |

---

## 2. 漏洞与降权风险清单

### 🚨 P0（致命红线 — 立即修复）

1. **静态 HTML 中 JSON-LD 结构化数据输出为空**
   - **证据位置：** `docs/.vitepress/dist/` 下全部 91 个含 Schema 页面（如 `/index.html`、`/reviews/gsy.html`、`/brands/gsy.html`、`Layout.vue` 中 `<component :is="'script'" type="application/ld+json" v-html="jsonLdScript" />`）。
   - **抓取实测：** 解析构建后 HTML 内所有 `<script type="application/ld+json">` 均返回 `Unexpected end of JSON input`（内容为空）。
   - **影响机制：** 搜索引擎爬虫与 AI 引擎在首轮静态 HTML 抓取阶段无法提取 `Organization`、`WebSite`、`BreadcrumbList`、`Article`、`ItemList`、`SoftwareApplication` 与 `HowTo` 实体关系，削弱富媒体摘要与 GEO 实体识别。
   - **修复建议：** 放弃在 Vue 组件模板中使用 `<component :is="'script'" v-html="..." />`，改在 `docs/.vitepress/config.mts` 的 `transformPageData(pageData)` 钩子中通过 `pageData.frontmatter.head.push(['script', { type: 'application/ld+json' }, JSON.stringify(...)])` 注入静态 `<head>`。

2. **两处商业推广外链缺失 `rel="nofollow sponsored noopener"` 且 URL 粘连中文字符**
   - **证据位置：**
     - `/brands/firefly.html`：`href="https://vip02.fireflyaff.com/#/?code=jTp9wSgZ%EF%BC%89%E4%B8%8E%E5%AD%A39%E6%8A%98/%E5%8D%8A%E5%B9%B485%E6%8A%98/%E5%B9%B48%E6%8A%98%E7%AD%89%E5%8E%86%E5%8F%B2%E6%8A%98%E6%89%A3%E5%8F%A3%E5%BE%84%E3%80%82"`
     - `/brands/kuaili.html`：`href="https://work.kuailicloud.cc/#/?code=AiqyM8oG%EF%BC%9B%E5%B9%B4%E4%BB%98"`
   - **成因分析：** `data/history/price-history.json` 中的纯文本记录被 `generate-brand-pages.mjs` 直接写入 Markdown 正文，`markdown-it` 自动链接识别将紧跟其后的中文括号、句号一同编入 `<a>` 标签，且未附加 `rel="nofollow sponsored noopener"`。
   - **影响机制：** 违反 Google 商业外链（Paid/Affiliate Links）规范，存在权重流失及商业外链连坐风控风险，同时产生畸形 404 外链。
   - **修复建议：** 在 `data/history/price-history.json` 或 `scripts/generate-brand-pages.mjs` 中将历史冲突说明里的 URL 用反引号 `` `...` `` 包裹（作为纯代码文本展示而非可点击外链），或显式渲染为带 `rel="nofollow sponsored noopener"` 的合法链接。

### ⚠️ P1（高危隐患 — 本周修复）

3. **33 个品牌实体页（`/brands/<slug>.html`）存在统一模板指纹与偏薄内容**
   - **证据位置：** `/brands/gsy.html`（1,143 汉字）至 `/brands/kexinyun.html`（633 汉字）共 33 个页面，H2 结构高度一致（`1. 基础档案与技术参数` → `2. 套餐价格与流量记录` → `3. AI 工具与流媒体兼容性记录` → `4. 历史测速资料` → `5. 适用人群、限制与风险提示`）。
   - **影响机制：** 33 个页面共享相同 H2 骨架且纯正文字数低于 1,500 字，在搜索引擎质量算法下容易呈现“模板指纹”特征，并与对应品牌的 `/reviews/<slug>.html` 形成主题竞争。
   - **修复建议：** 对缺少完整数据的品牌页设置差异化章节或补充真实背景解读；对已有万字级/深度评测的品牌，明确 `/brands/<slug>.html` 作为纯结构化数据卡片页的 `canonical` 或进一步丰富其档案专属背景分析，降低跨页结构雷同度。

### 🟡 P2（优化机会 — 规划修复）

4. **全站缺少 `<details>/<summary>` 结构化 FAQ 交互标记与 `FAQPage` Schema**
   - **证据位置：** 全站 92 页 `detailsFaqCount = 0`、`faqSchemaCount = 0`（如 `/index.html`、`#sec-faq`、各万字长文文末 FAQ 均使用 `<h3>` + `<p>`）。
   - **修复建议：** 在不破坏静态 HTML 可读性的前提下，为重点页面文末问答增加语义化 `<details>/<summary>`（默认可展开或结合 CSS），并在 `transformPageData` 中同步生成与可见问答 100% 一致的 `FAQPage` JSON-LD。

5. **`/tools/search.html` 建议补充 `<meta name="robots" content="noindex,follow">` 与 `robots.txt` 精确匹配**
   - **证据位置：** `docs/public/robots.txt` 当前为 `Disallow: /tools/search`，而页面实际路径为 `/tools/search.html`。
   - **修复建议：** 在 `docs/tools/search.md` 的 frontmatter 中增加 `head: [['meta', { name: 'robots', content: 'noindex,follow' }]]` 双重保险（并确保其继续排除在 `sitemap.xml` 外）。

---

## 3. 逐项合规检查摘要（PASS 项目）

- **Robots & Sitemap (`PASS`)**：`sitemap.xml` 共 90 个 URL，无 `404.html`、无 `tools/search.html`，全部对应 `200` 规范路径。
- **Canonical 矩阵 (`PASS`)**：92 个页面 100% 拥有 `https://vpnfree.biz/...` 自引用绝对 Canonical，0 缺失、0 指向首页或非 HTTPS。
- **Title & Description (`PASS`)**：92 个页面 0 重复 Title、0 重复 Meta Description。
- **空链接与内链 (`PASS`)**：全站 0 个空 `href` 的 `<a>` 标签，0 个站内断链。
- **追踪脚本与物理路径泄露 (`PASS`)**：未发现共用 GA4/百度统计/AdSense ID，未发现 `C:\Users\Pro User` 等本机物理路径泄露。
- **核心正文 SSR 可读性 (`PASS`)**：首页与 33 篇一/二/三级核心专题正文（10,065–15,954 汉字）全部直接存在于静态 HTML 中，不依赖客户端 JS 渲染。

---

## 4. 终极改造行动 SOP（Top 5 · 按 ROI 排序）

1. **[ROI #1 / P0]** 将 JSON-LD 注入逻辑从 `Layout.vue` 迁移至 `docs/.vitepress/config.mts` 的 `transformPageData`，确保 91 个静态 HTML 页面 `<head>` 中输出完整可解析的 JSON-LD。
2. **[ROI #2 / P0]** 修复 `data/history/price-history.json` 与 `scripts/generate-brand-pages.mjs` 中 `firefly` 与 `kuaili` 历史纯文本 URL 被自动链接化的问题，消除无 `nofollow sponsored` 的畸形外链。
3. **[ROI #3 / P1]** 治理 33 个 `/brands/*.html` 实体页的 H2 模板指纹（增加差异化品牌背景解读与数据对比分析，或与 `/reviews/` 形成明确互补分工）。
4. **[ROI #4 / P2]** 为首页及核心评测/指南页的可见 FAQ 补充 `FAQPage` JSON-LD 与语义化 `<details>/<summary>` 标记。
5. **[ROI #5 / P2]** 在 `docs/tools/search.md` 增加 `noindex,follow` 元标签并核对 Apache 生产环境下的 HTTP 301/404 与 HTTPS 响应头。

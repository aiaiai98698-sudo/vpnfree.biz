# 多平台搜索引擎接入与人工上线操作指南 (search-platform-setup.md)

**正式域名：** `https://vpnfree.biz`  
**XML Sitemap 地址：** `https://vpnfree.biz/sitemap.xml`  
**Robots 地址：** `https://vpnfree.biz/robots.txt`  
**HTML 网站地图：** `https://vpnfree.biz/about/sitemap.html`

> **重要声明：** 提交 Sitemap 或 IndexNow 请求仅代表“平台接收请求”，不等于已经抓取、正式收录或获得排名。当前本地尚未执行任何外部平台提交。

---

## 1. 上线前必须先完成的 Apache 生产部署
1. 运行 `npm run qa` 确认本地零错误通过。
2. 将 `docs/.vitepress/dist/` 目录下的**全部文件与隐藏文件**（含 `.htaccess`、`sitemap.xml`、`robots.txt`、`404.html`、`pagefind/`、`_assets/`、`images/`、`logos/`）上传至 Apache 站点根目录。
3. 开启正式域名的 HTTPS 证书，并配置 HTTP → HTTPS 与 `www.vpnfree.biz` → `vpnfree.biz`（或反之）的 301 永久重定向。
4. 线上抽检以下 URL 返回预期 HTTP 状态：
   - `https://vpnfree.biz/` → `200 OK`
   - `https://vpnfree.biz/sitemap.xml` → `200 OK` (`application/xml`)
   - `https://vpnfree.biz/robots.txt` → `200 OK` (`text/plain`)
   - `https://vpnfree.biz/non-existent-test-url` → `404 Not Found`

---

## 2. 四大搜索平台接入与验证清单（人工操作）

### 2.1 Google Search Console
- **平台入口：** `https://search.google.com/search-console`
- **推荐验证方式：** DNS TXT 记录（域资源 `vpnfree.biz`）或 HTML Meta 标签（通过环境变量 `GSC_VERIFICATION` 注入构建：`GSC_VERIFICATION="你的真实Token" npm run build`）。
- **提交入口：** 在「站点地图 (Sitemaps)」中提交 `sitemap.xml`（完整地址 `https://vpnfree.biz/sitemap.xml`），随后使用「网址检查」抽检首页、`/free-vpn/`、`/reviews/gsy.html`。

### 2.2 Bing Webmaster Tools & IndexNow
- **平台入口：** `https://www.bing.com/webmasters`
- **推荐验证方式：** 可直接从已验证的 Google Search Console 导入，或通过环境变量 `BING_VERIFICATION` 注入 `msvalidate.01`。
- **提交入口：** 在 Sitemaps 提交 `https://vpnfree.biz/sitemap.xml`。
- **IndexNow（可选）：** 在平台生成 Key 后，将 `<KEY>.txt` 放置于 `docs/public/` 重新构建并部署，然后本地执行：
  ```powershell
  $env:INDEXNOW_KEY="你的真实Key"; node scripts/submit-indexnow.mjs --dry-run
  # 确认无误后执行真实提交：
  $env:INDEXNOW_KEY="你的真实Key"; node scripts/submit-indexnow.mjs --submit
  ```

### 2.3 百度搜索资源平台
- **平台入口：** `https://ziyuan.baidu.com/`
- **验证方式：** 添加 `https://vpnfree.biz`，选择 HTML 标签验证时通过 `BAIDU_VERIFICATION` 环境变量构建，或将平台下载的验证文件放入 `docs/public/`。
- **提交入口：** 仅在当前账号已获得对应权限时，在平台后台提交 `https://vpnfree.biz/sitemap.xml`。

### 2.4 神马站长平台 / UC / 夸克
- **平台入口：** `https://zhanzhang.sm.cn/`（具体当前可用功能以平台登录后实际权限为准）。
- **验证方式：** 仅在平台明确提供 `shenma-site-verification` Token 时，通过环境变量 `SHENMA_VERIFICATION` 注入，不自行编造占位符。

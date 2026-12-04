# Apache 静态部署指南 (DEPLOYMENT.md)

## 1. 构建产物位置
执行以下命令生成完整静态站点与 Pagefind 全文索引：
```bash
npm run build
```
构建输出目录为：`docs/.vitepress/dist/`

## 2. 上传与部署步骤
1. 将 `docs/.vitepress/dist/` 目录下的**全部内容**（包含隐藏文件 `.htaccess`、`_assets/`、`pagefind/`、`sitemap.xml`、`robots.txt`）上传至 Apache 虚拟主机的站点根目录（如 `public_html/` 或 `/var/www/vpnfree.biz/`）。
2. 确保站点已配置有效的 HTTPS 证书（推荐 Let's Encrypt / Cloudflare Full Strict）。
3. 本站采用 `.html` 静态路径（`cleanUrls: false`），**不依赖** Apache `mod_rewrite`，在标准静态主机上即可直接访问。
4. 验证以下关键路径返回 HTTP 200：
   - `https://vpnfree.biz/`
   - `https://vpnfree.biz/sitemap.xml`
   - `https://vpnfree.biz/robots.txt`
   - `https://vpnfree.biz/tools/search.html`
   - `https://vpnfree.biz/pagefind/pagefind.js`
5. 验证不存在路径返回 HTTP 404 并渲染 `/404.html`。

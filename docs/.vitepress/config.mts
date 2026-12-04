import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vitepress'

const SITE_URL = 'https://vpnfree.biz'
const brandsData = JSON.parse(fs.readFileSync(path.resolve('data/brands/brands.json'), 'utf8'))
const clientsData = JSON.parse(fs.readFileSync(path.resolve('data/clients/clients.json'), 'utf8'))

const sectionLabels: Record<string, string> = {
  'free-vpn': '免费 VPN',
  airport: '机场推荐',
  brands: '品牌数据库',
  reviews: '深度评测',
  comparisons: '横向对比',
  pricing: '价格比较',
  clients: '客户端',
  tutorials: '配置教程',
  troubleshooting: '故障诊断',
  knowledge: '网络知识',
  network: '网络协议',
  reports: '网络性能实验室',
  risk: '风险情报',
  tools: '测试与工具',
  about: '关于与声明'
}

export default defineConfig({
  lang: 'zh-CN',
  title: 'VPN免费',
  description: 'VPN免费 (vpnfree.biz) — 中文 VPN、机场代理、网络服务评测、客户端教程与技术知识综合平台',
  cleanUrls: false,
  lastUpdated: true,
  ignoreDeadLinks: false,

  head: [
    ['link', { rel: 'icon', type: 'image/webp', href: '/logos/site-avatar.webp' }],
    ['meta', { name: 'theme-color', content: '#0F172A' }],
    ['meta', { property: 'og:site_name', content: 'VPN免费 (vpnfree.biz)' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;600;700&display=swap' }]
  ],

  sitemap: {
    hostname: SITE_URL,
    transformItems(items) {
      return items.filter(
        (item) =>
          !item.url.includes('404') &&
          !item.url.includes('tools/search')
      )
    }
  },

  transformHtml(code, id) {
    if (id.endsWith('404.html') || id.endsWith('search.html')) return code
    return code.replace(/<div([^>]*class="[^"]*\bvp-doc\b[^"]*")/, '<div data-pagefind-body$1')
  },

  transformPageData(pageData) {
    const relativePath = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '.html')
    const urlPath = `/${relativePath === 'index.html' ? '' : relativePath}`
    const canonicalUrl = `${SITE_URL}${urlPath}`

    const shareImage = urlPath === '/reviews/gsy.html'
      ? `${SITE_URL}/images/gsy/photo_2026-08-19_12-13-01.jpg`
      : `${SITE_URL}/logos/site-avatar.webp`

    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push(
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:title', content: pageData.title || 'VPN免费 (vpnfree.biz)' }],
      ['meta', { property: 'og:description', content: pageData.description || '中文 VPN、机场代理、客户端教程与网络技术综合评测平台' }],
      ['meta', { property: 'og:type', content: pageData.relativePath === 'index.md' ? 'website' : 'article' }],
      ['meta', { property: 'og:image', content: shareImage }],
      ['meta', { name: 'twitter:card', content: 'summary' }],
      ['meta', { name: 'twitter:title', content: pageData.title || 'VPN免费 (vpnfree.biz)' }],
      ['meta', { name: 'twitter:description', content: pageData.description || '中文 VPN、机场代理、客户端教程与网络技术综合评测平台' }],
      ['meta', { name: 'twitter:image', content: shareImage }]
    )

    if (pageData.relativePath === 'index.md') {
      if (process.env.GSC_VERIFICATION) pageData.frontmatter.head.push(['meta', { name: 'google-site-verification', content: process.env.GSC_VERIFICATION }])
      if (process.env.BING_VERIFICATION) pageData.frontmatter.head.push(['meta', { name: 'msvalidate.01', content: process.env.BING_VERIFICATION }])
      if (process.env.BAIDU_VERIFICATION) pageData.frontmatter.head.push(['meta', { name: 'baidu-site-verification', content: process.env.BAIDU_VERIFICATION }])
      if (process.env.SHENMA_VERIFICATION) pageData.frontmatter.head.push(['meta', { name: 'shenma-site-verification', content: process.env.SHENMA_VERIFICATION }])
    }

    if (pageData.relativePath === '404.md') return

    const org = {
      '@type': 'Organization',
      name: 'VPN免费 (VPNFREE)',
      url: SITE_URL,
      logo: `${SITE_URL}/logos/site-avatar.webp`,
      sameAs: ['https://t.me/XXFF555333']
    }

    const parts = urlPath.replace(/\.html$/, '').replace(/\/$/, '').split('/').filter(Boolean)
    const breadcrumbs = [{ label: '首页', href: '/' }]
    if (parts.length > 0 && sectionLabels[parts[0]]) {
      breadcrumbs.push({ label: sectionLabels[parts[0]], href: `/${parts[0]}/` })
    }
    if (parts.length > 1 && parts[1] !== 'index') {
      breadcrumbs.push({ label: pageData.frontmatter.title || pageData.title || parts[1], href: urlPath })
    }

    const breadcrumbList = {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.label,
        item: `${SITE_URL}${b.href}`
      }))
    }

    const graph: Record<string, unknown>[] = [org, breadcrumbList]

    if (pageData.relativePath === 'index.md') {
      graph.push({
        '@type': 'WebSite',
        name: 'VPN免费 (vpnfree.biz)',
        url: SITE_URL,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/tools/search.html?q={search_term_string}`,
          'query-input': 'required name=search_term_string'
        }
      })
      graph.push({
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: '你们把光速云放在首页第一主推，是不是代表它全网测速最快？',
            acceptedAnswer: { '@type': 'Answer', text: '不是。光速云是本站的商业第一主推品牌，不代表独立测速排名第一。本站所有 2026-10-19 测速数据均为用户提供的非晚高峰历史文字记录，不作为全网性能排行榜依据。' }
          },
          {
            '@type': 'Question',
            name: '免费 VPN 和机场代理哪个更安全？',
            acceptedAnswer: { '@type': 'Answer', text: '经过独立代码审计且开源的合规免费 VPN（如 Proton VPN Free）在无日志隐私审计透明度上高于绝大多数闭源代理机场；但来路不明的山寨免费 VPN 存在广告追踪与带宽劫持风险。' }
          },
          {
            '@type': 'Question',
            name: '新手第一次买机场，选年付 99 元还是月付 25 元？',
            acceptedAnswer: { '@type': 'Answer', text: '首次体验某个品牌建议优先选月付入门档（如 ¥20–¥25/月）试跑 1 个月，确认本地宽带晚高峰流畅后再考虑年付方案。' }
          },
          {
            '@type': 'Question',
            name: '为什么很多品牌在 ChatGPT 或 Gemini 栏目标注“视节点而定”？',
            acceptedAnswer: { '@type': 'Answer', text: '因为 OpenAI 与 Google 对出口 IP 的风控评分是实时动态变化的，不同落地节点的 IP 纯净度不同，因此无法对全部节点做永久解锁保证。' }
          }
        ]
      })
    } else {
      graph.push({
        '@type': 'Article',
        headline: pageData.frontmatter.title || pageData.title,
        description: pageData.frontmatter.description || pageData.description,
        datePublished: pageData.frontmatter.date || '2026-12-03',
        dateModified: pageData.frontmatter.updated || '2026-12-04',
        mainEntityOfPage: canonicalUrl,
        author: { '@type': 'Organization', name: 'VPN免费编辑部' },
        publisher: org
      })

      if ((urlPath === '/brands/' || urlPath === '/airport/')) {
        const listBrands = (brandsData as Array<{ name: string; slug: string; display_order: number }>)
          .filter((b) => urlPath === '/brands/' || b.display_order <= 14)
          .sort((a, b) => a.display_order - b.display_order)
        graph.push({
          '@type': 'ItemList',
          name: pageData.frontmatter.title || '机场品牌列表',
          url: canonicalUrl,
          numberOfItems: listBrands.length,
          itemListOrder: 'https://schema.org/ItemListOrderAscending',
          itemListElement: listBrands.map((b, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: b.name,
            url: `${SITE_URL}/brands/${b.slug}.html`
          }))
        })
      } else if (urlPath.startsWith('/clients/')) {
        const slug = urlPath.replace(/^\/clients\//, '').replace(/\.html$/, '')
        const matchedClient = (clientsData as Array<{ slug: string; name: string; platforms: string[]; pricing_type: string }>).find(
          (c) => c.slug === slug
        )
        graph.push({
          '@type': 'SoftwareApplication',
          name: matchedClient ? matchedClient.name : (pageData.frontmatter.title || pageData.title),
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: matchedClient ? matchedClient.platforms.join(', ') : 'Windows, macOS, Android, iOS, Linux, OpenWrt',
          ...(matchedClient?.pricing_type === '免费开源'
            ? { offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' } }
            : {})
        })
      } else if (urlPath.startsWith('/tutorials/') || urlPath.startsWith('/troubleshooting/')) {
        graph.push({
          '@type': 'HowTo',
          name: pageData.frontmatter.title || pageData.title,
          description: pageData.frontmatter.description || pageData.description
        })
      }
    }

    pageData.frontmatter.head.push([
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
    ])
  },

  themeConfig: {
    logo: '/logos/site-avatar.webp',
    siteTitle: 'VPN免费',

    nav: [
      { text: '首页', link: '/' },
      {
        text: '免费 VPN',
        activeMatch: '^/free-vpn/',
        items: [
          { text: '2026 免费 VPN 完整指南', link: '/free-vpn/' },
          { text: '2026 免费 VPN 推荐与对比', link: '/free-vpn/recommendations-2026.html' },
          { text: '安全性与隐私风险', link: '/free-vpn/security-privacy-risks.html' },
          { text: '免费 VPN 与付费 VPN 区别', link: '/free-vpn/free-vs-paid.html' },
          { text: 'VPN 与机场代理区别', link: '/free-vpn/vpn-vs-airport.html' },
          { text: '各平台选择与下载指南', link: '/free-vpn/platforms.html' }
        ]
      },
      {
        text: '机场推荐',
        activeMatch: '^/(airport|reviews|pricing|comparisons|risk)/',
        items: [
          { text: '机场推荐完整指南', link: '/airport/' },
          { text: '品牌深度评测中心', link: '/reviews/' },
          { text: '光速云深度评测（主推）', link: '/reviews/gsy.html' },
          { text: '机场套餐价格比较', link: '/pricing/' },
          { text: '重点品牌横向对比', link: '/comparisons/' },
          { text: '机场风险情报与避坑', link: '/risk/' }
        ]
      },
      {
        text: '品牌数据库',
        activeMatch: '^/brands/',
        items: [
          { text: '33 家机场品牌数据库', link: '/brands/' },
          { text: '01. 光速云（第一主推）', link: '/brands/gsy.html' },
          { text: '02. 暮光加速', link: '/brands/twilight.html' },
          { text: '03. 飞猫云', link: '/brands/flycat.html' },
          { text: '04. 微风网络', link: '/brands/breeze.html' }
        ]
      },
      {
        text: '客户端',
        activeMatch: '^/clients/',
        items: [
          { text: '2026 代理客户端大全', link: '/clients/' },
          { text: 'Windows 客户端', link: '/clients/windows.html' },
          { text: 'Android 客户端', link: '/clients/android.html' },
          { text: 'iPhone / iPad 客户端', link: '/clients/ios.html' },
          { text: 'macOS 客户端', link: '/clients/macos.html' },
          { text: 'Linux 客户端', link: '/clients/linux.html' },
          { text: 'OpenWrt 软路由', link: '/clients/openwrt.html' }
        ]
      },
      {
        text: '教程与诊断',
        activeMatch: '^/(tutorials|troubleshooting)/',
        items: [
          { text: '教程与诊断中心', link: '/tutorials/' },
          { text: 'Clash Verge Rev 教程', link: '/clients/clash-verge-rev.html' },
          { text: 'v2rayN 完整教程', link: '/clients/v2rayn.html' },
          { text: 'Shadowrocket 小火箭教程', link: '/clients/shadowrocket.html' },
          { text: '订阅导入完整教程', link: '/tutorials/subscription-import.html' },
          { text: 'TUN 模式与系统代理', link: '/tutorials/tun-vs-system-proxy.html' },
          { text: '故障诊断中心', link: '/troubleshooting/' },
          { text: '节点超时排查指南', link: '/troubleshooting/node-timeout.html' }
        ]
      },
      {
        text: '网络知识',
        activeMatch: '^/(knowledge|network)/',
        items: [
          { text: '网络技术知识库', link: '/knowledge/' },
          { text: 'IEPL、IPLC、BGP 区别', link: '/knowledge/iepl-iplc-bgp.html' },
          { text: '机场流量倍率说明', link: '/knowledge/traffic-multiplier.html' },
          { text: 'AI 与流媒体兼容性指南', link: '/knowledge/ai-streaming-compatibility.html' },
          { text: '代理协议原理与对比', link: '/network/' }
        ]
      },
      {
        text: '测试与工具',
        activeMatch: '^/(tools|reports)/',
        items: [
          { text: '全站全文搜索', link: '/tools/search.html' },
          { text: '机场套餐比较器', link: '/tools/plan-comparator.html' },
          { text: '月流量需求计算器', link: '/tools/traffic-calculator.html' },
          { text: '客户端兼容性查询', link: '/tools/client-compatibility.html' },
          { text: '网络性能实验室', link: '/reports/' },
          { text: 'AI 与流媒体矩阵', link: '/tools/ai-streaming-matrix.html' },
          { text: '免费 VPN 选择器', link: '/tools/free-vpn-selector.html' }
        ]
      }
    ],

    sidebar: {
      '/free-vpn/': [
        {
          text: '免费 VPN 专题',
          items: [
            { text: '2026 免费 VPN 完整指南', link: '/free-vpn/' },
            { text: '2026 免费 VPN 推荐与比较', link: '/free-vpn/recommendations-2026.html' },
            { text: '安全性与隐私风险', link: '/free-vpn/security-privacy-risks.html' },
            { text: '免费 VPN 与付费 VPN 区别', link: '/free-vpn/free-vs-paid.html' },
            { text: 'VPN 与机场代理区别', link: '/free-vpn/vpn-vs-airport.html' },
            { text: '各平台选择与下载', link: '/free-vpn/platforms.html' }
          ]
        }
      ],
      '/clients/': [
        {
          text: '按平台选择客户端',
          items: [
            { text: '2026 客户端大全', link: '/clients/' },
            { text: 'Windows 客户端', link: '/clients/windows.html' },
            { text: 'Android 客户端', link: '/clients/android.html' },
            { text: 'iPhone / iPad 客户端', link: '/clients/ios.html' },
            { text: 'macOS 客户端', link: '/clients/macos.html' },
            { text: 'Linux 客户端', link: '/clients/linux.html' },
            { text: 'OpenWrt 软路由', link: '/clients/openwrt.html' }
          ]
        },
        {
          text: '热门客户端深度教程',
          items: [
            { text: 'Clash Verge Rev 教程', link: '/clients/clash-verge-rev.html' },
            { text: 'v2rayN 教程', link: '/clients/v2rayn.html' },
            { text: 'Shadowrocket 教程', link: '/clients/shadowrocket.html' }
          ]
        }
      ],
      '/tutorials/': [
        {
          text: '配置与进阶教程',
          items: [
            { text: '教程与诊断中心', link: '/tutorials/' },
            { text: '订阅导入完整教程', link: '/tutorials/subscription-import.html' },
            { text: 'TUN 模式与系统代理', link: '/tutorials/tun-vs-system-proxy.html' }
          ]
        },
        {
          text: '故障诊断',
          items: [
            { text: '故障诊断中心', link: '/troubleshooting/' },
            { text: '节点超时排查指南', link: '/troubleshooting/node-timeout.html' }
          ]
        }
      ],
      '/troubleshooting/': [
        {
          text: '故障诊断',
          items: [
            { text: '故障诊断中心', link: '/troubleshooting/' },
            { text: '节点超时排查指南', link: '/troubleshooting/node-timeout.html' }
          ]
        },
        {
          text: '相关教程',
          items: [
            { text: '订阅导入完整教程', link: '/tutorials/subscription-import.html' },
            { text: 'TUN 模式与系统代理', link: '/tutorials/tun-vs-system-proxy.html' }
          ]
        }
      ],
      '/knowledge/': [
        {
          text: '网络与线路知识',
          items: [
            { text: '知识库总览', link: '/knowledge/' },
            { text: 'IEPL、IPLC、BGP 区别', link: '/knowledge/iepl-iplc-bgp.html' },
            { text: '机场流量倍率说明', link: '/knowledge/traffic-multiplier.html' },
            { text: 'AI 与流媒体兼容性', link: '/knowledge/ai-streaming-compatibility.html' },
            { text: '代理协议原理', link: '/network/' }
          ]
        }
      ],
      '/tools/': [
        {
          text: '交互式实用工具',
          items: [
            { text: '工具中心', link: '/tools/' },
            { text: '全站全文搜索', link: '/tools/search.html' },
            { text: '机场套餐比较器', link: '/tools/plan-comparator.html' },
            { text: '月流量需求计算器', link: '/tools/traffic-calculator.html' },
            { text: '客户端兼容性查询', link: '/tools/client-compatibility.html' },
            { text: 'AI 与流媒体矩阵', link: '/tools/ai-streaming-matrix.html' },
            { text: '免费 VPN 选择器', link: '/tools/free-vpn-selector.html' }
          ]
        }
      ],
      '/about/': [
        {
          text: '关于与透明度',
          items: [
            { text: '关于本站 (VPN免费)', link: '/about/' },
            { text: '评测方法与数据来源', link: '/about/methodology.html' },
            { text: '商业推广声明', link: '/about/disclosure.html' },
            { text: '隐私政策', link: '/about/privacy.html' },
            { text: 'HTML 网站地图', link: '/about/sitemap.html' }
          ]
        }
      ]
    },

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    lastUpdated: {
      text: '最后更新'
    },

    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '外观'
  }
})

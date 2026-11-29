# TaurusXin · eSIM 装机指南

个人 eSIM 实体卡横评（**ESTK / 9eSIM / XeSIM**）与中国大陆 eSIM 流量套餐（**esim.cc**）推荐与比价站。  
基于 **Astro + Tailwind CSS v4 + TypeScript** 构建，纯静态导出，零框架运行时负担。

线上域名：`https://esim.taurusxin.com/`

---

## 核心特性

- **暖调工业风 UI 与明暗双主题**：支持 `跟随系统 / 浅色 / 深色` 三态切换，内置防闪白（FOUC）初始化脚本。
- **3D 拟真 eUICC 硬件卡叠层**：悬停扇形展开、点击直达对应实体卡评测。
- **10 秒交互式选卡助手**：按机型与使用场景一键筛选并高亮推荐实体卡（涵盖新款 **9eSIM B1** 蓝牙直连与 **ESTK Max+** 双 SE 旗舰）。
- **esim.cc 交互式比价面板**：支持 `定额套餐 / 每日不限 / 全部档位` 切换、`CNY / USD` 币种切换与 `9 折优惠码` 开关，自动换算每 GB / 每天参考单价。
- **单一数据源维护**：价格、汇率、型号、优惠码与 FAQ 均集中在 `src/data/`，修改一次全站页面与 Schema.org `JSON-LD` 自动同步。
- **开箱即用 SEO**：集成 `@astrojs/sitemap` 自动生成站点地图，内置 Open Graph / Twitter Card 与 `public/og.png` 封面图。

---

## 目录结构

```text
.
├── astro.config.mjs       # Astro 配置（站点域名、Sitemap、Tailwind v4）
├── public/
│   ├── favicon.svg        # 品牌图标
│   ├── og.png             # 1200×630 社交分享封面图
│   └── robots.txt         # 爬虫与站点地图声明
└── src/
    ├── data/              # 内容与配置唯一数据源（日常维护主要改这里）
    │   ├── site.ts        # 站点信息、优惠码、折算汇率、推广链接
    │   ├── cards.ts       # ESTK / 9eSIM / XeSIM 型号、选卡助手与参数矩阵
    │   ├── plans.ts       # esim.cc 各档位 USD 原价与自动折算逻辑
    │   └── faq.ts         # FAQ 文案（同步驱动页面与 FAQPage JSON-LD）
    ├── styles/
    │   └── global.css     # Tailwind v4 入口与明暗主题设计 Token
    ├── layouts/
    │   └── BaseLayout.astro
    ├── components/        # 导航、Hero、卡片、选卡助手、比价表、FAQ 等组件
    └── pages/
        └── index.astro
```

---

## 日常内容维护

- **修改优惠码 / 汇率 / 推广链接**：编辑 `src/data/site.ts`（调整 `exchangeRate` 后所有人民币参考价与单价会自动重算）。
- **新增或更新实体卡型号**：编辑 `src/data/cards.ts`。
- **调整流量套餐档位或美元原价**：编辑 `src/data/plans.ts`。
- **增改常见问题**：编辑 `src/data/faq.ts`。

---

## 本地开发与部署

环境要求：Node.js 20+ 与 `pnpm`。

```bash
# 安装依赖
pnpm install

# 启动本地开发服务器
pnpm dev

# 构建静态站点（输出至 dist/）
pnpm build

# 本地预览构建产物
pnpm preview
```

构建生成的 `dist/` 目录为纯静态文件，可直接部署至 **Cloudflare Pages**、**Vercel**、**Netlify** 或 **GitHub Pages**。

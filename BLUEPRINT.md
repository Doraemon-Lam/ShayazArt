# 🎨 个人作品画集网站 · 蓝图方案

> **目标**：通过 GitHub Pages 搭建一个面向海外用户的个人插画/漫画作品展示网站  
> **技术栈**：Astro（静态站点生成器）+ GitHub Pages  
> **语言**：中英双语（英文为主，中文为辅）

---

## 一、项目概览

| 项目 | 说明 |
|------|------|
| **域名** | `https://<your-username>.github.io`（可后期绑定自定义域名） |
| **部署方式** | GitHub Pages，推送 `main` 分支自动部署 |
| **SSG 框架** | **Astro** — 零 JS 默认输出静态 HTML，加载极快，i18n 支持优秀 |
| **样式方案** | Tailwind CSS（实用优先，快速构建美观 UI） |
| **图片管理** | 图片存放在仓库 `/public/images/` 下（前期图片不多时），后期可迁移到图床/CDN |
| **响应式** | 全端适配（桌面 / 平板 / 手机） |

---

## 二、网站结构（多页面）

```
yourname.github.io/
│
├── /                     # 首页 (Home) — 精选作品展示 + 个人简介卡片
├── /gallery              # 作品画廊 — 所有作品，支持分类/标签筛选
├── /gallery/[category]   # 分类页面 — 按分类筛选后的作品列表
├── /works/[slug]         # 作品详情页 — 单张作品大图 + 描述
├── /about                # 关于页面 — 艺术家介绍、创作理念、履历
└── /contact              # 联系页面 — 社交媒体链接、联系表单（可选）
```

### 导航栏结构

```
[Logo/名字]  |  Gallery  |  About  |  Contact  |  🌐 EN/中文
```

---

## 三、页面详细设计

### 1️⃣ 首页 (`/`)

- **Hero 区域**：全屏大图轮播或精选作品展示，配上醒目的标题和一句话介绍
- **精选作品**：展示 4-6 张最具代表性的作品，点击进入详情
- **简介卡片**：简短自我介绍 + 快捷链接到 About 和 Gallery
- **页脚**：社交媒体图标（Twitter/X、Instagram、Pixiv、Bluesky 等）

### 2️⃣ 作品画廊 (`/gallery`)

- **筛选栏**：按分类/标签筛选（如：角色设计、插画、漫画、涂鸦等）
- **图片网格**：Masonry（瀑布流）或均匀网格布局，鼠标悬停显示作品名称
- **分页/无限滚动**：作品数量多时分页加载
- **Lightbox**：点击作品弹出大图查看，支持键盘左右箭头上/下一张

### 3️⃣ 作品详情页 (`/works/[slug]`)

- **大图展示**：作品全尺寸显示
- **作品信息**：标题、创作日期、使用工具/媒介、尺寸、分类标签
- **作品描述**：详细的创作思路、背后的故事（中英双语）
- **上一篇/下一篇**：导航到相邻作品

### 4️⃣ 关于页面 (`/about`)

- **个人照片/头像**（可选）
- **艺术家自述**：创作风格、灵感来源、艺术理念（中英双语）
- **履历 / 展览经历**：时间线形式展示重要经历
- **联系信息**：邮箱 + 社交媒体图标

### 5️⃣ 联系页面 (`/contact`)

- **社交媒体链接合集**：Twitter/X、Instagram、Pixiv、Bluesky、ArtStation 等
- **联系表单**（可选）：通过 Formspree / Getform 等第三方服务实现无后端表单
- **FAQ**：常见问题（如约稿信息、授权询问等）

---

## 四、技术方案

### 4.1 为什么选 Astro？

| 优势 | 说明 |
|------|------|
| 🚀 **零 JS 默认** | 页面默认输出纯静态 HTML，体积极小，加载速度极快 |
| 🌍 **原生 i18n 支持** | 内置国际化路由，轻松实现 `/en/` 和 `/zh/` 双语言 |
| 🖼️ **图片优化** | 内置 `<Image />` 组件，自动生成 WebP、响应式图片 |
| 📝 **Markdown/MDX** | 作品信息可用 Markdown 编写，方便管理 |
| 🔧 **灵活集成** | 可搭配 React/Vue/Svelte 组件（Lightbox 等交互功能） |
| 📡 **GitHub Pages 友好** | 构建输出纯静态文件，部署零配置 |

### 4.2 推荐工具链

- **Astro** — 核心框架
- **Tailwind CSS** — 样式框架
- **TypeScript** — 类型安全
- **sharp** — 图片处理（Astro 内置）
- **Masonry 布局** — `colcade` 或 CSS `columns` 实现瀑布流
- **Lightbox** — 自实现轻量组件或用 `medium-zoom` 库
- **Formspree** — 无后端联系表单（免费层够用）

### 4.3 国际化方案 (i18n)

```
src/
├── pages/
│   ├── index.astro          # 英文首页（默认语言）
│   ├── gallery.astro
│   ├── about.astro
│   ├── contact.astro
│   └── zh/
│       ├── index.astro      # 中文首页
│       ├── gallery.astro
│       ├── about.astro
│       └── contact.astro
```

使用 Astro 的官方 `@astrojs/netlify` 适配器或自定义 i18n 逻辑，通过 URL 路径 `/zh/...` 切换语言。

> 更简洁的方案：使用 `astro-i18next` 或 `@astrolicious/i18n` 等社区集成方案。

---

## 五、部署流程（GitHub Pages）

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│  本地开发    │ ──> │  git push    │ ──> │ GitHub Pages │
│  npm run dev │     │  main 分支   │     │  自动部署    │
└─────────────┘     └──────────────┘     └─────────────┘
```

1. 在 GitHub 创建仓库 `yourname/yourname.github.io`
2. 本地 `npm create astro@latest` 初始化项目
3. 开发完成推送 `main` 分支
4. 在 GitHub 仓库 Settings > Pages 中启用部署（Source 选 GitHub Actions）
5. 可选：绑定自定义域名

---

## 六、内容管理策略

### 作品数据格式（Markdown frontmatter）

每张作品使用单独的 Markdown 文件管理，放在 `src/content/works/` 下：

```yaml
---
title: "作品标题"
titleZh: "作品标题（中文）"
date: 2025-03-15
image: "/images/my-artwork.jpg"
thumbnail: "/images/thumbnails/my-artwork-thumb.jpg"
category: "角色设计"
tags: ["digital", "portrait", "original"]
tools: ["Procreate", "Photoshop"]
description: "英文作品描述"
descriptionZh: "中文作品描述"
featured: true
order: 1
---
```

### 推荐目录结构

```
/
├── public/
│   └── images/          # 作品图片（原图 + 缩略图）
│       ├── full/
│       └── thumbnails/
├── src/
│   ├── components/      # 公共组件（Navbar, Footer, Lightbox, Grid 等）
│   ├── content/
│   │   └── works/       # 作品 Markdown 数据（每张作品一个 .md 文件）
│   ├── layouts/         # 页面布局模板
│   ├── pages/           # 页面路由
│   │   ├── index.astro
│   │   ├── gallery.astro
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   └── zh/          # 中文版页面
│   ├── i18n/            # 国际化翻译文件
│   │   ├── en.json
│   │   └── zh.json
│   └── styles/          # 全局样式
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
└── package.json
```

---

## 七、视觉风格建议

面向海外用户 + 插画师个人品牌，推荐以下方向：

| 风格选项 | 特点 |
|----------|------|
| **极简留白风** | 大量留白，突出作品本身，适合多种画风 |
| **暗色画廊风** | 深色背景，营造画廊沉浸感，适合色彩鲜艳的作品 |
| **杂志风** | 干净排版，字体讲究，偏艺术感 |

> 💡 建议提供 **亮色/暗色模式切换**，让用户自由选择。

配色示例（极简方向）：
- 主色：`#FAFAFA`（柔和白）/ `#1A1A1A`（暗色模式）
- 强调色：`#6366F1`（靛蓝紫，用于 hover、链接）
- 字体：Inter（英文）+ Noto Sans SC（中文）

---

## 八、开发阶段规划

| 阶段 | 内容 | 预估时间 |
|------|------|----------|
| **Phase 1** | 项目初始化、Astro + Tailwind 配置、基础布局（Nav/Footer） | 1天 |
| **Phase 2** | 首页 Hero + 精选作品展示 + About 页面 | 1-2天 |
| **Phase 3** | Gallery 页面（网格 + 分类筛选 + Lightbox） | 2天 |
| **Phase 4** | 作品详情页 + 上一篇/下一篇导航 | 1天 |
| **Phase 5** | 中英双语 i18n 实现 | 1天 |
| **Phase 6** | 联系页面 + 社交媒体链接 + 页脚 | 0.5天 |
| **Phase 7** | 响应式适配 + 暗色模式 | 1天 |
| **Phase 8** | 图片优化、SEO 配置、部署到 GitHub Pages | 0.5天 |
| **Phase 9** | 添加实际作品内容、测试、上线 | 持续 |

---

## 九、SEO & 海外推广

- ✅ 全站使用英文作为默认语言（Google 优先索引英文内容）
- ✅ 每页配置 `<meta>` 标签、Open Graph（社交分享卡片）
- ✅ 作品图片添加 `alt` 文本（英文）
- ✅ 生成 `sitemap.xml`（Astro 有插件）
- ✅ 使用结构化数据（Schema.org）标记作品集
- ✅ 社交媒体卡片预览（Twitter Card、OG Image）
- ✅ 链接到海外社交平台（Twitter/X、Instagram、Pixiv、Bluesky、ArtStation）

---

## 十、后续可扩展功能

- [ ] 自定义域名（如 `yourname.art`）
- [ ] 图片 CDN 加速（Cloudinary / Imgix）
- [ ] 博客 / 创作过程分享
- [ ] 约稿信息页面（Commission Info）
- [ ] 访客统计（Plausible / Umami 等隐私友好型）
- [ ] 作品搜索功能
- [ ] 作品合集（Series / 系列专题）

---

## 📋 接下来

如果你觉得这个方案没问题，我可以立即开始 **Phase 1** — 初始化 Astro 项目、配置 Tailwind、搭建基础布局。

你觉得这个蓝图如何？有没有想调整的地方？比如：
- 视觉风格更偏好哪种？（极简 / 暗色 / 杂志风）
- 有没有某个页面想优先做好？
- 作品的图片目前放在哪里？（本地 / 已有图床？）

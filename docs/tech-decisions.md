# 技术选型记录

## 维护原则

新增或替换技术时，必须同步更新本文档。

记录内容至少包括：

- 选择了什么
- 为什么适合当前项目
- 可能的替代方案
- 为什么暂时不选替代方案
- 何时需要重新评估

## 当前选型

### Astro

- 选择：Astro
- 用途：站点框架，负责页面、布局、内容集合和静态构建。
- 原因：当前是内容优先的个人学习站，Astro 默认输出静态 HTML/CSS，SEO 和 Cloudflare Pages 部署都更直接。
- 替代方案：Next.js、TanStack Start、Docusaurus、VitePress、Hugo。
- 不选原因：Next.js / TanStack Start 更偏应用框架；Docusaurus / VitePress 更偏文档站；Hugo 灵活但内容和组件体验不如 Astro 贴近当前需求。
- 重新评估：如果站点变成登录态产品、课程后台或复杂交互应用，再评估应用框架。

### TypeScript

- 选择：TypeScript
- 用途：Astro 页面逻辑、content schema 和配置代码。
- 原因：内容字段、首页配置和组件 props 都需要类型约束，能减少重构时的隐性错误。
- 替代方案：JavaScript。
- 不选原因：JavaScript 写法更轻，但首页内容会越来越配置化，缺少类型反馈不划算。
- 重新评估：不需要重新评估，除非项目极端追求零构建复杂度。

### Markdown / MDX + Astro Content Collections

- 选择：Markdown / MDX + Astro Content Collections
- 用途：文章内容、首页配置和后续栏目内容。
- 原因：内容可用文件管理，schema 可校验，后续栏目扩展不会先引入 CMS。
- 替代方案：纯 Markdown、Headless CMS、数据库。
- 不选原因：纯 Markdown 缺少统一 schema；CMS 和数据库现在过重。
- 重新评估：当内容需要多人编辑、后台审核或在线发布流程时再评估 CMS。

### Tailwind CSS

- 选择：Tailwind CSS
- 用途：首页、文章页、栏目卡片和响应式布局。
- 原因：当前设计仍在快速迭代，Tailwind 能少写命名 CSS，同时保留可控的视觉 token。
- 替代方案：普通 CSS、CSS Modules、shadcn/ui。
- 不选原因：普通 CSS 后续重复会变多；CSS Modules 对当前 Astro 内容站收益不大；shadcn/ui 更适合 React 交互组件密集的产品界面。
- 重新评估：如果组件交互明显增加，再考虑 shadcn/ui；如果样式稳定且重复严重，再抽 Astro 组件。

### Lucide Astro

- 选择：`@lucide/astro`
- 用途：导航、栏目、学习路径、项目和云设施里的 UI 图标。
- 原因：Lucide 是统一线性 SVG 图标库，风格干净，适合学习站；Astro 版本直接输出 SVG，不引入 React 运行时。
- 替代方案：自画 SVG、Iconify、Heroicons、logo 组件库。
- 不选原因：自画 SVG 会增加维护成本；Iconify 覆盖更广但当前不需要多套图标；Heroicons 风格更偏 Tailwind UI；logo 组件库解决的是品牌 logo，不是本站的 UI 图标问题。
- 重新评估：如果后续需要大量品牌标识，再单独引入品牌 logo 资源；本站 logo 继续使用自定义 `Deyun Ma` mark。

### Cloudflare Pages

- 选择：Cloudflare Pages
- 用途：静态站部署。
- 原因：Astro 静态输出可直接部署，和后续 Cloudflare Web Analytics、Workers、R2 的路线一致。
- 替代方案：GitHub Pages、Vercel、Netlify。
- 不选原因：GitHub Pages 能用但后续边缘能力弱；Vercel / Netlify 也能部署，但当前计划更偏 Cloudflare 生态。
- 重新评估：如果域名、构建限制或平台策略变化，再评估其他托管平台。

### Cloudflare Web Analytics

- 选择：Cloudflare Web Analytics
- 用途：站点访问统计。
- 原因：轻量、无额外后端，和 Cloudflare Pages 部署路径一致。
- 替代方案：Google Analytics、Plausible、Umami。
- 不选原因：Google Analytics 对国内访问和隐私体验不一定理想；Plausible / Umami 需要额外账号或部署维护。
- 重新评估：如果需要更细的转化漏斗、社群报名分析或自托管统计，再评估。

### RSS + Sitemap + robots.txt

- 选择：`@astrojs/rss`、`@astrojs/sitemap`、`robots.txt`
- 用途：订阅、SEO 和搜索引擎发现。
- 原因：内容站的基础设施，成本低，和 Astro 集成直接。
- 替代方案：手写 XML、第三方 SEO 插件。
- 不选原因：手写容易漏字段；第三方 SEO 插件当前过重。
- 重新评估：如果后续需要多语言站点或复杂 SEO 规则，再扩展配置。


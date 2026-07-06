# 内容栏目设计

## 当前结论

第一版保留 3 个顶层主题：

1. 编程知识
2. 开源项目
3. 云上设施

先用少量清晰分类承载内容，等文章数量和读者问题变多后再向下细分。不要一开始做很深的目录树。

## 1. 编程知识

面向初学者时，不建议只按“前端 / 后端”切开。初学者还需要一层“基础知识”，否则很多文章会被硬塞到前端或后端里。

建议第一层：

- 编程基础：语言、Git、命令行、调试、HTTP、数据结构、工程常识
- 前端：HTML、CSS、JavaScript、TypeScript、Astro、React、浏览器
- 后端：API、数据库、认证、缓存、任务队列、部署边界

后续当某类内容超过 5-8 篇，再继续细分，比如：

- 前端 / CSS
- 前端 / TypeScript
- 后端 / API 设计
- 后端 / 数据库

## 2. 开源项目

开源项目第一版不需要二级分类，直接按项目组织更自然。

建议结构：

- 每个项目一个项目页或项目系列
- 文章用标签补充维度，比如 `astro`、`typescript`、`cli`、`learning-note`
- 项目页里再聚合“介绍、上手、源码阅读、贡献记录、踩坑”

只有当项目数量明显变多时，再考虑二级分类：

- 自己维护的项目
- 参与贡献的项目
- 源码阅读项目

## 3. 云上设施

云上设施建议按“服务类型”分，不按云厂商分。

原因：

- 初学者更需要理解“这个服务解决什么问题”，而不是先记云厂商菜单。
- 同一类能力在 Cloudflare、AWS、阿里云、腾讯云里都有对应产品。
- 后续换厂商时，内容结构不需要重排。

建议第一层：

- 网站上线：静态托管、Pages、DNS、CDN、HTTPS
- 存储与图片：对象存储、R2、图片处理、缓存策略
- Serverless：Workers、函数、边缘运行时、表单处理
- 数据服务：数据库、KV、队列、缓存
- 监控与安全：Analytics、日志、告警、访问控制

云厂商作为标签使用，比如：

- `cloudflare`
- `aws`
- `aliyun`
- `tencent-cloud`

## URL 建议

第一版可以保持简单：

- `/writing/programming/`
- `/writing/open-source/`
- `/writing/cloud-infra/`

文章 URL 保持扁平或最多一层主题：

- `/writing/programming/http-basics/`
- `/writing/open-source/personal-site/`
- `/writing/cloud-infra/cloudflare-pages/`

## 细分规则

满足下面任一条件再新增二级分类：

- 同一主题下已有 5-8 篇文章
- 读者明显会按这个分类找内容
- 分类能稳定复用，不只是为了某一篇文章存在

第一版只需要在文章 frontmatter 里保留 `tags`。需要真正做栏目页时，再加 `category` 字段。


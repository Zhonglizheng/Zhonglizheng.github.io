---
title: "你好，数字花园：基于 Astro 与 GitHub Pages 的写作指南"
description: "为什么选择纯静态 Markdown + GitHub Actions 构建个人博客，以及以后如何用三步发布一篇新文章。"
pubDate: 2026-12-09
tags: ["Astro", "GitHub Pages", "写作工作流"]
featured: true
---

欢迎来到我的个人博客。

相比于把文章散落在各个封闭平台，使用 **GitHub Pages** 托管一套纯文本驱动的静态博客，有几个难以替代的好处：

1. **数据完全自主**：每一篇文章都是仓库里一个普通的 `.md` 文件，用 Git 记录每一次修改历史，十年后依然可以用任何文本编辑器打开。
2. **零运维成本**：无需购买和维护云服务器，无需担心数据库备份，GitHub 官方免费提供全球 CDN 与 HTTPS 证书。
3. **极致的阅读体验**：借助 **Astro** 的静态直出能力，页面在构建期就编译成了干净的语义化 HTML 与原生 CSS，没有沉重的运行时负担。

## 如何发布一篇新文章

以后每次想写新内容时，只需要在仓库的 `src/content/blog/` 目录下新建一个 `.md` 文件（文件名即文章的 URL 路径，推荐使用英文短横线命名，例如 `my-new-post.md`）。

在文件开头粘贴如下 **Frontmatter** 元信息：

```markdown
---
title: "在这里填写文章标题"
description: "一句话概括文章核心内容，会展示在文章列表和搜索引擎摘要中。"
pubDate: 2026-12-09
tags: ["工程实践", "笔记"]
draft: false
---

这里开始写正文内容，支持全部标准 **Markdown** 语法。
```

### 草稿模式与更新时间

- 如果一篇文章还没写完，把 `draft: true` 打开，它就不会出现在正式列表和 RSS 订阅源中。
- 如果对旧文章做了重要修订，可以补上一行 `updatedDate: 2026-12-15`，文章页顶部会自动标注修订日期。

## 自动构建与部署流程

仓库根目录已经配置好了 `.github/workflows/deploy.yml` 自动部署流水线：

```bash
git add src/content/blog/my-new-post.md
git commit -m "post: 新增文章《在这里填写文章标题》"
git push
```

当改动推送到 `main` 分支（甚至可以直接在 GitHub 网页端点击 **Add file → Create new file** 在线写完提交），GitHub Actions 会在约 30～50 秒内自动完成编译并更新至 `https://zhonglizheng.github.io`。

> 写作最大的阻力往往不是表达本身，而是繁琐的发布仪式。当工具链足够安静、顺手时，记录才会变成一件自然发生的事。

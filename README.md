# Zhonglizheng.github.io

Zhenglizheng 的个人博客与数字花园，基于 **[Astro](https://astro.build)** 与 **原生 CSS（Vanilla CSS）** 构建，通过 **GitHub Actions** 自动部署至 **GitHub Pages**（`https://zhonglizheng.github.io`）。

## 特性一览

- **纸墨明暗双主题**：默认跟随系统配色，也支持右上角一键切换纸张亮色 / 墨黑暗色模式，无闪烁持久化。
- **原生 Markdown 写作**：文章统一存放在 `src/content/blog/` 目录，支持代码双色语法高亮、代码一键复制、自动生成目录（TOC）与阅读时长估算。
- **即时检索与标签过滤**：归档页支持按关键词实时搜索与多标签筛选。
- **SEO 与订阅支持**：自动生成 `/rss.xml` 订阅源与 `/sitemap-index.xml` 站点地图。
- **自动构建发布**：推送至 `main` 分支后由 GitHub Actions 自动构建并上线。

## 本地开发与预览

```bash
# 安装依赖
npm install

# 启动本地开发服务器 (http://localhost:4321)
npm run dev

# 构建生产静态文件至 ./dist
npm run build
```

## 日常写作指南

1. 在 `src/content/blog/` 下新建 `.md` 文件，例如 `src/content/blog/new-idea.md`：

```markdown
---
title: "文章标题"
description: "文章摘要描述"
pubDate: 2026-12-10
tags: ["工程笔记", "随笔"]
draft: false
---

正文内容...
```

2. 如需修改个人简介或新增开源项目卡片，编辑 `src/consts.ts` 中的 `PROJECTS` 或站点常量即可。
3. 提交并推送到 `main` 分支，等待 GitHub Actions 完成部署即可在线访问。

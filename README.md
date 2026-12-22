# 小C的一亩三分地

[访问网站](https://sclove889.github.io/) · [查看发布进度](https://github.com/sclove889/sclove889.github.io/actions)

## 删除示例

1. 打开[示例文章目录](https://github.com/sclove889/sclove889.github.io/tree/main/src/content/posts)，点击想删除的文章。每个文件顶部的 `title` 是文章标题。
2. 在文件右上角的 `…` 菜单选择 **Delete file**，点击 **Commit changes**，提交到 `main`。
3. 等待 Actions 完成发布。归档、标签、相关文章和 RSS 预览会自动更新。删除公开页面后，历史提交仍会保留文件。

所有示例都放在 `src/content/posts/`，和正式文章分开。即使删光示例，首页精选《写在第一页》也会保留。

## 写自己的文章

在[正式文章目录](https://github.com/sclove889/sclove889.github.io/tree/main/src/content/published)新建英文文件名的 Markdown 文件，比如 `a-new-page.md`。复制下面的内容，保留三条短横线及字段名，修改各项后提交到 `main`。正式文章无需改代码即可出现在列表里。刊号用比现有文章更大的数字，slug 用不重复的英文短名称。

```md
---
slug: a-new-page
title: 一页新笔记
volume: IV
issueNum: 14
readingMins: 2
tags: [随笔, 小站]
series:
seriesPart: 0
figureKey: train
excerpt: 一句简短的介绍。
caption: 沿海岸线驶过的列车。
---

开头的一段话。

## 一个小标题

正文写在这里。段落之间空一行。

![沿海岸线驶过的列车。](figure)
```

插画可以选用 `press`、`train`、`compass`、`bench` 或 `studio`。文章使用二级标题自动生成目录，支持引用、脚注和带语言标记的代码块。示例文章 [software-that-fits-in-a-weekend.md](src/content/posts/software-that-fits-in-a-weekend.md) 展示了这些写法。

修改[开场白](src/content/published/first-page.md)就能更新首页精选。要改为其他文章，在 [src/content.ts](src/content.ts) 里把 `first` 换成对应的 slug。这个文件也集中保存站名、作者、简介、关于页和近况的文字。

## 本地运行

使用 Node.js 24，运行 `npm ci`、`npm run dev`。运行 `npm run build` 生成静态的 `dist/`。工作流会在 main 分支有新提交时自动构建并部署到 GitHub Pages。

本站没有后端。订阅框只在本机保存是否订阅，不上传邮箱，也不会寄信。RSS 为可复制的 XML 预览。

## 设计与许可

根据 VibeFather 的 [Personal Blog Website](https://vibefather.ai/t/personal-blog-website) 模板改编，采用 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)。本项目使用中文内容、系统黑体和原创插图。[相关说明](public/credits.txt)。

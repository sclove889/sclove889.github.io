---
slug: diagrams
title: 在博客里写技术笔记
volume: Guide
issueNum: 1
readingMins: 3
tags: [Markdown]
series:
seriesPart: 0
figureKey: bench
excerpt: 把一张架构图、一段公式和一份清单写进 Markdown。每个例子都附上了可复制的写法。
caption:
---

## 写一条公式

在句子里写 `$V^\pi(s)$`，读者看到的就是 $V^\pi(s)$。它表示从状态 $s$ 出发，按策略 $\pi$ 行动时的期望回报。

$$
V^{\pi}(s) = \mathbb{E}_{\pi}\left[
  \sum_{t=0}^{\infty} \gamma^t r_t
  \mid s_0 = s
\right]
$$

把两个 `$$` 各放在一行，中间写 LaTeX。这里的 $\gamma$ 是折扣因子，$r_t$ 是第 $t$ 步的奖励。

```md
$$
V^{\pi}(s) = \mathbb{E}_{\pi}\left[
  \sum_{t=0}^{\infty} \gamma^t r_t
  \mid s_0 = s
\right]
$$
```

## 插入画好的架构图

这张图展示了文章从本地文件到读者屏幕的过程。点开图片，用放大镜查看细节。

![一篇文章从提交到上线的路径](/images/blog-architecture.svg)

把 SVG 或 PNG 上传到 `public/images/`。正文路径从 `/images/` 开始，方括号里的文字用作图注。

```md
![从 Markdown 到 GitHub Pages，一篇文章的发布路径](/images/blog-architecture.svg)
```

## 插入 GIF 动图

下面的动图演示浏览器发送请求、服务器返回数据的过程。点开大图，动画仍会播放。

![一次请求与响应](/images/request-cycle.gif)

[上传 GIF 到 GitHub](https://github.com/sclove889/sclove889.github.io/upload/main/public/images)，把文件提交到 `public/images/`。复制下面这行，把文件名和图注换成自己的。

```md
![一次请求与响应](/images/request-cycle.gif)
```

## 用 Mermaid 画流程图

假设给笔记库加一个问答功能，先检索相关段落，再让模型根据这些材料回答。调整流程时，改下方代码里的文字或箭头，图就会跟着变。

```mermaid
flowchart LR
    A["读者提问"] --> B["问答服务"]
    B -->|检索| C[("笔记库")]
    C -->|相关段落| B
    B -->|问题和段落| D["语言模型"]
    D --> E["带出处的回答"]
```

````md
```mermaid
flowchart LR
    A["读者提问"] --> B["问答服务"]
    B -->|检索| C[("笔记库")]
    C -->|相关段落| B
    B -->|问题和段落| D["语言模型"]
    D --> E["带出处的回答"]
```
````

## 选哪种配图

| 需求 | 推荐写法 | 修改方式 |
| --- | --- | --- |
| 手绘图、截图、排版精细的架构图 | SVG 或 PNG | 替换图片 |
| 操作录屏、动态演示 | GIF | 替换动图 |
| 经常调整的流程图、时序图 | Mermaid | 修改文字和箭头 |

```md
| 需求 | 推荐写法 | 修改方式 |
| --- | --- | --- |
| 手绘图、截图、排版精细的架构图 | SVG 或 PNG | 替换图片 |
| 操作录屏、动态演示 | GIF | 替换动图 |
| 经常调整的流程图、时序图 | Mermaid | 修改文字和箭头 |
```

## 发布前的清单

1. 在手机上检查图和公式。
   - 点开大图，确认最小的标注能看清。
   - 如果公式很长，左右滑动查看等号两边。
2. 打开[文章归档](#/archive)，检查文章标题和摘要。

```md
1. 在手机上检查图和公式。
   - 点开大图，确认最小的标注能看清。
   - 如果公式很长，左右滑动查看等号两边。
2. 打开[文章归档](#/archive)，检查文章标题和摘要。
```

[查看本页 Markdown 原文](https://github.com/sclove889/sclove889.github.io/blob/main/src/content/examples/diagrams.md?plain=1) · [打开博客维护手册](https://github.com/sclove889/sclove889.github.io#readme)

# 小C的一亩三分地 · 博客维护手册

[打开博客](https://sclove889.github.io/) · [RSS 订阅](https://sclove889.github.io/rss.xml) · [查文章](https://sclove889.github.io/#/archive) · [新建文章](https://github.com/sclove889/sclove889.github.io/new/main/src/content/published) · [编辑站点资料](https://github.com/sclove889/sclove889.github.io/edit/main/src/content.ts) · [查看发布进度](https://github.com/sclove889/sclove889.github.io/actions/workflows/pages.yml)

**平时用浏览器就能维护。** 登录有写入权限的 GitHub 账号，确认分支是 `main`。每篇文章对应一个 `.md` 文件。保存到 `main` 后，GitHub 会自动生成并发布网站，无需再上传文件。

> 这是公开仓库。提交前检查个人信息、未公开的草稿、密码和密钥。分支和提交历史也公开，私人草稿请先留在自己的设备上。

| 我想做什么 | 去哪里操作 |
| --- | --- |
| 写新文章 | [新建正式文章](https://github.com/sclove889/sclove889.github.io/new/main/src/content/published)，复制下方模板 |
| 上传 GIF 动图 | [直接上传 GIF](https://github.com/sclove889/sclove889.github.io/upload/main/public/images) · [查看写法](#gif) · [播放示例](https://sclove889.github.io/images/request-cycle.gif) |
| 插图、画架构图、写公式和表格 | [在线示例与复制代码](https://sclove889.github.io/#/examples/diagrams) · [公式](#math) · [上传图片](#images) · [Mermaid](#mermaid) · [链接、表格和列表](#formatting) |
| 找文章、改标题、改正文 | [正式文章目录](src/content/published/) |
| 修改精选《写在第一页》 | [编辑文章](https://github.com/sclove889/sclove889.github.io/edit/main/src/content/published/first-page.md) |
| 换精选、改简介、更新近况或社交账号 | [编辑 src/content.ts](https://github.com/sclove889/sclove889.github.io/edit/main/src/content.ts) |
| 告诉读者如何订阅新文章 | [RSS 订阅与更新](#rss) |
| 检查发布、查失败原因 | [Actions → Publish journal](https://github.com/sclove889/sclove889.github.io/actions/workflows/pages.yml) |
| 找回删掉的文件，查看以前的版本 | [main 提交历史](https://github.com/sclove889/sclove889.github.io/commits/main/) |

**手册目录**　[新增](#add) · [图文与公式](#rich) · [查询](#find) · [修改、删除、恢复](#change) · [精选与近况](#now) · [个人资料与社交账号](#social) · [发布](#publish) · [排错](#help) · [本地操作](#local)

<a name="add"></a>

## 1. 新增一篇文章

1. 打开[正式文章目录](src/content/published/)，点击 **Add file → Create new file**。也可以点本页顶部的「新建文章」。
2. 文件名填 `my-first-ai-note.md`。建议使用小写英文、数字和短横线，以小写 `.md` 结尾。每次发新文换一个文件名，直接放在这个目录下。
3. 复制下面代码框里的全部文字，保留开头和中间的两行 `---`。换掉示例标题、摘要和正文。`3` 是示例刊号，发文前查一下已有最大刊号，再加一。
4. 点击 **Preview** 粗看文字，切回 **Edit** 修改。GitHub 的预览与博客实际样式有差别。想在公开前检查真实版式，可按第 8 节在本地运行。
5. 点击 **Commit changes…**，填写提交说明，例如「发布第一篇 AI 笔记」。选择直接提交到 `main`，再点 **Commit changes**。然后按第 6 节检查上线结果。

```md
---
slug: my-first-ai-note
title: 我的第一篇 AI 笔记
volume: Ⅰ
issueNum: 3
readingMins: 3
tags: [AI, 学习笔记]
series:
seriesPart: 0
cover:
figureKey: bench
excerpt: 同一个问题，换一种提问方式，答案会有什么变化？
caption: 工作台上的一台小终端。
---

今天做了一个小实验。我把同一个问题问了两遍，第二遍给出了一个具体例子。

## 我是怎么试的

这里写实验过程。段落之间留一个空行。

![工作台上的一台小终端。](figure)

## 有什么发现

这里写自己的结论。
```

以上示例发布后的地址是 `https://sclove889.github.io/#/post/my-first-ai-note`。文章网址由 `slug` 决定。文件名与 `slug` 保持一致，以后就能从网址直接找到文件。

### 文件开头的字段怎么填

每个字段单独一行，冒号、逗号和方括号使用英文半角。保留字段名和位置，替换值即可。这里使用简化的单行格式，摘要和图注不要换行。

| 字段 | 填法及影响 |
| --- | --- |
| `slug` | 文章地址最后一段。全站唯一。用小写英文、数字、短横线，不要用斜杠和空格。改标题时保留它，旧链接就能继续使用。 |
| `title` | 网页标题，正文无需再写一次大标题。 |
| `volume` | 《写在第一页》填 `前言`，在归档和卷筛选中排在所有编号卷之前。强化学习系列填 `Ⅰ`，显示为「第 Ⅰ 卷」。开第二卷时填 `Ⅱ`。相同卷名的文章在归档中归为一组。 |
| `issueNum` | 刊号从 `1` 开始，每篇新文章加一。已发布文章保留原刊号，避免重复。文章按刊号从大到小排列。 |
| `readingMins` | 手填预计阅读分钟数，写数字 `3` 即可。 |
| `tags` | 例如 `[AI, 学习笔记]`。至少留一个标签。使用相同的拼写和大小写，标签页会自动汇总。 |
| `series`、`seriesPart` | 单篇文章留空系列名、序号填 `0`。连载文章填相同系列名，例如 `AI 入门`，序号依次填 `1`、`2`、`3`，阅读页自动生成导航。 |
| `cover` | 可选的首页精选封面。例如把动图放到 `public/images/cartpole.gif`，写 `cover: /images/cartpole.gif`。也可以填 HTTPS 图片直链。封面完整显示，保留 GIF 动画。 |
| `figureKey` | 用于正文内置插图和备用封面。`press` 压书机、`train` 列车、`compass` 罗盘、`bench` 终端、`studio` 书桌。 |
| `excerpt` | 一两句摘要，用在首页、归档、阅读页和 RSS 订阅源中。 |
| `caption` | 精选封面的图注。正文内置插图 `![](figure)` 的方括号留空时也会使用它。 |

### 正文写法

文章正文使用 Markdown。每个段落、标题、引用、插图、代码块和脚注之间都留一行空白。可以直接复制下面需要的部分。

二级标题会出现在文章顶部的「本文目录」。点击可展开目录，选中章节后自动收起。滚动时目录会标出当前章节。

从本地 Markdown 同步文章时，保留原稿里的制表符、连续空格和行首零宽空格。它们决定了缩进和分栏的位置。像《强化学习简介》里的「另一种表现形式」那样，首段以「说明文字＋冒号＋行内公式」开头，下一段保留编辑器生成的缩进，博客会把后续公式和第一条公式的起点对齐。发布时也要核对等号、括号说明和脚注的位置。

````md
## 二级标题会进入文章目录

可以写 **加粗**、*斜体*、`行内代码` 和脚注引用[^1]。

> 一段值得单独放出来的话。

![](figure)

```js
console.log('Hello, ShiCe!')
```

[^1]: 这里写第一条脚注的说明。
````

- 不需要正文插图时，删掉 `![](figure)` 那一行。首页精选仍会显示封面。
- `![图注](figure)` 使用本篇的 `figureKey`。想使用自己的图片，按[下方说明](#images)换成图片路径。
- 写代码时，把语言名接在开头的三个反引号后面。读者可以点「复制代码」。每条脚注的编号与正文引用一一对应。

<a name="rich"></a>

### 写技术文章

打开[图文与公式示例页](https://sclove889.github.io/#/examples/diagrams)，可以对照实际效果，点「复制代码」直接粘进自己的文章。也可以[查看整页 Markdown](https://github.com/sclove889/sclove889.github.io/blob/main/src/content/examples/diagrams.md?plain=1)。示例页公开可访问，独立于首页、归档、标签和 RSS。以下写法用于两行 `---` 之后的文章正文。

<a name="math"></a>

#### 数学公式

行内公式用一对 `$`，独立公式用两行 `$$` 包住。下面的状态价值函数可以整段复制。直接写 LaTeX，命令前用一个反斜杠。

```md
从状态 $s$ 出发，按策略 $\pi$ 行动，期望回报记作 $V^\pi(s)$。

$$
V^{\pi}(s) = \mathbb{E}_{\pi}\left[
  \sum_{t=0}^{\infty} \gamma^t r_t
  \mid s_0 = s
\right]
$$
```

- 独立公式也可以写在语言名为 `math` 的代码块里。手机上遇到超宽的独立公式，在公式区域左右滑动。
- 分步推导可以沿用原稿的写法。每一步单独一段，续行从 `=` 开始，括号说明紧跟在末尾的 `$$` 后面。博客会按首行括号外的等号对齐，说明写不下时会自然换行。公式本身太宽时，可以整组左右滑动或点击方向键。
- 推导下面单独一段的缩进标记 `① +$\gamma$ · ②` 会跟随上一行的两项。① 和 ② 分别对准两项的中心，加号和 γ 也与上方对应符号对齐。保留原稿中这一段开头的制表符。

  ```md
  $$G_t = R_t + \gamma G_{t+1}$$

  $$= R_t + \gamma R_{t+1} + \gamma^2 G_{t+2}$$（展开下一步回报）
  ```

- 常见的分数 `$\frac{a}{b}$`、上下标 `$x_i^2$`、求和、积分和矩阵都可以直接写。多行推导用下面的 `aligned` 环境，`&` 标记对齐位置，`\\` 换行。
- 单独表示货币时写 `\$`，例如 `\$10`。展示公式源码时，用行内代码或 `md` 代码块把它包住。
- 本站用 KaTeX 排版。公式显示为源码时，检查美元符号、花括号是否配对，以及命令是否在 [KaTeX 支持列表](https://katex.org/docs/supported.html)中。完整 LaTeX 文档、导言区和自定义宏包不能直接粘到正文里。

```md
$$
\begin{aligned}
(a+b)^2 &= (a+b)(a+b) \\
        &= a^2 + 2ab + b^2
\end{aligned}
$$
```

<a name="images"></a>

#### 上传自己的架构图、截图或照片

1. 用 draw.io、Excalidraw 等工具画图后导出 SVG 或 PNG。线条和文字较多时优先选 SVG，想保留复杂样式可导出高清 PNG。照片可用 JPG 或 WebP，动图见[上传 GIF](#gif)。把可编辑的绘图源文件留在自己电脑上。
2. 打开[图片目录](public/images/)，点 **Add file → Upload files**，或直接[上传图片](https://github.com/sclove889/sclove889.github.io/upload/main/public/images)。拖入 `agent-flow.svg`，点击 **Commit changes** 提交到 `main`。建议文件名只用小写英文、数字和短横线。
3. 在自己的文章里单独写一行 `![智能体架构图](/images/agent-flow.svg)`，前后各空一行。**仓库里放在 `public/images/`，正文路径从 `/images/` 开始。** 方括号里写图片说明。如果还想用这张图做首页精选封面，在文件开头写 `cover: /images/agent-flow.svg`。
4. 保存文章，按第 6 节确认发布。GitHub 的 Markdown 预览可能找不到站点根目录下的图片，以上线后的博客页面为准。点图片或「放大」进入看图模式，用加减按钮缩放，拖动或滑动查看局部。电脑可按 `+`、`-`、`0` 和 `Esc` 放大、缩小、适应窗口和退出。

仓库已有下面这张示例图，复制这行到文章就能试。

```md
![从 Markdown 到 GitHub Pages，一篇文章的发布路径](/images/blog-architecture.svg)
```

![从 Markdown 到 GitHub Pages，一篇文章的发布路径](public/images/blog-architecture.svg)

- 已有外部图片时，把括号里的路径换成能公开打开的 HTTPS 图片直链。网盘分享页、GitHub 文件浏览页和本机磁盘路径无法直接当图片使用。外链可能失效，重要插图建议保存在仓库里。
- **替换图片**时，用同名文件覆盖会影响所有引用它的文章。只想改一篇时，上传新文件名，再改这一篇的图片路径。
- **删除图片**时，先搜索文件名，删掉引用或改用其他图片，核对网站后再从图片目录里删除文件。`blog-architecture.svg` 也用于本手册和示例页。

<a name="gif"></a>

#### 上传 GIF 动图

1. 登录 GitHub，打开[上传 GIF](https://github.com/sclove889/sclove889.github.io/upload/main/public/images)，拖入原始 `.gif` 文件，例如 `demo.gif`。点击 **Commit changes**，提交到 `main` 的 `public/images/` 目录。
2. 在文章正文单独粘贴下面这行。把 `demo.gif` 换成实际文件名，大小写和扩展名也要一致。
3. 将文章提交到 `main`。等[发布成功](#publish)后打开正文，点一下动图，检查放大后能否继续播放。

```md
![操作演示](/images/demo.gif)
```

[查看示例动图](https://sclove889.github.io/images/request-cycle.gif) · [在文章中试试放大](https://sclove889.github.io/#/examples/diagrams)

- 网站保留原始 GIF，播放次数取决于文件本身。只播放一次时，检查导出设置是否选择了循环播放。
- [GitHub 网页上传](https://docs.github.com/zh/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)每个文件上限为 25 MiB。动图较大时，建议先缩短时长、降低帧率或缩小尺寸，手机打开会更快。
- 图片位置空白时，核对 `public/images/demo.gif` 是否已提交，正文使用 `/images/demo.gif`，不带 `public`。替换和删除方法与上节相同。

<a name="mermaid"></a>

#### 直接用 Mermaid 画图

把下面整段复制到文章里，保留首尾两行反引号。修改双引号里的名称或箭头关系，保存后会自动重新绘图。`LR` 表示从左到右，改为 `TD` 就从上往下画。图可以点开放大。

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

接口调用顺序适合用时序图。

````md
```mermaid
sequenceDiagram
    读者->>问答服务: 提交问题
    问答服务->>笔记库: 查找相关段落
    笔记库-->>问答服务: 返回段落
    问答服务-->>读者: 返回回答和出处
```
````

如果图表位置出现提示和源码，先检查第一行的 `mermaid`、结尾三个反引号和图中的括号、箭头，再参考 [Mermaid 流程图语法](https://mermaid.js.org/syntax/flowchart.html)。一篇文章可以放多张图。

<a name="formatting"></a>

#### 超链接、表格和列表

复制需要的段落即可。嵌套列表要保留缩进，表头下一行的短横线要保留。外部网页会在新标签页打开，站内链接例如 `#/archive` 会在当前页面跳转。表格过宽时可以左右滑动。

```md
[我的 GitHub](https://github.com/sclove889) · [文章归档](#/archive) · [写在第一页](#/post/first-page)

| 模块 | 作用 | 状态 |
| --- | --- | --- |
| 检索 | 找到相关片段 | 已完成 |
| 回答 | 整理并引用资料 | 测试中 |

1. 准备材料
2. 编写正文
   - 插入图片
   - 核对公式

- [x] 校对标题
- [ ] 用手机复查排版
```

任务列表的勾选状态由 Markdown 决定。把 `[ ]` 改成 `[x]` 并提交即可更新。正文中的原始 HTML 会按文本显示。

<a name="find"></a>

## 2. 查找文章和源文件

**知道标题或正文片段**时，打开[文章归档](https://sclove889.github.io/#/archive)，输入关键词。支持标题、摘要、正文、标签和显示的刊号，例如 `No. 02`。可以再点卷号、标签缩小范围。找不到时清空搜索框，选「全部卷」和「全部」。

**知道网址**时，看 `#/post/` 后面的短名称。例如[《写在第一页》](https://sclove889.github.io/#/post/first-page) 的短名称是 `first-page`，文件就是 [first-page.md](src/content/published/first-page.md)。

**知道文件名**时，在仓库的 **Code** 页面按 `t`，输入文件名。若文件名和网址不同，用仓库搜索框搜索 `slug: first-page` 或文章标题。打开 Markdown 文件后点 **Code** 或 **Raw**，可以看到顶部字段和正文原文。

| 目录 | 用途 |
| --- | --- |
| [src/content/published/](src/content/published/) | 自己正式发表的文章，署名 ShiCe。新文章都放这里。 |
| [src/content/examples/](src/content/examples/) | 独立写作指南。这里的内容不会出现在首页、归档和 RSS 中。 |

<a name="change"></a>

## 3. 修改、删除和恢复

### 修改已经发布的文章

1. 打开目标 `.md` 文件，点击右上角铅笔 **Edit this file**。若正在看 **Raw** 纯文本，先返回文件页。
2. 修改内容。修正错字只改正文，更换标题只改 `title`。若摘要、图注也需要变化，分别修改 `excerpt` 和 `caption`。正文里单独写过的图注要一并改。
3. 点 **Commit changes…**，写清修改内容，提交到 `main`。发布成功后刷新原链接核对。

### 删除一篇文章

1. 打开[正式目录](src/content/published/)。点进文件，先核对 `title` 和 `slug`。如果正是首页精选，建议先按第 4 节换好精选。
2. 点文件右上角 **… → Delete file**。核对路径，填写提交说明，点 **Commit changes** 提交到 `main`。
3. 等发布成功，在归档里搜索原标题确认下线。旧链接会显示文章归档，标签、系列、相关文章和 RSS 订阅源会重新计算。已被阅读器保存的副本可能仍会保留。

如果只剩一篇文章，它会同时出现在首页精选和「最新文章」里，文章页的「相关文章」会暂时隐藏。删除公开文件后，过去的提交仍可能包含原文。

### 恢复误删或改错的文章

1. 在[提交历史](https://github.com/sclove889/sclove889.github.io/commits/main/)里找到误操作，点开该提交，进入它的前一个版本（`parent` 旁边的短编号）。也可从仍存在的文件页点 **History** 找到正确版本。
2. 点 **Browse files** 查看当时的文件，找到原路径，点 **Raw**，复制全部原文，包括两行 `---` 和所有字段。
3. 回到当前 `main`。文件还在就用铅笔替换错误内容，文件已删就按原目录和原文件名重新创建，把原文粘回去。目录消失时可以从仓库根目录新建完整路径，例如 `src/content/published/my-first-ai-note.md`。
4. 提交恢复操作，检查原网址及归档。这样只恢复指定文件，期间其他文章的改动会保留。

<a name="now"></a>

## 4. 换首页精选，更新「最近在折腾」

打开[站点资料文件](https://github.com/sclove889/sclove889.github.io/edit/main/src/content.ts)，按 `Ctrl + F`（Mac 用 `⌘ + F`）搜索对应字段。这里编辑的是 TypeScript。只改引号里的文字，保留英文引号、逗号和方括号。中间需要引号时可以用中文的「」或“”。

**手动指定精选**时，找到 `first: 'first-page'`，把引号里的内容改为已发布文章的 `slug`，例如 `first: 'my-first-ai-note'`。目前置顶的是《写在第一页》，发布新文章不会替换它。

- 「最新文章」在每次发布后自动按刊号 `issueNum` 从大到小排列，首页最多显示六篇，包含排在前六的精选文章。点击「查看归档」可以看到全部文章。修改旧文而保留刊号时，顺序不变。
- 若指定文章不存在，首页会使用列表第一篇。精选封面优先使用 `cover`，留空或加载失败时使用 `figureKey`，两者都没填时使用 `bench`。`caption` 是图注，`excerpt` 是导语。单独填写 `cover` 不会把文章设为精选。

**手动更新近况**时，在 `now: {` 下的 `projects: [` 里记录正在研究的主题或项目。每行的第一个字符串是名称，第二个字符串是一句描述。[近况页](https://sclove889.github.io/#/now)展示全部项目，首页「最近在折腾」自动取第一条。把想展示的项目移到最前面，发布后两处一起更新。发表博文不会自动改写近况。

```ts
projects: [
  ['对比两种提问方式', '给同一个问题补上例子，观察回答有哪些变化。'],
  ['整理学习笔记', '把一次实验拆成可以跟着操作的几个步骤。'],
],
```

新增项目时在数组内补一整行，删除时删掉对应整行。若暂时没有项目，使用 `projects: [],`，首页改用 `now.intro` 的内容。近况里的「桌面上」对应 `notes`，书单对应 `shelf`。写自己书单时可将 `shelf: !hasSamples ? [] : [` 改为 `shelf: [`，并把 `reading` 改成 `reading: '阅读清单',`。

<a name="social"></a>

## 5. 改作者信息和页脚账号

站名、署名和网站地址由网页与 RSS 共用，保存在 [src/journal.ts](src/journal.ts)。其他信息在 [src/content.ts](src/content.ts)。修改后按第 6 节发布。

| 想修改的内容 | 在文件中找什么 |
| --- | --- |
| 署名、所在地、首页简介 | 署名在 `journal.ts` 的 `const author`，所在地和简介在 `content.ts` 的 `const location` 和 `bio:`。简介填 `''` 即隐藏。 |
| 关于页的两段文字 | `about` 下的 `paragraphs`。首页简介和关于页独立维护。 |
| 站名 | `journal.ts` 的 `const brand`。同时检查 [index.html](index.html) 的 `title`、首页红色 C 的断行和公众号名。 |
| GitHub、B 站、小红书 | `social` 下的 `github.href`、`bilibili.href`、`redNote.href`，填写以 `https://` 开头的个人主页网址。 |
| 微信公众号 | `social` 下的 `wechat.name` 控制复制的名称。点微信图标可以直接扫码、保存二维码或复制公众号名。 |

**更换公众号二维码**。把新的 JPG 图片命名为 `wechat-qr.jpg`，打开 [src/images/](src/images/)，点 **Add file → Upload files**，上传同名文件并提交到 `main`。发布后打开博客，点页脚的微信图标，扫码核对公众号。图上的名称与头像来自图片，改名时请同时更新图片和 `wechat.name`。

主页和文章页共用同一个页脚。阅读主题和字号保存在读者自己的浏览器里。

<a name="rss"></a>

### RSS 订阅与更新

**转给读者的订阅地址**　[https://sclove889.github.io/rss.xml](https://sclove889.github.io/rss.xml)

1. 点击页首、页脚或关于页的 RSS 入口，网站会复制订阅地址。浏览器限制自动复制时，可以直接复制弹窗里选中的地址。
2. 打开 RSS 阅读器，选择「添加订阅」，粘贴地址并确认。支持自动发现的阅读器也可以输入[博客首页](https://sclove889.github.io/)。
3. 阅读器定期更新文章标题、摘要和标签。点击标题即可打开原文，查看公式、图片和动图。阅读器的刷新时间各不相同。

**发文时无需手动更新订阅源。** 每次部署都会从 [正式文章目录](src/content/published/) 生成 `dist/rss.xml`。按刊号倒序收录全部正式文章，不受首页六篇上限或精选设置影响。示例和写作指南不进入订阅源。

- 发布时间取文章文件首次加入 Git 的提交时间。修改旧文会更新标题和摘要，保留原发布时间。保留原来的 `slug`，阅读器就能通过相同的链接识别原文。
- [构建流程](.github/workflows/pages.yml) 会获取完整 Git 历史。本地未提交的新文件没有提交记录，预览时临时使用文件的修改时间。
- 可打开[订阅源](https://sclove889.github.io/rss.xml)检查文章条目。打开后显示 XML 或下载文件都属正常。订阅时粘贴链接即可。
- 如更换域名，同步修改 `src/journal.ts` 中的 `site`，保留末尾的斜杠，并更新本手册中的链接。

<a name="publish"></a>

## 6. 发布到网站并确认生效

提交到 `main` 就会触发 [Publish journal 工作流](.github/workflows/pages.yml)。如果选择了新分支，先创建 Pull Request 并合并到 `main`，网站才会更新。

1. 打开 [Actions → Publish journal](https://github.com/sclove889/sclove889.github.io/actions/workflows/pages.yml)。按刚才写的提交说明找到最新记录，点进去。
2. 查看 `build` 和 `publish`。前者安装依赖、检查代码并生成静态文件，后者部署到 GitHub Pages。**两项都变绿才算发布成功。**
3. 打开[公开首页](https://sclove889.github.io/)和[归档](https://sclove889.github.io/#/archive)。发文后搜索标题，打开文章，检查标题、摘要、插图和手机排版。改过近况就核对首页底部与[近况页](https://sclove889.github.io/#/now)第一项。
4. 想再次发布当前版本，打开上述工作流，选择 **Run workflow**，分支选 `main`，再点击 **Run workflow**。无需重新编辑文章。

<a name="help"></a>

## 7. 常见问题

| 遇到的问题 | 处理办法 |
| --- | --- |
| 找不到铅笔或新建按钮 | 确认已登录有写入权限的账号，分支是 `main`，当前页面是 GitHub 仓库内的文件或目录。 |
| 新文章没有出现在首页 | 先到归档查标题。检查文件是否直接放在 `src/content/published/` 下、扩展名是否为小写 `.md`、刊号是否排在前六。精选也参与排序。 |
| 自己的文章出现「示例」标签 | 检查路径。把文件从 `src/content/posts/` 移到 `src/content/published/`，保留 `slug`，不要在两边各留一份。 |
| 文章点开后内容不对 | 检查有没有重复的 `slug`，或者是否更改过旧文的 `slug`。找不到的文章地址会显示文章归档。 |
| Actions 中找不到刚才的提交 | 检查是否已经提交到 `main`，本地操作还要执行 `git push`。确认 Actions 已启用，且 [.github/workflows/pages.yml](.github/workflows/pages.yml) 还在。 |
| `build` 变红 | 打开报错的步骤，找到第一条错误及文件名。刚改过 `content.ts` 时，先检查漏掉的引号、英文逗号和括号。修正后重新提交。 |
| `publish` 变红 | 查看发布步骤的报错。到 [Settings → Pages](https://github.com/sclove889/sclove889.github.io/settings/pages) 确认 Source 为 **GitHub Actions**。若最新一次只是临时网络失败，可点 **Re-run jobs → Re-run failed jobs**。 |
| 构建成功但网页空白 | 检查新文章开头是否有两行独立的 `---`、字段拼写和英文冒号是否正确、刊号是否为正整数。浏览器在打开网页时才解析文章，格式错误可能到这一步才暴露。 |
| 发布成功但仍看到旧内容 | 先确认成功的是最新提交，稍等片刻再按 `Ctrl + F5`（Mac 用 `⌘ + Shift + R`）或用无痕窗口检查。 |

如果不确定改错了什么，按第 3 节恢复刚改过的文件，再提交一次。不要为了撤销一篇文章的改动覆盖整个仓库。

<a name="local"></a>

## 8. 可选的本地预览和批量发布

只在 GitHub 网页上写文章时可以跳过本节。在电脑本地写作时，使用 Git 和 Node.js 24。先进入已经克隆的仓库目录。若本机还没有仓库，在准备存放项目的目录运行下面两行。

```powershell
git clone https://github.com/sclove889/sclove889.github.io.git
Set-Location sclove889.github.io
```

开始编辑前先检查本地是否有未提交的修改。确认工作区干净后同步最新版本，再启动预览。首次运行或依赖更新后执行 `npm ci`。

```powershell
git status
git pull --ff-only
npm ci
npm run dev
```

打开终端里显示的 `Local` 地址，通常是 `http://localhost:5173/`。保存文件即可预览。按 `Ctrl + C` 停止服务。确认无误后，依次执行下面的命令，将示例路径换成实际改动的文件名。

如果本机装有 Chrome，可以先运行 `npm run test:layout`。它会在手机和电脑宽度下用独立样例检查目录开合、缩进、公式起点、主等号、①② 的位置和说明换行。实际文章仍可在预览中对照原稿检查。

```powershell
npm run build
git status --short
git add -- src/content/published/my-first-ai-note.md
git diff --cached
git commit -m "发布第一篇 AI 笔记"
git push origin main
```

- 构建失败就先停下排错。需要同时提交多篇文章时，在 `git add --` 后列出所有目标文件路径，空格分隔。新增了插图就加上 `public/images/实际文件名`，改了精选或资料就加上 `src/content.ts`。
- 在本地删除文件后，同样用 `git add -- 原文件路径` 记录这次删除。先检查 `git diff --cached`，只提交准备公开的内容。
- 如果 Git 提示远端有更新，先确认网页上有无新提交，保留自己的修改再同步。不要强制推送。
- `dist/` 是构建产物，`node_modules/` 是依赖目录。两者都无需手动上传。推送后执行第 6 节的检查。

## 参考与许可

GitHub 官方操作说明涵盖[新建文件](https://docs.github.com/en/repositories/working-with-files/managing-files/creating-new-files)、[编辑文件](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files)、[删除文件或目录](https://docs.github.com/en/repositories/working-with-files/managing-files/deleting-files-in-a-repository)、[手动发布](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)与[重试工作流](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs)。

本博客根据 VibeFather 的 [Personal Blog Website](https://vibefather.ai/t/personal-blog-website) 模板改编，模板采用 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)。中文排版使用系统黑体，插图为本项目绘制。字体和图标来源见[许可说明](public/credits.txt)。

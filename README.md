# 小C的一亩三分地 · 博客维护手册

[打开博客](https://sclove889.github.io/) · [查文章](https://sclove889.github.io/#/archive) · [新建文章](https://github.com/sclove889/sclove889.github.io/new/main/src/content/published) · [编辑站点资料](https://github.com/sclove889/sclove889.github.io/edit/main/src/content.ts) · [查看发布进度](https://github.com/sclove889/sclove889.github.io/actions/workflows/pages.yml)

**平时用浏览器就能维护。** 登录有写入权限的 GitHub 账号，确认分支是 `main`。每篇文章对应一个 `.md` 文件。保存到 `main` 后，GitHub 会自动生成并发布网站，无需再上传文件。

> 这是公开仓库。提交前检查个人信息、未公开的草稿、密码和密钥。分支和提交历史也公开，私人草稿请先留在自己的设备上。

| 我想做什么 | 去哪里操作 |
| --- | --- |
| 写新文章 | [新建正式文章](https://github.com/sclove889/sclove889.github.io/new/main/src/content/published)，复制下方模板 |
| 找文章、改标题、改正文 | [正式文章目录](src/content/published/) 或 [示例文章目录](src/content/posts/) |
| 修改首页的《写在第一页》 | [编辑 first-page.md](https://github.com/sclove889/sclove889.github.io/edit/main/src/content/published/first-page.md) |
| 换精选、改简介、更新近况或社交账号 | [编辑 src/content.ts](https://github.com/sclove889/sclove889.github.io/edit/main/src/content.ts) |
| 检查发布、查失败原因 | [Actions → Publish journal](https://github.com/sclove889/sclove889.github.io/actions/workflows/pages.yml) |
| 找回删掉的文件，查看以前的版本 | [main 提交历史](https://github.com/sclove889/sclove889.github.io/commits/main/) |

**手册目录**　[新增](#add) · [查询](#find) · [修改、删除、恢复](#change) · [精选与近况](#now) · [个人资料与社交账号](#social) · [发布](#publish) · [排错](#help) · [本地操作](#local)

<a name="add"></a>

## 1. 新增一篇文章

1. 打开[正式文章目录](src/content/published/)，点击 **Add file → Create new file**。也可以点本页顶部的「新建文章」。
2. 文件名填 `my-first-ai-note.md`。建议使用小写英文、数字和短横线，以小写 `.md` 结尾。每次发新文换一个文件名，直接放在这个目录下。
3. 复制下面代码框里的全部文字，保留开头和中间的两行 `---`。换掉示例标题、摘要和正文。`14` 是示例刊号，发文前查一下已有最大刊号，再加一。
4. 点击 **Preview** 粗看文字，切回 **Edit** 修改。GitHub 的预览与博客实际样式有差别。想在公开前检查真实版式，可按第 8 节在本地运行。
5. 点击 **Commit changes…**，填写提交说明，例如「发布第一篇 AI 笔记」。选择直接提交到 `main`，再点 **Commit changes**。然后按第 6 节检查上线结果。

```md
---
slug: my-first-ai-note
title: 我的第一篇 AI 笔记
volume: IV
issueNum: 14
readingMins: 3
tags: [AI, 学习笔记]
series:
seriesPart: 0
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
| `slug` | 文章地址最后一段。全站唯一，包括示例文章。用小写英文、数字、短横线，不要用斜杠和空格。改标题时保留它，旧链接就能继续使用。 |
| `title` | 网页标题，正文无需再写一次大标题。 |
| `volume` | 卷号，例如 `IV`。填 `V` 会新建第五卷。相同卷号的文章在归档中归为一组。 |
| `issueNum` | 正整数刊号，例如 `14`。全站尽量不重复。正式文章优先于示例文章，同类文章按刊号从大到小排列。 |
| `readingMins` | 手填预计阅读分钟数，写数字 `3` 即可。 |
| `tags` | 例如 `[AI, 学习笔记]`。至少留一个标签。使用相同的拼写和大小写，标签页会自动汇总。 |
| `series`、`seriesPart` | 单篇文章留空系列名、序号填 `0`。连载文章填相同系列名，例如 `AI 入门`，序号依次填 `1`、`2`、`3`，阅读页自动生成导航。 |
| `figureKey` | 选择内置插图。`press` 压书机、`train` 列车、`compass` 罗盘、`bench` 终端、`studio` 书桌。 |
| `excerpt` | 一两句摘要，用在首页、归档、阅读页和 RSS 预览中。 |
| `caption` | 精选封面的图注。正文插图的方括号留空时也会使用它。 |

### 正文写法

编辑器支持常用 Markdown 的一部分。每个段落、标题、引用、插图、代码块和脚注之间都留一行空白。可以直接复制下面需要的部分。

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
- `![图注](figure)` 使用本篇的 `figureKey`。普通图片地址、Markdown 超链接、表格和列表目前没有专门的渲染支持，可能直接显示原始标记。
- 写代码时，把语言名接在开头的三个反引号后面。读者可以点「复制代码」。每条脚注的编号与正文引用一一对应。

<a name="find"></a>

## 2. 查找文章和源文件

**知道标题或正文片段**时，打开[文章归档](https://sclove889.github.io/#/archive)，输入关键词。支持标题、摘要、正文、标签和显示的刊号，例如 `No. 01`。可以再点卷号、标签缩小范围。找不到时清空搜索框，选「全部卷」和「全部」。

**知道网址**时，看 `#/post/` 后面的短名称。例如[《写在第一页》](https://sclove889.github.io/#/post/first-page) 的短名称是 `first-page`，文件就是 [first-page.md](src/content/published/first-page.md)。

**知道文件名**时，在仓库的 **Code** 页面按 `t`，输入文件名。若文件名和网址不同，用仓库搜索框搜索 `slug: first-page` 或文章标题。打开 Markdown 文件后点 **Code** 或 **Raw**，可以看到顶部字段和正文原文。

| 目录 | 用途 |
| --- | --- |
| [src/content/published/](src/content/published/) | 自己正式发表的文章，署名 ShiCe。新文章都放这里。 |
| [src/content/posts/](src/content/posts/) | 仅放带「示例」标记的演示文章。可以逐篇删除，不影响正式文章。 |

<a name="change"></a>

## 3. 修改、删除和恢复

### 修改已经发布的文章

1. 打开目标 `.md` 文件，点击右上角铅笔 **Edit this file**。若正在看 **Raw** 纯文本，先返回文件页。
2. 修改内容。修正错字只改正文，更换标题只改 `title`。若摘要、图注也需要变化，分别修改 `excerpt` 和 `caption`。正文里单独写过的图注要一并改。
3. 点 **Commit changes…**，写清修改内容，提交到 `main`。发布成功后刷新原链接核对。

### 删除一篇或全部示例

1. 打开[示例目录](src/content/posts/)或[正式目录](src/content/published/)。点进文件，先核对 `title` 和 `slug`。如果正是首页精选，建议先按第 4 节换好精选。
2. 点文件右上角 **… → Delete file**。核对路径，填写提交说明，点 **Commit changes** 提交到 `main`。
3. 想一次清空演示文章，可在**确认当前目录是 `src/content/posts/` 且里面全是示例后**，用目录菜单的 **Delete directory**。请保留 `src/content/published/` 和上级 `src/content/`。
4. 等发布成功，在归档里搜索原标题确认下线。旧链接找不到对应文章时会跳到列表首篇，因此只看旧链接容易误判。标签、系列、相关文章和 RSS 预览会重新计算。

删光示例后，空目录可能从 GitHub 消失。若只剩开场白，首页仍显示精选，「最新文章」和「相关文章」会暂时隐藏。删除公开文件后，过去的提交仍可能包含原文。

### 恢复误删或改错的文章

1. 在[提交历史](https://github.com/sclove889/sclove889.github.io/commits/main/)里找到误操作，点开该提交，进入它的前一个版本（`parent` 旁边的短编号）。也可从仍存在的文件页点 **History** 找到正确版本。
2. 点 **Browse files** 查看当时的文件，找到原路径，点 **Raw**，复制全部原文，包括两行 `---` 和所有字段。
3. 回到当前 `main`。文件还在就用铅笔替换错误内容，文件已删就按原目录和原文件名重新创建，把原文粘回去。目录消失时可以从仓库根目录新建完整路径，例如 `src/content/posts/example.md`。
4. 提交恢复操作，检查原网址及归档。这样只恢复指定文件，期间其他文章的改动会保留。

<a name="now"></a>

## 4. 换首页精选，更新「最近在折腾」

打开[站点资料文件](https://github.com/sclove889/sclove889.github.io/edit/main/src/content.ts)，按 `Ctrl + F`（Mac 用 `⌘ + F`）搜索对应字段。这里编辑的是 TypeScript。只改引号里的文字，保留英文引号、逗号和方括号。中间需要引号时可以用中文的「」或“”。

**换精选**。找到 `first: 'first-page'`，把 `first-page` 改为目标文章的 `slug`，例如 `first: 'my-first-ai-note'`。先发布该文章，再改精选。不要填文件名、完整网址或文章标题。

- 精选固定显示在首页上方。其余文章按顺序显示在「最新文章」，最多六篇。
- 若指定文章不存在，首页会使用列表第一篇。精选封面看目标文章的 `figureKey`、`caption`，导语看 `excerpt`。

**改近况**。找到 `now: {` 下的 `projects: [`。每行的第一个字符串是项目名称，第二个字符串是一句描述。首页「最近在折腾」取第一行，[近况页](https://sclove889.github.io/#/now)展示全部项目。把想展示的项目移到最前面，两处一起更新。

```ts
projects: [
  ['对比两种提问方式', '给同一个问题补上例子，观察回答有哪些变化。'],
  ['整理学习笔记', '把一次实验拆成可以跟着操作的几个步骤。'],
],
```

新增项目时在数组内补一整行，删除时删掉对应整行。若暂时没有项目，使用 `projects: [],`，首页改用 `now.intro` 的内容。近况里的「桌面上」对应 `notes`，书单对应 `shelf`。初始示例书单会随示例文章清空。写自己书单时可将 `shelf: !hasSamples ? [] : [` 改为 `shelf: [`，并把 `reading` 改成 `reading: '阅读清单',`。

<a name="social"></a>

## 5. 改作者信息和页脚账号

这些设置也在 [src/content.ts](src/content.ts)。修改后按第 6 节发布。

| 想修改的内容 | 在文件中找什么 |
| --- | --- |
| 署名、所在地、首页简介 | `const author`、`const location`、`bio:`。简介填 `''` 即隐藏。 |
| 关于页的两段文字 | `about` 下的 `paragraphs`。首页简介和关于页独立维护。 |
| 站名 | `const brand`。同时检查 [index.html](index.html) 的 `title`、首页红色 C 的断行和公众号名。 |
| GitHub、B 站、小红书 | `social` 下的 `github.href`、`bilibili.href`、`redNote.href`，填写以 `https://` 开头的个人主页网址。 |
| 微信公众号 | `social` 下的 `wechat.name` 控制复制的名称。点微信图标可以直接扫码、保存二维码或复制公众号名。 |

**更换公众号二维码**。把新的 JPG 图片命名为 `wechat-qr.jpg`，打开 [src/images/](src/images/)，点 **Add file → Upload files**，上传同名文件并提交到 `main`。发布后打开博客，点页脚的微信图标，扫码核对公众号。图上的名称与头像来自图片，改名时请同时更新图片和 `wechat.name`。

主页和文章页共用同一个页脚。RSS 图标打开可复制的 XML 预览。网站没有邮件订阅表单，阅读主题和字号保存在读者自己的浏览器里。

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
| 新文章没有出现在首页 | 先到归档查标题。看文件是不是直接放在 `src/content/published/` 下、扩展名是否为小写 `.md`、刊号是否正确。精选不会在最新列表重复显示。 |
| 自己的文章出现「示例」标签 | 检查路径。把文件从 `src/content/posts/` 移到 `src/content/published/`，保留 `slug`，不要在两边各留一份。 |
| 文章点开后内容不对 | 检查有没有重复的 `slug`，或者是否更改过旧文的 `slug`。找不到的文章地址会回退到首篇。 |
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

```powershell
npm run build
git status --short
git add -- src/content/published/my-first-ai-note.md
git diff --cached
git commit -m "发布第一篇 AI 笔记"
git push origin main
```

- 构建失败就先停下排错。需要同时提交多篇文章时，在 `git add --` 后列出所有目标文件路径，空格分隔。改了精选或资料就加上 `src/content.ts`。
- 在本地删除文件后，同样用 `git add -- 原文件路径` 记录这次删除。先检查 `git diff --cached`，只提交准备公开的内容。
- 如果 Git 提示远端有更新，先确认网页上有无新提交，保留自己的修改再同步。不要强制推送。
- `dist/` 是构建产物，`node_modules/` 是依赖目录。两者都无需手动上传。推送后执行第 6 节的检查。

## 参考与许可

GitHub 官方操作说明涵盖[新建文件](https://docs.github.com/en/repositories/working-with-files/managing-files/creating-new-files)、[编辑文件](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files)、[删除文件或目录](https://docs.github.com/en/repositories/working-with-files/managing-files/deleting-files-in-a-repository)、[手动发布](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)与[重试工作流](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs)。

本博客根据 VibeFather 的 [Personal Blog Website](https://vibefather.ai/t/personal-blog-website) 模板改编，模板采用 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)。中文排版使用系统黑体，插图为本项目绘制。字体和图标来源见[许可说明](public/credits.txt)。

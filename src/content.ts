import diagramGuideSource from './content/examples/diagrams.md?raw'
import githubIcon from './icons/github.svg'
import bilibiliIcon from './icons/bilibili.svg'
import wechatIcon from './icons/wechat.svg'
import wechatQr from './images/wechat-qr.jpg'
import redNoteIcon from './icons/xiaohongshu.svg'
import { readerLabels } from './readerLabels'

export interface Post {
  slug: string
  title: string
  volume: string
  issueNum: number
  readingMins: number
  tags: string[]
  series: string
  seriesPart: number
  cover?: string
  figureKey: 'train' | 'press' | 'compass' | 'bench' | 'studio'
  excerpt: string
  caption: string
  sample: boolean
  body: string
}

// The journal uses flat YAML fields and inline tag lists.
function parsePost(raw: string, sample: boolean): Post {
  const match = raw.replace(/\r/g, '').trim().match(/^---\n([\s\S]*?)\n---\n([\s\S]+)$/)
  if (!match) throw new Error('Missing Markdown front matter')
  const fields = Object.fromEntries(match[1].split('\n').filter(Boolean).map(line => {
    const at = line.indexOf(':')
    return [line.slice(0,at).trim(), line.slice(at+1).trim().replace(/^(['"])(.*)\1$/, '$2')]
  }))
  const { slug, title, volume, issueNum, readingMins, tags, series, seriesPart, cover, figureKey, excerpt, caption } = fields
  if (!slug || !title || !Number(issueNum) || !tags || !volume) throw new Error('Invalid post: ' + slug)
  return {
    sample, slug, title, volume, issueNum: Number(issueNum), readingMins: Number(readingMins),
    tags: tags.replace(/^\[|\]$/g,'').split(',').map(s => s.trim().replace(/['"]/g,'')),
    series: series || '', seriesPart: Number(seriesPart) || 0,
    cover, figureKey: (figureKey || 'bench') as Post['figureKey'], excerpt, caption, body: match[2].trim()
  }
}
// A reference page for the handbook, kept out of the archive, tags and RSS.
export const diagramGuide = parsePost(diagramGuideSource, true)
const examples = import.meta.glob<string>('./content/posts/*.md', { query: '?raw', import: 'default', eager: true })
const published = import.meta.glob<string>('./content/published/*.md', { query: '?raw', import: 'default', eager: true })
const byNumber = (a: Post, b: Post) => b.issueNum - a.issueNum
const originals = Object.values(published).map(raw => parsePost(raw,false)).sort(byNumber)
export const posts = [...originals, ...Object.values(examples).map(raw => parsePost(raw,true)).sort(byNumber)]
export const volumes = [...new Set(posts.map(p => p.volume))]
  .sort((a, b) => Number(b === '前言') - Number(a === '前言'))
export const topics = [...new Set(posts.flatMap(p => p.tags))]

const hasSamples = posts.some(p => p.sample)
const brand = '小C的一亩三分地'
const author = 'ShiCe'
const location = '中国'

export const content = {
  sample: '示例', sampleByline: '示例文章', first: 'reinforcement-learning-an-introduction',
  brand, author, location, bio: '我是 ShiCe，对世界保持好奇，对技术保持热情。喜欢把复杂的问题拆开研究，再用简单的语言讲给别人听。这里收录我的探索、实践，以及一路走来的思考。偶尔也聊聊技术之外的生活。',
  links: {
    home: '#/home', archive: '#/archive', tags: '#/tags', about: '#/about', now: '#/now',
    post: (slug: string) => '#/post/' + slug,
    tag: (name: string) => '#/tags/' + encodeURIComponent(name),
    credits: './credits.txt',
    template: '',
    site: 'https://sclove889.github.io/',
  },
  nav: { home: '首页', archive: '归档', tags: '标签', about: '关于', now: '近况' },
  ui: {
    skip: '跳到正文', nav: '主导航', theme: '阅读主题', size: '正文字号',
    themes: { paper: '纸白', sepia: '暖黄', dark: '夜间' },
    sizes: { sm: '小号字', md: '标准字号', lg: '大号字' },
    feed: '预览 RSS 订阅源', footer: author + ' · ' + location,
    byline: '文 / ' + author, open: '阅读', template: 'Template by VibeFather',
    feedName: 'RSS', count: (n: number) => '共 ' + n + ' 篇',
  },
  home: {
    kicker: 'An independent journal', feature: '本期精选', read: '阅读全文',
    latest: '最新文章', archive: '查看归档',
    progress: 'Work in progress', current: '最近在折腾', seeNow: '看看我的近况',
  },
  social: {
    label: '社交平台',
    github: { label: 'GitHub', icon: githubIcon, href: 'https://github.com/sclove889' },
    bilibili: { label: '哔哩哔哩（B 站）', icon: bilibiliIcon, href: 'https://space.bilibili.com/483321111' },
    wechat: {
      label: '微信公众号', icon: wechatIcon, name: '小C的一亩三分地',
      qr: wechatQr, view: '查看二维码原图', save: '保存二维码',
      hint: '用微信扫码，或保存后在「扫一扫」中选择相册。',
      copy: '复制公众号名称', done: '已复制', manual: '请长按或选中名称复制', close: '关闭',
    },
    redNote: { label: '小红书', icon: redNoteIcon, href: 'https://www.xiaohongshu.com/user/profile/674a658d000000001d02d601' },
  },
  archive: {
    title: '文章归档', intro: '所有文章按卷收好。可以挑一个话题，也可以搜一句还记得的话。',
    search: '搜索标题、标签或正文…', all: '全部', volumes: '全部卷', byVolume: '按卷筛选', byTopic: '按标签筛选',
    empty: '没有找到符合条件的文章。', clear: '清除筛选',
  },
  tags: { title: '标签', intro: '挑一个话题，看看收在它下面的文字。', all: '全部话题' },
  about: {
    title: '关于 ' + author,
    intro: '这里是「' + brand + '」。',
    paragraphs: [
      '我是 ' + author + '，在' + location + '。欢迎来我的一亩三分地坐坐。',
      '这里是一处放文字的地方。' + (hasSamples ? '带有「示例」标记的是模板演示文章。' : '') + '归档按卷排列。如果你记得其中一句话，也可以直接在归档里搜。'
    ],
    caption: '另一张工作台。屏幕亮着，手边有书和一杯茶。',
    colophon: '关于本站', build: '文章以 Markdown 文件保存，插图用 SVG 绘制。中文使用设备自带黑体，西文字体随网页加载，阅读偏好只留在你的浏览器里。',
    fonts: [['黑体','中文标题与正文'],['Inter','西文、刊名与导航'],['JetBrains Mono','代码与刊号']],
    credits: '设计与字体许可',
  },
  now: {
    season: 'Current season', title: '最近在做什么',
    intro: location + ' · 小站从一篇开场白开始。',
    building: '正在做', desk: '桌面上', reading: hasSamples ? '阅读清单 · 示例' : '阅读清单',
    projects: [
      ['把这个小站搭起来', '首页、归档和阅读页已经就位。右上角可以调节纸色和字号。'],
      ['整理文章', hasSamples ? '把《写在第一页》放进归档，给示例文章单独做了标记。' : '把文章按卷收好，给下一篇留个位置。'],
    ],
    notes: hasSamples ? '一篇开场白，几页关于折纸、装订和排字的示例，还有下一篇的空白页。' : '一篇开场白，一篇强化学习笔记，还有下一篇的空白页。',
    empty: '书单暂时留白。',
    shelf: !hasSamples ? [] : [
      ['纸张的纹路', '一本关于纸纤维、折痕和书脊的小册子。'],
      ['慢车靠站', '从一座小站出发，沿支线铁路读风景。'],
      ['铅字之间', '练习看见一行字里那些细小的空白。'],
      ['手边的工具', '从被磨亮的木柄认识一门手艺。'],
    ],
  },
  reader: readerLabels,
  rss: { title: 'RSS 订阅源', hint: '这里列出全部文章的 XML 内容，可复制到剪贴板。', copy: '复制 XML', done: '已复制', manual: '请手动复制已选内容', close: '关闭', description: author + '的个人博客' },
}

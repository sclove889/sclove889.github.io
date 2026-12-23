// Site and feed share the same article metadata and permanent links.
export const brand = '小C的一亩三分地'
export const author = 'ShiCe'
export const site = 'https://sclove889.github.io/'
export const feedUrl = new URL('rss.xml', site).href
export const postPath = (slug: string) => '#/post/' + encodeURIComponent(slug)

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
export function parsePost(raw: string, sample: boolean): Post {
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
    cover, figureKey: (figureKey || 'bench') as Post['figureKey'], excerpt: excerpt || '', caption, body: match[2].trim()
  }
}

export const byNumber = (a: Post, b: Post) => b.issueNum - a.issueNum

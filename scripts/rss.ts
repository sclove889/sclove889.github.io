import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import type { Plugin } from 'vite'
import { author, brand, byNumber, feedUrl, parsePost, postPath, site } from '../src/journal'

function xml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&apos;')
}

function firstPublished(root: string, path: string) {
  // Use the oldest addition, even if an article was deleted and restored.
  let first: string | undefined
  try {
    const history = execFileSync('git', [
      'log', '--follow', '--diff-filter=A', '--format=%cI', '--', path,
    ], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
    first = history.trim().split(/\r?\n/).at(-1)
  } catch (error) {
    // Local source archives have no Git history. Deployment must use the original dates.
    if (process.env.GITHUB_ACTIONS) throw error
  }
  return (first ? new Date(first) : statSync(join(root, path)).mtime).toUTCString()
}

export function buildFeed(root: string) {
  const directory = 'src/content/published'
  const articles = join(root, directory)
  const files = existsSync(articles) ? readdirSync(articles, { withFileTypes: true }) : []
  const entries = files
    .filter(file => file.isFile() && !file.name.startsWith('.') && file.name.endsWith('.md'))
    .map(file => {
      const path = directory + '/' + file.name
      const post = parsePost(readFileSync(join(root, path), 'utf8'), false)
      return { ...post, pubDate: firstPublished(root, path) }
    }).sort(byNumber)

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>' + xml(brand) + '</title>',
    '    <link>' + xml(site) + '</link>',
    '    <atom:link href="' + xml(feedUrl) + '" rel="self" type="application/rss+xml"/>',
    '    <description>' + xml(author + '的个人博客') + '</description>',
    '    <language>zh-CN</language>',
    ...entries.flatMap(post => {
      const url = xml(new URL(postPath(post.slug), site).href)
      return [
        '    <item>',
        '      <title>' + xml(post.title) + '</title>',
        '      <link>' + url + '</link>',
        '      <guid isPermaLink="true">' + url + '</guid>',
        '      <pubDate>' + post.pubDate + '</pubDate>',
        '      <description>' + xml(post.excerpt) + '</description>',
        ...post.tags.map(tag => '      <category>' + xml(tag) + '</category>'),
        '    </item>',
      ]
    }),
    '  </channel>', '</rss>', '',
  ].join('\n')
}

export function rssPlugin(): Plugin {
  let root: string
  return {
    name: 'journal-rss',
    configResolved(config) { root = config.root },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'rss.xml', source: buildFeed(root) })
    },
    configureServer(server) {
      server.middlewares.use('/rss.xml', (_req, res) => {
        const feed = buildFeed(root)
        res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8')
        res.end(feed)
      })
    },
  }
}

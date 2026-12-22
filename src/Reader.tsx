import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, CornerDownLeft } from 'lucide-react'
import { content, posts, type Post } from './content'
import Figure from './Figure'
import './reader.css'

const labels = content.reader
type Block =
  | { type: 'heading', text: string, id: string }
  | { type: 'code', text: string, language: string }
  | { type: 'quote' | 'paragraph' | 'figure', text: string }

function parseEssay(markdown: string) {
  const blocks: Block[] = []
  const notes: { number: string, text: string }[] = []
  const sections: { id: string, text: string }[] = []
  // Split fenced examples first so their line breaks and punctuation stay intact.
  const chunks = markdown.replace(/\r/g, '').split(/(^```[^\n]*\n[\s\S]*?^```[ \t]*$)/gm)
  for (const chunk of chunks) {
    const code = chunk.match(/^```(.*?)\n([\s\S]*?)\n?```[ \t]*$/)
    if (code) {
      blocks.push({ type: 'code', language: code[1].trim(), text: code[2] })
      continue
    }
    for (const part of chunk.trim().split(/\n\s*\n|\n(?=\[\^\d+\]:|## )/)) {
      const text = part.trim()
      if (!text) continue
      const note = text.match(/^\[\^(\d+)\]:\s*([\s\S]*)/)
      const image = text.match(/^!\[(.*?)\]\(figure\)$/)
      if (note) notes.push({ number: note[1], text: note[2] })
      else if (image) blocks.push({ type: 'figure', text: image[1] })
      else if (text.startsWith('## ')) {
        const heading = { id: 'essay-section-' + sections.length, text: text.slice(3).trim() }
        sections.push(heading)
        blocks.push({ type: 'heading', ...heading })
      } else if (text.startsWith('>')) {
        blocks.push({ type: 'quote', text: text.replace(/^> ?/gm, '') })
      } else blocks.push({ type: 'paragraph', text })
    }
  }
  if (notes.length) sections.push({ id: 'essay-notes', text: labels.footnotes })
  return { blocks, notes, sections }
}

// The hash holds the article route. Move focus without replacing it.
function jumpTo(id: string) {
  const target = document.getElementById(id)
  target?.focus({ preventScroll: true })
  target?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}

function inline(text: string) {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[\^\d+\])/g).map((value, i) => {
    if (i % 2 === 0) return value
    if (value.startsWith('`')) return <code key={i}>{value.slice(1, -1)}</code>
    if (value.startsWith('**')) return <strong key={i}>{value.slice(2, -2)}</strong>
    if (value.startsWith('*')) return <em key={i}>{value.slice(1, -1)}</em>
    const n = value.slice(2, -1)
    return <sup key={i}><button id={'essay-ref-' + n} onClick={() => jumpTo('essay-note-' + n)}>[{n}]</button></sup>
  })
}

const syntax = /(\/\/[^\n]*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|\b(?:import|from|type|const|let|var|if|else|return|function|async|await|for|of|in|export|default|true|false|new|null|def|print|class|yield|throw|try|catch|\d+)\b)/g
function highlight(text: string) {
  return text.split(syntax).map((value, i) => {
    if (i % 2 === 0) return value
    const token = value.startsWith('//') ? 'comment' : /^['"`]/.test(value) ? 'literal' : 'keyword'
    return <span className={'essay-' + token} key={i}>{value}</span>
  })
}

function CodeBlock({ text, language }: { text: string, language: string }) {
  const code = useRef<HTMLElement>(null)
  const [status, setStatus] = useState<'copy' | 'copied' | 'copyManually'>('copy')
  const languages: Record<string, string> = { js: 'JavaScript', javascript: 'JavaScript', ts: 'TypeScript', typescript: 'TypeScript', python: 'Python' }
  useEffect(() => {
    if (status === 'copy') return
    const timeout = window.setTimeout(() => setStatus('copy'), 2200)
    return () => clearTimeout(timeout)
  }, [status])
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('copied')
    } catch {
      if (code.current) window.getSelection()?.selectAllChildren(code.current)
      setStatus('copyManually')
    }
  }
  return <div className="essay-code">
    <div>
      <span>{languages[language] || language || labels.code}</span>
      <button type="button" onClick={copy} aria-live="polite">
        {status === 'copied' ? <Check size={14}/> : <Copy size={14}/>}
        {labels[status]}
      </button>
    </div>
    <pre tabIndex={0}><code ref={code}>{highlight(text)}</code></pre>
  </div>
}

function EssayBody({ post, parsed }: { post: Post, parsed: ReturnType<typeof parseEssay> }) {
  const { blocks, notes } = parsed
  return <>
    <div className="essay-prose">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'heading': return <h2 key={i} id={block.id} tabIndex={-1}>{block.text}</h2>
          case 'code': return <CodeBlock key={i} text={block.text} language={block.language}/>
          case 'quote': return <blockquote key={i}>{inline(block.text)}</blockquote>
          case 'figure': return <figure key={i}>
            <Figure kind={post.figureKey}/>
            <figcaption>{block.text || post.caption}</figcaption>
          </figure>
          case 'paragraph': return <p key={i}>{inline(block.text)}</p>
        }
      })}
    </div>
    {notes.length > 0 && <section className="essay-notes" id="essay-notes" tabIndex={-1}>
      <h2>{labels.footnotes}</h2>
      <ol>
        {notes.map(({ number, text }) => <li key={number} id={'essay-note-' + number} value={Number(number)} tabIndex={-1}>
          {inline(text)}
          <button aria-label={labels.backToText + ' ' + number} onClick={() => jumpTo('essay-ref-' + number)}>
            <CornerDownLeft size={15}/>
          </button>
        </li>)}
      </ol>
    </section>}
  </>
}

function Series({ post }: { post: Post }) {
  if (!post.series) return null
  const parts = posts.filter(p => p.series === post.series).sort((a, b) => a.seriesPart - b.seriesPart)
  const name = labels.series(post.series)
  return <nav className="essay-series" aria-label={name}>
    <div><strong>{name}</strong> · {labels.part(parts.indexOf(post) + 1)} / {labels.of(parts.length)}</div>
    <div>
      {parts.map((part,i) => <a key={part.slug} href={'#/post/' + part.slug} aria-current={post === part ? 'page' : undefined} title={part.title}>
        {labels.part(i+1)}
      </a>)}
    </div>
  </nav>
}

function Related({ post }: { post: Post }) {
  const rank = (p: Post) => p.tags.filter(tag => post.tags.includes(tag)).length
    + (post.series && post.series === p.series ? 10 : 0)
  if (posts.length < 2) return null
  const cards = posts.filter(p => p.slug !== post.slug).sort((a, b) => rank(b) - rank(a)).slice(0, 3)
  return <section className="essay-related">
    <div>
      <h2>{labels.related}</h2>
      <a href="#/archive">{labels.all}<ArrowRight size={15}/></a>
    </div>
    <div>
      {cards.map(card => <a key={card.slug} href={'#/post/' + card.slug}>
        <span>{labels.issue(card.issueNum)}<ArrowUpRight size={16}/></span>
        <h3>{card.title}{card.sample && <span className='demo-flag'>{content.sample}</span>}</h3>
        <p>{card.excerpt}</p>
      </a>)}
    </div>
  </section>
}

function Contents({ sections }: { sections: ReturnType<typeof parseEssay>['sections'] }) {
  const bar = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(sections[0]?.id)
  useEffect(() => {
    const nodes = sections.map(s => document.getElementById(s.id)).filter((n): n is HTMLElement => n !== null)
    function track() {
      const end = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const ratio = Math.min(1, Math.max(0, window.scrollY / end))
      if (bar.current) bar.current.style.transform = 'scaleX(' + ratio + ')'
      let selected = nodes[0]
      for (const node of nodes) {
        if (node.getBoundingClientRect().top <= window.innerHeight * 0.3 || window.scrollY >= end - 1) selected = node
      }
      setCurrent(selected?.id)
    }
    const observer = new ResizeObserver(track)
    observer.observe(document.body)
    window.addEventListener('scroll', track, { passive: true })
    window.addEventListener('resize', track)
    track()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', track)
      window.removeEventListener('resize', track)
    }
  }, [sections])
  return <>
    <div ref={bar} className="essay-progress" aria-hidden="true"/>
    {sections.length > 0 && <nav aria-label={labels.contents} className="essay-toc">
      <h2>{labels.contents}</h2>
      {sections.map(({ id, text }) => <button key={id} aria-current={current === id ? 'location' : undefined} onClick={() => jumpTo(id)}>
        {text}
      </button>)}
    </nav>}
  </>
}

export default function Reader({ post }: { post: Post }) {
  const parsed = useMemo(() => parseEssay(post.body), [post.body])
  return <div className="essay-reader">
    <a className="essay-back" href="#/archive"><ArrowLeft size={15}/>{labels.archive}</a>
    <div className="essay-spread">
      <article>
        <header className="essay-title">
          <div>{labels.volume(post.volume)}<span>{labels.issue(post.issueNum)}</span>{labels.minutes(post.readingMins)}</div>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <strong>{post.sample ? content.sampleByline : labels.by + content.author}</strong>
        </header>
        <Series post={post}/>
        <EssayBody post={post} parsed={parsed}/>
      </article>
      <Contents sections={parsed.sections}/>
    </div>
    <Related post={post}/>
  </div>
}




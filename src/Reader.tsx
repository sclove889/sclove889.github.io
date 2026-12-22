import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, List } from 'lucide-react'
import { content, posts, type Post } from './content'
import { parseEssay, EssayBody, jumpTo } from './EssayBody'
import './reader.css'

const labels = content.reader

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
  const nav = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!open) return
    const dismiss = (e: Event) => {
      if (e.target instanceof Node && !nav.current?.contains(e.target)) setOpen(false)
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus({ preventScroll: true })
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  useEffect(() => {
    const nodes = sections.map(s => document.getElementById(s.id)).filter((n): n is HTMLElement => n !== null)
    function track() {
      const end = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const ratio = Math.min(1, Math.max(0, window.scrollY / end))
      if (bar.current) bar.current.style.transform = 'scaleX(' + ratio + ')'
      const line = Math.max(112, window.innerHeight * .3)
      const next = nodes.findIndex(node => node.getBoundingClientRect().top > line)
      setCurrent(next < 0 || window.scrollY >= end - 1 ? nodes.length - 1 : Math.max(0, next - 1))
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
  const number = (n: number) => String(n).padStart(2, '0')
  return <>
    <div ref={bar} className="essay-progress" aria-hidden="true"/>
    <nav className="essay-toc" aria-label={labels.contents} ref={nav}>
      <div className="toc-inner">
        <div className="toc-bar">
          <a className="essay-back" href="#/archive"><ArrowLeft size={15}/>{labels.archive}</a>
          {sections.length > 0 &&
            <button ref={toggle} className="toc-toggle" aria-expanded={open} aria-controls="toc-sections"
              onClick={() => setOpen(!open)}>
              <List size={17}/><span>{labels.contents}</span>
              <span className="toc-count">{number(current+1)} <span>/ {number(sections.length)}</span></span>
              <span className="toc-current">{sections[current]?.text}</span>
              <ChevronDown size={15}/>
            </button>}
        </div>
        <div id="toc-sections" className="toc-sections" hidden={!open}>
          {sections.map(({ id, text }, i) => <button key={id} aria-current={current === i ? 'location' : undefined}
            onClick={() => {
              setOpen(false)
              requestAnimationFrame(() => jumpTo(id))
            }}>
            <span aria-hidden="true">{number(i+1)}</span>{text}
          </button>)}
        </div>
      </div>
    </nav>
  </>
}

export default function Reader({ post, guide = false }: { post: Post; guide?: boolean }) {
  const parsed = useMemo(() => parseEssay(post.body), [post.body])
  return <div className="essay-reader">
    <Contents sections={parsed.sections}/>
    <div className="essay-spread">
      <article>
        <header className="essay-title">
          <div>{guide ? '写作指南' : labels.volume(post.volume)}
            <span>{guide ? '排版示例' : labels.issue(post.issueNum)}</span>{labels.minutes(post.readingMins)}
          </div>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          {!guide && <strong>{post.sample ? content.sampleByline : labels.by + content.author}</strong>}
        </header>
        <Series post={post}/>
        <EssayBody post={post} parsed={parsed}/>
      </article>
    </div>
    {!guide && <Related post={post}/>}
  </div>
}

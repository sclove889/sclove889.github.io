import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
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

export default function Reader({ post, guide = false }: { post: Post; guide?: boolean }) {
  const parsed = useMemo(() => parseEssay(post.body), [post.body])
  return <div className="essay-reader">
    <a className="essay-back" href="#/archive"><ArrowLeft size={15}/>{labels.archive}</a>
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
      <Contents sections={parsed.sections}/>
    </div>
    {!guide && <Related post={post}/>}
  </div>
}

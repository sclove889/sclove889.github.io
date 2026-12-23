import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Copy, Crosshair, Moon, Rss, Search, Sun, X } from 'lucide-react'
import { content as c, diagramGuide, posts, topics, volumes, type Post } from './content'
import { readerStorage, sizes, themes } from './data/readerStorage'
import { safeAddress } from './safeAddress'
import Figure from './Figure'
import SocialLinks from './SocialLinks'
import Reader from './Reader'

const { links, home, ui, reader, archive } = c
type Page = keyof typeof c.nav

function Brand({ display = false }: { display?: boolean }) {
  const index = c.brand.indexOf('C')
  if (index < 0) return <>{c.brand}</>
  const suffix = c.brand.slice(index + 1)
  return <>{c.brand.slice(0, index)}<b className="brand-c">C</b>{display ?
    <>{suffix.slice(0, 1)}<wbr/><span>{suffix.slice(1)}</span></> : suffix}</>
}

function Logo() {
  return <a className="wordmark" href={links.home}><Crosshair size={19} strokeWidth={1.35}/><span><Brand/></span></a>
}

function Header({ current, rss }: { current: string; rss: () => void }) {
  const [theme,setTheme] = useState(readerStorage.theme)
  const [size,setSize] = useState(readerStorage.size)
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.dataset.size = size
  },[theme,size])
  return <header className="site-head">
    <div className="shell top">
      <Logo/>
      <nav aria-label={ui.nav}>{(Object.keys(c.nav) as Page[]).map(key =>
        <a key={key} href={links[key]} aria-current={current === key ? 'page' : undefined}>{c.nav[key]}</a>
      )}</nav>
      <div className="controls flex items-center">
        <div className="seg" role="group" aria-label={ui.theme}>
          {themes.map(t => <button type="button" key={t} aria-pressed={theme===t} onClick={() => {
            setTheme(t); readerStorage.setTheme(t)
          }}>{t==='paper' ? <Sun size={13}/> : t==='dark' ? <Moon size={12}/> : null}{ui.themes[t]}</button>)}
        </div>
        <div className="seg sizes" role="group" aria-label={ui.size}>
          {sizes.map((s,i) => <button key={s} title={ui.sizes[s]} aria-label={ui.sizes[s]} aria-pressed={size===s} onClick={()=>{
            setSize(s); readerStorage.setSize(s)
          }}>{['A−','A','A+'][i]}</button>)}
        </div>
        <button className="rss-icon" aria-label={ui.feed} title={ui.feed} aria-haspopup="dialog" onClick={rss}><Rss size={16}/></button>
      </div>
    </div>
  </header>
}

function Meta({ p }: { p:Post }) {
  return <div className="meta"><span>{reader.issue(p.issueNum)}</span><span>{reader.volume(p.volume)}</span><span>{reader.minutes(p.readingMins)}</span></div>
}

function Ledger({ list, title, more=false }: { list:Post[]; title:string; more?:boolean }) {
  return <section className="ledger">
    <div className="ledger-top">
      <h2>{title}</h2>
      {more ? <a className="text-link" href={links.archive}>{home.archive}<ArrowRight size={16}/></a>
        : <span className="count">{ui.count(list.length)}</span>}
    </div>
    {list.map(p => <article className="row-entry" key={p.slug}>
      <Meta p={p}/>
      <div>
        <h3><a href={links.post(p.slug)}>{p.title}</a>{p.sample && <span className="demo-flag">{c.sample}</span>}</h3>
        <p>{p.excerpt}</p>
        <div className="tags flex flex-wrap gap-1.5">{p.tags.map(t=><a key={t} href={links.tag(t)}>{t}</a>)}</div>
      </div>
      <a className="arrow-link" href={links.post(p.slug)} aria-label={ui.open + p.title} tabIndex={-1}><ArrowUpRight size={20}/></a>
    </article>)}
  </section>
}

function NowPreview() {
  const [project] = c.now.projects
  return <section className="now-preview card" aria-labelledby="now-preview-title">
    <div>
      <div className="eyebrow">{home.progress}</div>
      <h2 id="now-preview-title">{home.current}</h2>
      {project ? <p><strong>{project[0]}</strong>{project[1]}</p> : <p>{c.now.intro}</p>}
    </div>
    <a href={links.now} className="text-link">{home.seeNow}<ArrowRight size={16}/></a>
  </section>
}

function FeaturedCover({ post }: { post: Post }) {
  const src = safeAddress(post.cover || '', true)
  const [failed, setFailed] = useState('')
  return <figure>
    <a href={links.post(post.slug)} aria-label={post.title}>
      {src && failed !== src
        ? <img src={src} alt="" referrerPolicy="no-referrer" onError={() => setFailed(src)}/>
        : <Figure kind={post.figureKey}/>}
    </a>
    {post.caption && <figcaption>{post.caption}</figcaption>}
  </figure>
}

function Home() {
  const p = posts.find(entry => entry.slug === c.first) ?? posts[0]
  if (!p) return <PageHeading title={c.brand} intro={ui.byline}/>
  return <>
    <div className="hero">
      <section className="masthead">
        <div className="eyebrow">{home.kicker}</div>
        <h1 aria-label={c.brand}><Brand display/></h1>
        <p className="byline">{ui.byline}</p>
        {c.bio && <p className="bio">{c.bio}</p>}
        <a className="text-link down" href="#latest" onClick={ev=>{
          ev.preventDefault()
          document.getElementById('latest')?.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
          document.getElementById('latest')?.focus({preventScroll:true})
        }}><ArrowDownRight size={16}/>{home.latest}</a>
      </section>
      <article className="feature card">
        <FeaturedCover post={p}/>
        <div className="spot-copy">
          <div className="spot-label"><strong>{home.feature}{p.sample && ' · '+c.sample}</strong><Meta p={p}/></div>
          <h2><a href={links.post(p.slug)}>{p.title}</a></h2>
          <div className="spot-bottom"><p>{p.excerpt}</p><a className="solid" href={links.post(p.slug)}>{home.read}<ArrowUpRight size={16}/></a></div>
        </div>
      </article>
    </div>
    <div id="latest" tabIndex={-1}><Ledger title={home.latest} list={posts.slice(0,6)} more/></div>
    <NowPreview/>
  </>
}

function PageHeading({ pre, title, intro }: { pre?:string; title:string; intro:string }) {
  return <header className="page-heading">
    {pre && <div className="eyebrow">{pre}</div>}
    <h1>{title}</h1><p>{intro}</p>
  </header>
}

function Archive() {
  const [query,search] = useState('')
  const [volume,setVolume] = useState('')
  const [tag,setTag] = useState('')
  const term=query.trim().toLowerCase()
  const list=posts.filter(p=>(!volume || p.volume===volume) && (!tag || p.tags.includes(tag)) &&
    [p.title,p.tags.join(' '),p.excerpt,p.body,reader.issue(p.issueNum)].some(t=>t.toLowerCase().includes(term)))
  return <>
    <PageHeading title={archive.title} intro={archive.intro}/>
    <div className="toolbar card">
      <label className="search-field"><Search size={19}/><input type="search" value={query} onChange={ev=>search(ev.target.value)} placeholder={archive.search} aria-label={archive.search}/></label>
      <div className="chips" role="group" aria-label={archive.byVolume}>
        {['',...volumes].map(v=><button key={v} aria-pressed={v===volume} onClick={()=>setVolume(v)}>{v?reader.volume(v):archive.volumes}</button>)}
      </div>
      <div className="chips" role="group" aria-label={archive.byTopic}>
        {['',...topics].map(t=><button key={t} aria-pressed={tag===t} onClick={()=>setTag(t)}>{t||archive.all}</button>)}
      </div>
    </div>
    <div aria-live="polite">
      {volumes.map(v=>{
        const group=list.filter(p=>p.volume===v)
        return group.length ? <Ledger title={reader.volume(v)} list={group} key={v}/> : null
      })}
      {!list.length && <div className="empty">{archive.empty} <button className="text-link" onClick={()=>{search('');setTag('');setVolume('')}}>{archive.clear}</button></div>}
    </div>
  </>
}

function Tags({selected}: {selected:string}) {
  const byTag=(name:string)=>name ? posts.filter(p=>p.tags.includes(name)) : posts
  return <>
    <PageHeading {...c.tags}/>
    <div className="chips topic-list">
      {['',...topics].map(t=><a key={t} aria-current={selected===t?'page':undefined} href={t?links.tag(t):links.tags}>{t||c.tags.all} <span>{byTag(t).length}</span></a>)}
    </div>
    <Ledger list={byTag(selected)} title={selected||c.tags.all}/>
  </>
}

function About({rss}: {rss:()=>void}) {
  const a=c.about
  return <>
    <PageHeading pre={c.location} {...a}/>
    <div className="about-grid">
      <div>
        {a.paragraphs.map(p=><p key={p}>{p}</p>)}
        <figure className="card"><Figure kind="studio"/><figcaption>{a.caption}</figcaption></figure>
      </div>
      <aside className="card">
        <h2>{a.colophon}</h2><p>{a.build}</p>
        <ul>{a.fonts.map(([font,use])=><li key={font}><span style={{fontFamily:font}}>{font}</span>{use}</li>)}</ul>
        <button className="text-link" aria-haspopup="dialog" onClick={rss}><Rss size={15}/>{ui.feed}<ArrowUpRight size={14}/></button>
        <a className="credits" href={links.credits} target="_blank" rel="noreferrer">{a.credits}</a>
      </aside>
    </div>
  </>
}

function Now() {
  const n=c.now
  const entries=(items: string[][], className: string) => items.map(([name,text]) =>
    <div key={name} className={className}><h3>{name}</h3><p>{text}</p></div>
  )
  return <section className="now">
    <PageHeading pre={n.season} {...n}/>
    {n.projects.length > 0 && <><h2>{n.building}</h2>{entries(n.projects, 'project')}</>}
    <h2>{n.desk}</h2><p>{n.notes}</p>
    <h2>{n.reading}</h2>
    {n.shelf.length ? <div className="shelf grid sm:grid-cols-2 gap-3">{entries(n.shelf, 'card')}</div> : <p>{n.empty}</p>}
  </section>
}

type CopyStatus = 'copying' | 'copied' | 'manual'

function Feed({ status, copy, close }: { status: CopyStatus; copy: () => void; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const address = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  useEffect(() => {
    if (status === 'manual') {
      address.current?.focus()
      address.current?.select()
    }
  }, [status])

  return <dialog ref={dialog} className="feed-dialog" aria-labelledby="rss-title" aria-describedby="rss-hint"
    onCancel={close} onClick={e=>{if(e.currentTarget===e.target) close()}}>
    <div className="feed">
      <div className="flex items-center justify-between">
        <h2 id="rss-title"><Rss size={21}/>{c.rss.title}</h2>
        <button className="feed-close" aria-label={c.rss.close} onClick={close}><X size={19}/></button>
      </div>
      <p id="rss-hint">{c.rss.hint}</p>
      <p role="status">{status === 'manual' ? c.rss.manual : ''}</p>
      <input ref={address} type="url" aria-label={c.rss.address} readOnly value={links.feedUrl}
        onFocus={e=>e.currentTarget.select()} onClick={e=>e.currentTarget.select()}/>
      <div className="flex items-center justify-between gap-2">
        <a href="/rss.xml" target="_blank" rel="noopener noreferrer" className="text-link">
          {c.rss.source}<ArrowUpRight size={15}/>
        </a>
        <button className="solid" onClick={copy} disabled={status === 'copying'} aria-live="polite">
          {status === 'copied' ? <><Check size={16}/>{c.rss.done}</> : <><Copy size={16}/>{c.rss.copy}</>}
        </button>
      </div>
    </div>
  </dialog>
}

export default function App() {
  const [hash,route]=useState(location.hash)
  const [feedStatus, setFeedStatus] = useState<CopyStatus | null>(null)
  const openFeed = async () => {
    setFeedStatus('copying')
    try {
      await navigator.clipboard.writeText(links.feedUrl)
      setFeedStatus(s => s && 'copied')
    } catch {
      setFeedStatus(s => s && 'manual')
    }
  }
  const [page,encoded='']=hash.replace(/^#\/?/,'').split('/')
  let param = encoded
  try { param = decodeURIComponent(encoded) } catch { /* Ignore invalid URL fragments. */ }
  const guide=page==='examples' && param==='diagrams'
  const post=guide ? diagramGuide : posts.find(p=>p.slug===param)
  const current=guide || page==='post' ? (post ? 'post' : 'archive') : Object.hasOwn(c.nav,page) ? page : 'home'
  useEffect(()=>{
    const go=()=>{route(location.hash);setFeedStatus(null)}
    window.addEventListener('hashchange',go)
    return ()=>window.removeEventListener('hashchange',go)
  },[])
  useLayoutEffect(()=>{
    const title=current==='post'&&post?post.title:current==='home'?ui.byline:c.nav[current as Page]
    document.title=current==='home'?c.brand+' · '+title:title+' · '+c.brand
    window.scrollTo(0,0)
  },[hash,current,post])
  return <>
    <button className="skip" onClick={()=>document.getElementById('main')?.focus()}>{ui.skip}</button>
    <Header current={current} rss={openFeed}/>
    <main id="main" tabIndex={-1} className="shell">
      {current==='home'? <Home/> :
        current==='archive'? <Archive/> :
        current==='tags'? <Tags selected={topics.includes(param)?param:''}/> :
        current==='about'? <About rss={openFeed}/> :
        current==='now'? <Now/> : post ? <Reader key={guide ? page : post.slug} post={post} guide={guide}/> : <Home/>}
    </main>
    <footer className="shell"><Logo/><p>{ui.footer}</p>
      <SocialLinks/>
      <button onClick={openFeed} className="text-link footer-rss" title={ui.feed} aria-haspopup="dialog"><Rss size={14}/>{ui.feedName}</button>
      {links.template && <a href={links.template}>{ui.template}</a>}
    </footer>
    {feedStatus && <Feed status={feedStatus} copy={openFeed} close={()=>setFeedStatus(null)}/>}
  </>
}

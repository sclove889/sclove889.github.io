import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Copy, Crosshair, Moon, Rss, Search, Sun, X } from 'lucide-react'
import { content as c, posts, topics, volumes, type Post } from './content'
import { readerStorage, sizes, themes } from './data/readerStorage'
import Figure from './Figure'
import Reader from './Reader'

const { links, home, ui, reader, archive } = c
type Page = keyof typeof c.nav

function Logo() {
  return <a className="wordmark" href={links.home}><Crosshair size={19} strokeWidth={1.35}/><span>{c.brand}</span></a>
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
        <button className="rss-icon" aria-label={ui.feed} title={ui.feed} onClick={rss}><Rss size={16}/></button>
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

function Newsletter() {
  const [joined,setJoined] = useState(readerStorage.subscribed)
  const [error,setError] = useState(false)
  function change(value:boolean) {
    if (!readerStorage.setSubscription(value)) {setError(true); return}
    setError(false)
    setJoined(value)
  }
  return <section className="newsletter card">
    <div><h2>{home.news}</h2><p>{home.note}</p></div>
    <div aria-live="polite">
      {joined ? <div className="flex items-center gap-2 flex-wrap"><Check size={17}/>{home.saved}<button className="text-link" onClick={()=>change(false)}>{home.reset}</button></div> :
        <form onSubmit={e=>{ e.preventDefault(); change(true) }}>
          <input required type="email" autoComplete="email" aria-label={home.field} placeholder={home.placeholder}/>
          <button className="solid" type="submit">{home.submit}<ArrowRight size={16}/></button>
        </form>}
      <small>{error ? home.failed : home.privacy}</small>
    </div>
  </section>
}

function Home() {
  const p = posts.find(entry => entry.slug === c.first) ?? posts[0]
  if (!p) return <PageHeading title={c.brand} intro={ui.byline}/>
  const [before,after] = c.brand.split('C')
  return <>
    <div className="hero">
      <section className="masthead">
        <div className="eyebrow">{home.kicker}</div>
        <h1 aria-label={c.brand}>{after ? <>{before}<em>C</em>{after.slice(0,1)}<wbr/><span>{after.slice(1)}</span></> : c.brand}</h1>
        <p className="byline">{ui.byline}</p>
        {c.bio && <p className="bio">{c.bio}</p>}
        {posts.length > 1 && <a className="text-link down" href="#latest" onClick={ev=>{
          ev.preventDefault()
          document.getElementById('latest')?.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
          document.getElementById('latest')?.focus({preventScroll:true})
        }}><ArrowDownRight size={16}/>{home.latest}</a>}
      </section>
      <article className="feature card">
        <figure><a href={links.post(p.slug)} aria-label={p.title}><Figure kind={p.figureKey}/></a><figcaption>{p.caption}</figcaption></figure>
        <div className="spot-copy">
          <div className="spot-label"><strong>{home.feature}{p.sample && ' · '+c.sample}</strong><Meta p={p}/></div>
          <h2><a href={links.post(p.slug)}>{p.title}</a></h2>
          <div className="spot-bottom"><p>{p.excerpt}</p><a className="solid" href={links.post(p.slug)}>{home.read}<ArrowUpRight size={16}/></a></div>
        </div>
      </article>
    </div>
    {posts.length > 1 && <div id="latest" tabIndex={-1}><Ledger title={home.latest} list={posts.filter(entry=>entry !== p).slice(0,6)} more/></div>}
    <Newsletter/>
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
        <button className="text-link" onClick={rss}><Rss size={15}/>{ui.feed}<ArrowUpRight size={14}/></button>
        <a className="credits" href={links.credits} target="_blank" rel="noreferrer">{a.credits}</a>
      </aside>
    </div>
  </>
}

function Now() {
  const n=c.now
  return <section className="now">
    <PageHeading pre={n.season} {...n}/>
    <h2>{n.building}</h2>
    {n.projects.map(([name,text])=><div key={name} className="project"><h3>{name}</h3><p>{text}</p></div>)}
    <h2>{n.desk}</h2><p>{n.notes}</p>
    <h2>{n.reading}</h2>
    {!n.shelf.length && <p>{n.empty}</p>}<div className="shelf grid sm:grid-cols-2 gap-3">{n.shelf.map(([name,text])=><div key={name} className="card"><h3>{name}</h3><p>{text}</p></div>)}</div>
  </section>
}

const xmlEscape=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const feed = ['<?xml version="1.0" encoding="UTF-8"?>','<rss version="2.0">','  <channel>',
  '    <title>'+xmlEscape(c.brand)+'</title>', '    <link>'+links.site+'</link>',
  '    <description>'+xmlEscape(c.rss.description)+'</description>',
  ...posts.flatMap(p => ['    <item>', '      <title>'+xmlEscape((p.sample?'【'+c.sample+'】':'')+p.title)+'</title>',
    '      <link>'+links.site+links.post(p.slug)+'</link>',
    '      <guid>'+links.site+links.post(p.slug)+'</guid>',
    '      <description>'+xmlEscape(p.excerpt)+'</description>','    </item>']),
  '  </channel>', '</rss>'].join('\n')

function Feed({close}: {close:()=>void}) {
  const dialog=useRef<HTMLDialogElement>(null)
  const text=useRef<HTMLTextAreaElement>(null)
  const [label,setLabel]=useState(c.rss.copy)
  useEffect(()=>{
    const el=dialog.current!
    el.showModal()
    return ()=>el.close()
  },[])
  const copy=async()=>{
    try {await navigator.clipboard.writeText(feed);setLabel(c.rss.done)}
    catch {text.current?.select();setLabel(c.rss.manual)}
  }
  return <dialog ref={dialog} aria-labelledby="rss-title" onCancel={close} onClick={e=>{if(e.currentTarget===e.target) close()}}>
    <div className="feed">
      <div className="flex items-center justify-between"><h2 id="rss-title">{c.rss.title}</h2>
        <button aria-label={c.rss.close} onClick={close}><X size={21}/></button></div>
      <p>{c.rss.hint}</p>
      <textarea ref={text} aria-label={c.rss.title} readOnly value={feed}/>
      <button className="solid" onClick={copy}><Copy size={16}/>{label}</button>
    </div>
  </dialog>
}

export default function App() {
  const [hash,route]=useState(location.hash)
  const [feedOpen,showFeed]=useState(false)
  const openFeed=()=>showFeed(true)
  const [page,encoded='']=hash.replace(/^#\/?/,'').split('/')
  let param = encoded
  try { param = decodeURIComponent(encoded) } catch { /* Ignore invalid URL fragments. */ }
  const current=(Object.hasOwn(c.nav,page) || page==='post')?page:'home'
  const post=posts.find(p=>p.slug===param) || posts[0]
  useEffect(()=>{
    const go=()=>{route(location.hash);showFeed(false)}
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
        current==='now'? <Now/> : post ? <Reader key={post.slug} post={post}/> : <Home/>}
    </main>
    <footer className="shell"><Logo/><p>{ui.footer}</p>
      <button onClick={openFeed} className="text-link"><Rss size={14}/>{ui.feedName}</button>
      {links.template && <a href={links.template}>{ui.template}</a>}
    </footer>
    {feedOpen && <Feed close={()=>showFeed(false)}/>}
  </>
}

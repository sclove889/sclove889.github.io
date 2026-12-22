import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

// Keep the renderer and math fonts out of articles that don't contain formulas.
async function loadKatex() {
  const [{ default: katex }] = await Promise.all([
    import('katex'), import('katex/dist/katex.min.css'),
  ])
  return katex
}

let engine: ReturnType<typeof loadKatex> | undefined

type FormulaProps = { source: string; display?: boolean; grouped?: boolean }

export default function Formula({ source, display = false, grouped = false }: FormulaProps) {
  const target = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = target.current!
    let cancelled = false
    async function typeset() {
      el.classList.remove('math-error')
      el.removeAttribute('title')
      el.textContent = source
      try {
        const katex = await (engine ??= loadKatex())
        if (cancelled) return
        katex.render(source, el, {
          displayMode: display, output: 'htmlAndMathml',
          throwOnError: true, trust: false, maxSize: 30,
        })
      } catch {
        if (cancelled) return
        el.textContent = source
        el.title = '公式未能显示，请检查 LaTeX 语法或刷新页面重试。'
        el.classList.add('math-error')
      }
    }
    typeset()
    return () => { cancelled = true }
  }, [source, display])

  return <span ref={target} className={display ? 'math-block' : 'math-inline'} tabIndex={display && !grouped ? 0 : undefined}/>
}

// Keep a whole calculation together. Mouse users also need a way to see its far end.
export function MathRows({ className, children }: { className: string; children: ReactNode }) {
  const viewport = useRef<HTMLDivElement>(null)
  const [left, setLeft] = useState(false)
  const [right, setRight] = useState(false)
  useEffect(() => {
    const el = viewport.current!
    const update = () => {
      setLeft(el.scrollLeft > 1)
      setRight(el.scrollWidth - el.clientWidth - el.scrollLeft > 1)
    }
    const observer = new ResizeObserver(update)
    observer.observe(el)
    for (const child of el.querySelectorAll(':scope > *, .math-block, .math-inline')) observer.observe(child)
    el.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      el.removeEventListener('scroll', update)
    }
  }, [])

  function pan(direction: number) {
    const el = viewport.current!
    el.scrollBy({ left: direction * Math.round(el.clientWidth * .75),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  return <>
    <div ref={viewport} className={className} role="group"
      aria-label={left || right ? '公式，可左右滚动' : '公式'} tabIndex={left || right ? 0 : undefined}>
      {children}
    </div>
    {(left || right) && <div className="math-pan">
      <button disabled={!left} aria-label="向左查看公式" onClick={() => pan(-1)}><ArrowLeft size={16}/></button>
      <button disabled={!right} aria-label="向右查看公式" onClick={() => pan(1)}><ArrowRight size={16}/></button>
    </div>}
  </>
}

// Ignore equal signs in conditions such as E[G | S = s] and in subscripts.
function mainEquals(formula: HTMLElement) {
  let depth = 0
  for (const atom of formula.querySelectorAll('.katex-html > .base > :is(.mopen, .mclose, .mrel)')) {
    if (atom.classList.contains('mopen')) depth++
    else if (atom.classList.contains('mclose')) depth = Math.max(0, depth - 1)
    else if (!depth && atom.textContent === '=') return atom
  }
}

type TermKey = { left: string; factor: string; right: string }

// Position the key from the actual KaTeX boxes, so font changes and panning keep both lines together.
function KeyedTerms({ source, termKey }: { source: string; termKey: TermKey }) {
  const block = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const formula = block.current!.querySelector<HTMLElement>('.math-block')!
    const key = block.current!.querySelector<HTMLElement>('.term-key')!
    const observer = new ResizeObserver(() => {
      const atoms = [...formula.querySelectorAll('.katex-html > .base > :is(.mord, .mbin, .mopen, .mclose)')]
      const sum = atoms.findIndex(atom => atom.classList.contains('mbin') && atom.textContent === '+')
      if (sum < 1 || !atoms[sum+2]) return
      const origin = key.getBoundingClientRect().left
      const center = (from: number, to = from) =>
        (atoms[from].getBoundingClientRect().left + atoms[to].getBoundingClientRect().right) / 2 - origin
      const factor = center(sum+1)
      const second = center(sum+2, atoms.length-1)
      const positions = [center(0, sum-1), center(sum), factor, (factor+second)/2, second]
      Array.from(key.children).forEach((child, i) => (child as HTMLElement).style.left = positions[i] + 'px')
      key.classList.add('aligned')
    })
    observer.observe(formula)
    return () => observer.disconnect()
  }, [source])

  return <span ref={block} className="term-block">
    <Formula source={source} display grouped/>
    <span className="term-key">
      <span>{termKey.left}</span><span>+</span><Formula source={termKey.factor}/><span>·</span><span>{termKey.right}</span>
    </span>
  </span>
}

type EquationRow = { source: string; note: ReactNode }

export function EquationGroup({ rows, termKey }: { rows: EquationRow[]; termKey?: TermKey }) {
  const group = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = group.current!
    if (rows.length < 2) return
    const head = el.querySelector<HTMLElement>('.math-block')!
    // Measure the typeset left side after KaTeX or its fonts load and on text-size changes.
    const observer = new ResizeObserver(() => {
      const anchor = mainEquals(head)
      const start = head.querySelector('.katex-html')
      const indent = anchor && start ? anchor.getBoundingClientRect().left - start.getBoundingClientRect().left : 0
      el.style.setProperty('--equation-indent', indent + 'px')
    })
    observer.observe(head)
    return () => observer.disconnect()
  }, [rows.length, rows[0].source])

  return <MathRows className="equation-scroll">
    <div className="equation-lines" ref={group}>
      {rows.map(({ source, note }, i) => <div key={i} className="equation-row">
        {termKey && i === rows.length - 1
          ? <KeyedTerms source={source} termKey={termKey}/>
          : <Formula source={source} display grouped/>}
        {note && <span className="equation-note">{note}</span>}
      </div>)}
    </div>
  </MathRows>
}

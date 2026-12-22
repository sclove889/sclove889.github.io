import { useEffect, useRef, type ReactNode } from 'react'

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

// Ignore equal signs in conditions such as E[G | S = s] and in subscripts.
function mainEquals(formula: HTMLElement) {
  let depth = 0
  for (const atom of formula.querySelectorAll('.katex-html > .base > :is(.mopen, .mclose, .mrel)')) {
    if (atom.classList.contains('mopen')) depth++
    else if (atom.classList.contains('mclose')) depth = Math.max(0, depth - 1)
    else if (!depth && atom.textContent === '=') return atom
  }
}

type EquationRow = { source: string; note: ReactNode }

export function EquationGroup({ rows }: { rows: EquationRow[] }) {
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

  return <div className="equation-scroll" role="group" aria-label="公式，可左右滚动" tabIndex={0}>
    <div className="equation-lines" ref={group}>
      {rows.map(({ source, note }, i) => <div key={i} className="equation-row">
        <Formula source={source} display grouped/>
        {note && <span className="equation-note">{note}</span>}
      </div>)}
    </div>
  </div>
}

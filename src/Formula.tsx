import { useEffect, useRef } from 'react'

// Keep the renderer and math fonts out of articles that don't contain formulas.
async function loadKatex() {
  const [{ default: katex }] = await Promise.all([
    import('katex'), import('katex/dist/katex.min.css'),
  ])
  return katex
}

let engine: ReturnType<typeof loadKatex> | undefined

export default function Formula({ source, display = false }: { source: string; display?: boolean }) {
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

  return <span ref={target} className={display ? 'math-block' : 'math-inline'} tabIndex={display ? 0 : undefined}/>
}

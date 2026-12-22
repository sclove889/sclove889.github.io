import { useEffect, useState } from 'react'
import CodeBlock from './CodeBlock'
import ZoomImage from './ZoomImage'

// Only diagram pages need the renderer. Mermaid serializes render requests itself.
async function loadMermaid() {
  const { default: mermaid } = await import('mermaid')
  mermaid.initialize({
    startOnLoad: false, securityLevel: 'strict', suppressErrorRendering: true,
    htmlLabels: false, flowchart: { htmlLabels: false, curve: 'basis', padding: 16 },
    fontFamily: '"Microsoft YaHei", "PingFang SC", sans-serif',
    theme: 'base',
    themeVariables: {
      background: '#ffffff', primaryColor: '#FBF8F1', primaryBorderColor: '#9A695B',
      primaryTextColor: '#1B1B1B', secondaryColor: '#F3EDE0', tertiaryColor: '#FDF2EC',
      lineColor: '#A83B2B', edgeLabelBackground: '#FFF9EF', noteBkgColor: '#FBF8F1',
    },
  })
  return mermaid
}
let engine: ReturnType<typeof loadMermaid> | undefined
let diagramId = 0

export default function Diagram({source, caption}: { source: string; caption?: string }) {
  const [result, setResult] = useState<{source:string; url?:string}>()
  useEffect(() => {
    let cancelled = false
    async function draw() {
      try {
        const mermaid = await (engine ??= loadMermaid())
        if (cancelled) return
        const { svg } = await mermaid.render('essayDiagram' + ++diagramId, source)
        // Display the generated SVG in an image, separate from the page DOM.
        const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
        if (!cancelled) setResult({source, url})
      } catch {
        if (!cancelled) setResult({source})
      }
    }
    draw()
    return () => { cancelled = true }
  }, [source])

  if (result?.source !== source) return <div className="diagram-loading" role="status">正在绘制图表…</div>
  if (!result.url) return <div className="diagram-error">
    <p>图表未能显示。请检查 Mermaid 语法或刷新页面重试。</p>
    <CodeBlock language="mermaid" text={source}/>
  </div>
  return <figure className="mermaid-figure">
    <ZoomImage src={result.url} alt={caption || 'Mermaid 图表'}/>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
}

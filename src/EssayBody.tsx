import { CornerDownLeft } from 'lucide-react'
import { fromMarkdown } from 'mdast-util-from-markdown'
import { gfm } from 'micromark-extension-gfm'
import { gfmFromMarkdown } from 'mdast-util-gfm'
import { math } from 'micromark-extension-math'
import { mathFromMarkdown } from 'mdast-util-math'
import { toString } from 'mdast-util-to-string'
import type { RootContent, Definition, FootnoteDefinition, Heading } from 'mdast'
import type { ReactNode } from 'react'
import { content, type Post } from './content'
import { safeAddress } from './safeAddress'
import Figure from './Figure'
import ZoomImage from './ZoomImage'
import Diagram from './Diagram'
import Formula, { EquationGroup, MathRows } from './Formula'
import CodeBlock from './CodeBlock'

const labels = content.reader

export function parseEssay(markdown: string) {
  const tree = fromMarkdown(markdown, { extensions: [gfm(), math()], mdastExtensions: [gfmFromMarkdown(), mathFromMarkdown()] })
  const definitions = new Map<string, Definition>()
  const notes = new Map<string, FootnoteDefinition>()
  const headingIds = new Map<Heading, string>()
  const sections: { id: string; text: string }[] = []
  for (const node of tree.children) {
    if (node.type === 'definition') definitions.set(node.identifier, node)
    if (node.type === 'footnoteDefinition') notes.set(node.identifier, node)
    if (node.type === 'heading' && node.depth === 2) {
      const id = 'essay-section-' + sections.length
      sections.push({id, text: toString(node)})
      headingIds.set(node, id)
    }
  }
  if (notes.size) sections.push({ id: 'essay-notes', text: labels.footnotes })
  return { tree, definitions, notes, headingIds, sections }
}

export function jumpTo(id: string) {
  const target = document.getElementById(id)
  target?.focus({ preventScroll: true })
  target?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}

function isDisplay(node: RootContent, markdown: string) {
  const start = node.position?.start.offset
  return start != null && markdown.startsWith('$$', start)
}

// Editors such as Typora protect leading tabs with a zero-width space.
const indent = /^\u200b[ \t]+$/

function inlineStep(node: RootContent | undefined, markdown: string) {
  if (node?.type !== 'paragraph') return
  const [label, formula] = node.children
  if (label?.type !== 'text' || formula?.type !== 'inlineMath' || isDisplay(formula, markdown)) return
  return { label: label.value, body: node.children.slice(1) }
}

function termKey(node: RootContent | undefined) {
  if (node?.type !== 'paragraph' || node.children.length !== 3) return
  const [a, factor, b] = node.children
  if (a.type !== 'text' || factor.type !== 'inlineMath' || b.type !== 'text') return
  const left = a.value.match(/^\u200b?[ \t]+([①-⑳])\s*\+\s*$/)?.[1]
  const right = b.value.match(/^\s*·\s*([①-⑳])\s*$/)?.[1]
  if (left && right) return { left, factor: factor.value, right }
}

// A display formula can have a parenthesized explanation with its own math and references.
function equationLine(node: RootContent, markdown: string) {
  if (node.type === 'math') return { source: node.value, note: [] }
  if (node.type !== 'paragraph') return
  const prefix = node.children[0]
  const indented = prefix?.type === 'text' && indent.test(prefix.value)
  const [formula, ...note] = indented ? node.children.slice(1) : node.children
  if (formula?.type !== 'inlineMath' || !isDisplay(formula, markdown)) return
  const first = note[0]
  if (first && first.type !== 'footnoteReference' &&
    !(first.type === 'text' && /^\s*[（(]/.test(first.value))) return
  if (note.some(n => n.type === 'break' || (n.type === 'text' && n.value.includes('\n')))) return
  return { source: formula.value, note }
}

type EssayProps = { post: Post; parsed: ReturnType<typeof parseEssay> }

export function EssayBody({ post, parsed }: EssayProps) {
  const { tree, definitions, notes, headingIds, sections } = parsed
  const seenRefs = new Set<string>()

  function render(node: RootContent, key: number, inLink = false, standalone = false): ReactNode {
    const children = (linked = inLink) => 'children' in node
      ? node.children.map((n,i) => render(n,i,linked))
      : null
    switch (node.type) {
      case 'text':
      case 'html': return node.value
      case 'break': return <br key={key}/>
      case 'thematicBreak': return <hr key={key}/>
      case 'strong': return <strong key={key}>{children()}</strong>
      case 'emphasis': return <em key={key}>{children()}</em>
      case 'delete': return <del key={key}>{children()}</del>
      case 'math': return <Formula key={key} source={node.value} display/>
      case 'inlineMath': {
        // A single-line $$…$$ is also a display formula.
        const display = isDisplay(node, post.body)
        return <Formula key={key} source={node.value} display={display}/>
      }
      case 'inlineCode': return <code key={key}>{node.value}</code>
      case 'paragraph': {
        const child = node.children[0]
        if (node.children.length === 1 && (child.type === 'image' || child.type === 'imageReference')) {
          return render(child,key,false,true)
        }
        if (node.children.some(n => n.type === 'text' && n.value.includes('\t'))) {
          const separate = child.type === 'text' && !child.value.startsWith('\u200b')
          return <p key={key} className={separate ? 'spaced-line tab-columns' : 'spaced-line'}>{node.children.map((n, i) => n.type === 'text'
            ? n.value.split(/(\t| {2,})/).map((part,k) => /^[ \t]+$/.test(part)
              ? <span className="source-gap" key={k}>{part}</span> : part)
            : render(n, i))}</p>
        }
        return <p key={key}>{children()}</p>
      }
      case 'heading': {
        const Tag = (['h2','h2','h3','h4','h5','h6'] as const)[node.depth-1]
        return <Tag key={key} id={headingIds.get(node)} tabIndex={-1}>{children()}</Tag>
      }
      case 'blockquote': return <blockquote key={key}>{children()}</blockquote>
      case 'link':
      case 'linkReference': {
        const link = node.type === 'link' ? node : definitions.get(node.identifier)
        const href = safeAddress(link?.url ?? '')
        if (!link || !href) return children()
        if (link.url.startsWith('#') && !link.url.startsWith('#/')) {
          // Keep the current hash route intact for heading links inside an essay.
          let name = link.url.slice(1)
          try { name = decodeURIComponent(name) } catch { return children() }
          const section = sections.find(s => s.id === name || s.text === name ||
            s.text.toLowerCase().replace(/\s+/g,'-') === name)
          if (!section) return children()
          return <a key={key} href={link.url} onClick={e=>{e.preventDefault(); jumpTo(section.id)}}>{children(true)}</a>
        }
        const external = new URL(href).origin !== location.origin && !href.startsWith('mailto:')
        return <a key={key} href={href} title={link.title || undefined}
          target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>{children(true)}</a>
      }
      case 'image':
      case 'imageReference': {
        const image = node.type === 'image' ? node : definitions.get(node.identifier)
        const alt = node.alt || ''
        if (image?.url === 'figure' && standalone) {
          return <figure key={key}>
            <Figure kind={post.figureKey}/>
            <figcaption>{alt || post.caption}</figcaption>
          </figure>
        }
        const src = safeAddress(image?.url || '', true)
        const title = image?.title || undefined
        if (inLink) return src ? <img key={key} src={src} alt={alt} loading="lazy" referrerPolicy="no-referrer"/> : alt
        const preview = <ZoomImage key={key} src={src} alt={alt} title={title}/>
        if (!standalone) return preview
        return <figure key={key} className="article-image">{preview}
          {(title || alt) && <figcaption>{title || alt}</figcaption>}
        </figure>
      }
      case 'code':
        if (node.lang?.toLowerCase() === 'math') return <Formula key={key} source={node.value} display/>
        return node.lang?.toLowerCase() === 'mermaid'
          ? <Diagram key={key} source={node.value} caption={node.meta || undefined}/>
          : <CodeBlock key={key} language={node.lang || ''} text={node.value}/>
      case 'table': {
        const [header, ...body] = node.children
        const row = (item: typeof header,i: number, head = false) => {
          const Cell = head ? 'th' : 'td'
          return <tr key={i}>{item.children.map((cell,j)=>
            <Cell key={j} scope={head?'col':undefined} style={{textAlign:node.align?.[j] || 'start'}}>
              {cell.children.map((n,k)=>render(n,k))}
            </Cell>)}</tr>
        }
        return <div className="essay-table" key={key} role="region" aria-label="表格，可左右滚动" tabIndex={0}>
          <table><thead>{row(header,0,true)}</thead>
            <tbody>{body.map((item,i)=>row(item,i))}</tbody>
          </table>
        </div>
      }
      case 'list': return node.ordered ? <ol key={key} start={node.start ?? 1}>{children()}</ol> : <ul key={key}>{children()}</ul>
      case 'listItem': {
        const task = node.checked != null
        return <li key={key} className={task?'essay-task':undefined}>
          {task && <input type="checkbox" checked={!!node.checked} disabled aria-label={node.checked?'已完成':'待办'}/>}
          {children()}
        </li>
      }
      case 'footnoteReference': {
        const id = node.identifier
        const first = !seenRefs.has(id)
        seenRefs.add(id)
        return <sup key={key}><button id={first?'essay-ref-'+id:undefined} onClick={()=>jumpTo('essay-note-'+id)}>[{node.label || id}]</button></sup>
      }
      default: return null
    }
  }

  // Count the lines between source blocks, never newlines inside code or math.
  // Definitions render elsewhere, so their own lines do not become whitespace.
  const blocks: RootContent[] = []
  const extra: number[] = []
  let previousEnd = 0, pending = 0
  for (const block of tree.children) {
    if (block.position) {
      if (previousEnd) pending += Math.max(0, block.position.start.line - previousEnd - 2)
      previousEnd = block.position.end.line
    }
    if (block.type === 'definition' || block.type === 'footnoteDefinition') continue
    extra.push(blocks.length ? pending : 0)
    blocks.push(block)
    pending = 0
  }
  const body: ReactNode[] = []
  for (let i = 0; i < blocks.length; i++) {
    if (extra[i]) {
      body.push(<div key={'gap-' + i} className="essay-blank-lines" aria-hidden="true"
        data-source-line={blocks[i].position?.start.line} data-blank-lines={extra[i]}
        style={{height: extra[i] + 'lh'}}/>)
    }
    // Match the continuation to the rendered label even when fonts or zoom change.
    const lead = inlineStep(blocks[i], post.body)
    if (lead && /[：:]$/.test(lead.label)) {
      const steps = [lead]
      for (let j = i + 1; j < blocks.length && !extra[j]; j++) {
        const step = inlineStep(blocks[j], post.body)
        if (!step || !indent.test(step.label)) break
        steps.push(step)
      }
      if (steps.length > 1) {
        body.push(<MathRows key={i} className="inline-steps">
          {steps.map(({ body: [formula, ...rest] }, j) => <p key={j}>
            <span className="step-start">
              {j === 0 ? lead.label : <span aria-hidden="true" data-indent={lead.label}/>}
              {render(formula, 0)}
            </span>
            {rest.map((n,k) => render(n,k+1))}
          </p>)}
        </MathRows>)
        i += steps.length - 1
        continue
      }
    }
    const first = equationLine(blocks[i], post.body)
    if (!first) {
      body.push(render(blocks[i], i))
      continue
    }
    const rows = [first]
    if (first.source.includes('=') && !first.source.includes('\\begin{')) {
      while (i + rows.length < blocks.length && !extra[i + rows.length]) {
        const next = equationLine(blocks[i + rows.length], post.body)
        if (!next || !/^\s*=/.test(next.source)) break
        rows.push(next)
      }
    }
    if (rows.length === 1 && !first.note.length) {
      body.push(render(blocks[i], i))
      continue
    }
    const key = extra[i + rows.length] ? undefined : termKey(blocks[i + rows.length])
    body.push(<EquationGroup key={i} termKey={key} rows={rows.map(({source, note}) => ({
      source, note: note.length ? note.map((n, k) => render(n, k)) : null,
    }))}/>)
    i += rows.length - 1 + (key ? 1 : 0)
  }

  return <>
    <div className="essay-prose">{body}</div>
    {notes.size > 0 && <section className="essay-notes" id="essay-notes" tabIndex={-1}>
      <h2>{labels.footnotes}</h2>
      <ol>{Array.from(notes,([id,note]) => <li key={id} id={'essay-note-'+id} value={Number(id)||undefined} tabIndex={-1}>
        {note.children.map((node,i)=>render(node,i))}
        {seenRefs.has(id) && <button aria-label={labels.backToText + ' ' + id} onClick={()=>jumpTo('essay-ref-'+id)}>
          <CornerDownLeft size={15}/>
        </button>}
      </li>)}</ol>
    </section>}
  </>
}

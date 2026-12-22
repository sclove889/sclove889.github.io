import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { content } from './content'

const labels = content.reader
const syntax = /(\/\/[^\n]*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|\b(?:import|from|type|const|let|var|if|else|return|function|async|await|for|of|in|export|default|true|false|new|null|def|print|class|yield|throw|try|catch|\d+)\b)/g
function highlight(text: string) {
  return text.split(syntax).map((value, i) => {
    if (i % 2 === 0) return value
    const token = value.startsWith('//') ? 'comment' : /^['"`]/.test(value) ? 'literal' : 'keyword'
    return <span className={'essay-' + token} key={i}>{value}</span>
  })
}

export default function CodeBlock({ text, language }: { text: string, language: string }) {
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

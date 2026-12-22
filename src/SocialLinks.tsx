import { useRef, useState } from 'react'
import { Check, Copy, X } from 'lucide-react'
import { content } from './content'

const { social } = content
const { wechat } = social

function Mark({ icon }: { icon: string }) {
  return <span aria-hidden="true" className="social-mark" style={{ maskImage: 'url("' + icon + '")' }}/>
}

function Profile({ account }: { account: typeof social.github }) {
  return <a href={account.href} title={account.label} aria-label={account.label}
    target="_blank" rel="noopener noreferrer">
    <Mark icon={account.icon}/>
  </a>
}

function WeChat() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [status, setStatus] = useState<'copy'|'done'|'manual'>('copy')

  async function copyName() {
    try {
      await navigator.clipboard.writeText(wechat.name)
      setStatus('done')
    } catch {
      setStatus('manual')
    }
  }

  return <>
    <button type="button" title={wechat.label} aria-label={wechat.label} aria-haspopup="dialog"
      onClick={() => { setStatus('copy'); dialog.current?.showModal() }}>
      <Mark icon={wechat.icon}/>
    </button>
    <dialog className="wechat-dialog" ref={dialog} aria-labelledby="wechat-title"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <div>
        <div className="flex items-center justify-between">
          <h2 id="wechat-title"><Mark icon={wechat.icon}/>{wechat.label}</h2>
          <button type="button" aria-label={wechat.close} onClick={() => dialog.current?.close()}><X size={19}/></button>
        </div>
        <p>{wechat.hint}</p>
        <strong>{wechat.name}</strong>
        <button type="button" className="solid" onClick={copyName}>
          {status==='done' ? <Check size={16}/> : <Copy size={16}/>}
          <span aria-live="polite">{wechat[status]}</span>
        </button>
      </div>
    </dialog>
  </>
}

export default function SocialLinks() {
  return <nav className="social-links" aria-label={social.label}>
    <Profile account={social.github}/>
    <Profile account={social.bilibili}/>
    <WeChat/>
    <Profile account={social.redNote}/>
  </nav>
}

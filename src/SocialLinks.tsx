import { useRef, useState } from 'react'
import { Check, Copy, Download, X } from 'lucide-react'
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
    <dialog className="wechat-dialog" ref={dialog} aria-labelledby="wechat-title" aria-describedby="wechat-hint"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <div>
        <div className="flex items-center justify-between">
          <h2 id="wechat-title"><Mark icon={wechat.icon}/>{wechat.label}</h2>
          <button type="button" aria-label={wechat.close} onClick={() => dialog.current?.close()}><X size={19}/></button>
        </div>
        <a className="wechat-qr" href={wechat.qr} target="_blank" rel="noopener noreferrer" title={wechat.view}>
          <img src={wechat.qr} width={1067} height={1422} loading="lazy" alt={wechat.name + '微信公众号二维码'}/>
        </a>
        <div className="wechat-options">
          <p id="wechat-hint">{wechat.hint}</p>
          {status === 'manual' && <strong>{wechat.name}</strong>}
          <div className="wechat-actions">
            <a className="solid" href={wechat.qr} download={wechat.name + '-公众号二维码.jpg'}>
              <Download size={16}/>{wechat.save}
            </a>
            <button type="button" className="text-link" onClick={copyName}>
              {status==='done' ? <Check size={16}/> : <Copy size={16}/>}
              <span aria-live="polite">{wechat[status]}</span>
            </button>
          </div>
        </div>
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

import { useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ImageOff, Maximize, X, ZoomIn, ZoomOut } from 'lucide-react'
import './zoom-image.css'

type ImageProps = { src: string; alt: string; title?: string }
const levels = [100, 125, 150, 200, 300, 400, 600, 800]

export default function ZoomImage({ src, alt, title }: ImageProps) {
  const trigger = useRef<HTMLButtonElement>(null)
  const [loaded, setLoaded] = useState<{ src: string; ratio: number }>()
  const [open, setOpen] = useState(false)
  const ratio = loaded?.src === src ? loaded.ratio : undefined
  const name = alt || title || '图片'
  if (!src || ratio === 0) {
    return <span className="zoom-fallback" role="status">
      <ImageOff size={20} aria-hidden="true"/> 图片加载失败 · {name}
    </span>
  }
  return <>
    <button type="button" className="zoom-trigger" ref={trigger} disabled={!ratio}
      aria-haspopup="dialog" aria-label={'查看大图 · ' + name} title={title || '查看大图'}
      onClick={() => setOpen(true)}>
      <img src={src} alt={alt} loading="lazy" decoding="async" referrerPolicy="no-referrer"
        onLoad={({currentTarget: img}) => setLoaded({src, ratio: img.naturalWidth / img.naturalHeight || 1})}
        onError={() => setLoaded({src, ratio: 0})}/>
      <span aria-hidden="true"><ZoomIn size={16}/>放大</span>
    </button>
    {open && ratio && createPortal(
      <Viewer src={src} alt={alt} title={title || name} ratio={ratio} dismiss={() => {
        setOpen(false)
        trigger.current?.focus({preventScroll: true})
      }}/>, document.body
    )}
  </>
}

function Viewer({src, alt, title, ratio, dismiss}: ImageProps & {ratio: number; dismiss: () => void}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const center = useRef([.5, .5])
  const [step, setStep] = useState(0)
  const scale = levels[step]

  useLayoutEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])

  // Keep the same point under the center of the viewport when magnifying a detail.
  function zoom(next: number) {
    const el = stage.current!
    center.current = [(el.scrollLeft + el.clientWidth/2) / el.scrollWidth, (el.scrollTop + el.clientHeight/2) / el.scrollHeight]
    setStep(Math.max(0, Math.min(next, levels.length - 1)))
  }
  useLayoutEffect(() => {
    const el = stage.current!
    el.scrollLeft = el.scrollWidth * center.current[0] - el.clientWidth/2
    el.scrollTop = el.scrollHeight * center.current[1] - el.clientHeight/2
  }, [step])

  return <dialog className="zoom-dialog" aria-label={title} ref={dialog}
    onClose={e => { if (!e.currentTarget.open) dismiss() }}
    onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}
    onKeyDown={e => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === '+' || e.key === '=') zoom(step + 1)
      else if (e.key === '-') zoom(step - 1)
      else if (e.key === '0') zoom(0)
    }}>
    <div className="zoom-bar">
      <span className="zoom-title">{title}</span>
      <button type="button" aria-label="缩小" title="缩小 (−)" disabled={!step} onClick={() => zoom(step-1)}><ZoomOut size={19}/></button>
      <span className="zoom-level" aria-live="polite">{scale}%</span>
      <button type="button" aria-label="放大" title="放大 (+)" disabled={step === levels.length-1} onClick={() => zoom(step+1)}><ZoomIn size={19}/></button>
      <button type="button" aria-label="适应窗口" title="适应窗口 (0)" onClick={() => zoom(0)}><Maximize size={17}/></button>
      <button type="button" aria-label="关闭大图" title="关闭大图 (Esc)" onClick={() => dialog.current?.close()}><X size={21}/></button>
    </div>
    <div className="zoom-stage" tabIndex={0} role="region" aria-label="图片浏览区，可用方向键滚动" ref={stage}
      onPointerDown={e => {
        if (step && e.button === 0 && e.pointerType === 'mouse' && e.target !== e.currentTarget)
          e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={e => {
        if (e.pointerType === 'mouse' && e.currentTarget.hasPointerCapture(e.pointerId))
          e.currentTarget.scrollBy(-e.movementX, -e.movementY)
      }}>
      <img src={src} alt={alt} referrerPolicy="no-referrer" draggable={false} onError={() => dialog.current?.close()}
        style={{width: 'min(' + scale + 'cqw, ' + scale * ratio + 'cqh)', cursor: step ? 'grab' : 'auto'}}/>
    </div>
  </dialog>
}

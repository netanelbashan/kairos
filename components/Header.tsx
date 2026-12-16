'use client'
import { useEffect, useRef, useState } from 'react'
import { BASE } from './base'

const LINKS = [['#watch', 'השעון'], ['#atelier', 'האטלייה'], ['#collections', 'הקולקציות']] as const

export default function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null), menu = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    menu.current?.querySelector('a')?.focus()
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); toggle.current?.focus() }
    }
    const wide = matchMedia('(min-width: 860px)'), close = () => setOpen(false)
    addEventListener('keydown', key); wide.addEventListener('change', close)
    document.documentElement.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', key); wide.removeEventListener('change', close); document.documentElement.style.overflow = '' }
  }, [open])

  return (
    <header className="site-header">
      <a href="#top" className="logo"><img src={`${BASE}/brand/logo-on-dark.svg`} alt="KAIROS, לראש הדף" width="168" height="31" /></a>
      <nav aria-label="ראשי" className="links">{LINKS.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</nav>
      <a href="#reserve" className="btn btn-small">לבחירת מספר</a>
      <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        <span className="sr-only">{open ? 'לסגור את התפריט' : 'לפתוח את התפריט'}</span>
        <svg viewBox="0 0 28 28" aria-hidden="true"><path d={open ? 'M5 5L23 23M23 5L5 23' : 'M3 9H25M3 19H25'} /></svg>
      </button>
      <div id="menu" ref={menu} className="menu" hidden={!open}>
        {LINKS.map(([h, t]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
      </div>
    </header>
  )
}

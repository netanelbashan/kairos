'use client'
import { useEffect, useState } from 'react'
// השעה האמיתית של הגולש. זה הרגע שלא חוזר
export default function Now() {
  const [t, set] = useState('')
  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const tick = () => set(new Date().toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit', ...(calm ? {} : { second: '2-digit' }) }))
    tick(); const id = setInterval(tick, calm ? 60000 : 1000)
    return () => clearInterval(id)
  }, [])
  return <p className="now" data-reveal><span dir="ltr" className="clock" aria-hidden="true">{[...(t || '00:00:00')].map((c, i) => <i key={i} className={c === ':' ? 'sep' : undefined}>{c}</i>)}</span>הרגע הזה לא יחזור.</p>
}

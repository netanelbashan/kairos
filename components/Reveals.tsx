'use client'
import { useEffect } from 'react'
// כל אזור נכנס פעם אחת ונרגע. בלי JavaScript או עם פחות תנועה הכול גלוי מההתחלה
export default function Reveals() {
  useEffect(() => {
    const io = new IntersectionObserver((list) => list.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target) } }), { rootMargin: '0px 0px -12% 0px', threshold: 0.12 })
    document.querySelectorAll('[data-reveal]').forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])
  return null
}

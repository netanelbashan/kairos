'use client'
import { useEffect, useRef, type CSSProperties } from 'react'
import { BASE } from './base'
import Engraving from './Engraving'
import { HALO, ICONS } from './engravings'

const V = `${BASE}/media/v1`, FRAMES = 121
const FILM = 0.967 // הסרטון מוגדל בכ-3% לעומת התמונות החדות. זה מיישר ביניהם

// שבעת החלקים. x: המקום בתמונת השעון הפתוח, משמאל לימין
const PARTS = [
  { x: 0.101, name: 'הזכוכית', text: 'ספיר, נגד השתקפויות.' },
  { x: 0.242, name: 'הטבעת', text: 'יהלומים בחיתוך מוארך.' },
  { x: 0.36, name: 'המחוגים', text: 'זהב מלוטש.' },
  { x: 0.464, name: 'הלוח', text: 'ירוק עמוק, יהלומים ואזמרגדים.' },
  { x: 0.59, name: 'המנגנון', text: 'שווייצרי, מותאם ביפו.' },
  { x: 0.742, name: 'המארז', text: 'זהב 18 קראט, 40 מ"מ.' },
  { x: 0.896, name: 'הגב', text: 'המספר שלכם, חרוט.' },
]

// ארבע סיבות לסמוך. כולן מהתוכן המאושר, ומפורטות באזור האחריות
const TRUST: [keyof typeof ICONS, string, string][] = [
  ['warranty', '5 שנות', 'אחריות'],
  ['meeting', '21 ימי', 'בדיקות דיוק'],
  ['certificate', 'תעודת', 'אותנטיות'],
  ['engraving', 'החזר מלא', 'עד החריטה'],
]

// התחנות לאורך הגלילה, 0 עד 1
const T = { leave: 0.03, film: 0.07, opened: 0.36, partsIn: 0.39, partsOut: 0.66, close: 0.69, closed: 0.83, back: 0.9, end: 0.985 }

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a))
const ease = (t: number) => t * t * (3 - 2 * t)
type View = { p: number; w: number; fx: number; x: number; y: number } // רוחב התמונה, הנקודה בתמונה, ואיפה היא על המסך

function viewAt(keys: View[], p: number) {
  let i = 0
  while (i < keys.length - 2 && p > keys[i + 1].p) i++
  const a = keys[i], b = keys[i + 1], t = ease(span(p, a.p, b.p)), m = (u: number, v: number) => u + (v - u) * t
  return { w: m(a.w, b.w), fx: m(a.fx, b.fx), x: m(a.x, b.x), y: m(a.y, b.y) }
}

function cameraFor(W: number, H: number): View[] {
  const fill = Math.max(W, (H * 16) / 9) / W
  if (W / H < 0.85) {
    // טלפון: מתקרבים לשעון הפתוח, והמצלמה עוברת מחלק לחלק
    const rest = H < 640 ? { w: 1.2, fx: 0.49, x: 0.5, y: 0.25 } : { w: 1.35, fx: 0.505, x: 0.5, y: 0.285 }, near = (H * 0.66 * 16) / 9 / W, step = (T.partsOut - T.partsIn) / PARTS.length
    return [
      { p: 0, ...rest }, { p: T.film, ...rest },
      { p: T.opened, w: 1.02, fx: 0.5, x: 0.5, y: 0.45 },
      ...PARTS.flatMap((c, i) => [0.3, 0.8].map((k) => ({ p: T.partsIn + step * (i + k), w: near, fx: c.x, x: 0.5, y: 0.47 }))),
      { p: T.close + 0.02, w: 1.02, fx: 0.5, x: 0.5, y: 0.45 }, { p: T.closed, ...rest }, { p: 1, ...rest },
    ]
  }
  const rest = W / H < 1.5 ? { w: 1.1, fx: 0.5, x: 0.3, y: 0.5 } : { w: fill, fx: 0.5, x: 0.35, y: 0.5 }, open = { w: clamp((((H * 0.55 - 172) / 0.36) * 16) / 9 / W, 0.6, 1), fx: 0.5, x: 0.5, y: 0.45 }
  return [{ p: 0, ...rest }, { p: T.film, ...rest }, { p: T.opened, ...open }, { p: T.close, ...open }, { p: T.closed, ...rest }, { p: 1, ...rest }]
}

export default function Hero() {
  const root = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null), num = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = root.current!, cv = canvas.current!, calm = matchMedia('(prefers-reduced-motion: reduce)')
    if (calm.matches) return // ב-CSS: שלוש תמונות עומדות עם כל הטקסטים
    const ctx = cv.getContext('2d', { alpha: false })!
    const small = innerWidth < 768, size = small ? 1200 : 2200
    const stills: Record<string, HTMLImageElement> = {}, frames: (HTMLImageElement | undefined)[] = []
    const mask = document.createElement('canvas'), mx = mask.getContext('2d')!
    let W = 0, H = 0, dpr = 1, cam: View[] = [], shown = -1, dirty = true, raf = 0, dead = false, last = performance.now()

    const load = (src: string) => new Promise<HTMLImageElement | null>((ok) => {
      const im = new Image(); im.decoding = 'async'; im.onload = () => ok(im); im.onerror = () => ok(null); im.src = src
    })
    ;(async () => {
      await Promise.all(['master', 'open', 'back'].map(async (n) => { const im = await load(`${V}/${n}-${size}.webp`); if (im) { stills[n] = im; dirty = true } }))
      // מגס לעדין: הסרטון עובד כבר אחרי כמה פריימים ומתחדד תוך כדי
      const order = [...new Set([8, 4, 2, 1].flatMap((s) => Array.from({ length: Math.ceil(FRAMES / s) }, (_, i) => i * s)))]
      let next = 0
      await Promise.all(Array.from({ length: 6 }, async () => {
        while (next < order.length && !dead) { const i = order[next++], im = await load(`${V}/${small ? 'm' : 'd'}/${String(i + 1).padStart(3, '0')}.webp`); if (im) { frames[i] = im; dirty = true } }
      }))
    })()

    const frame = (i: number) => { for (let d = 0; d < FRAMES; d++) { if (frames[i - d]) return frames[i - d]; if (frames[i + d]) return frames[i + d] } }

    // מצייר תמונה. איפה שהיא נגמרת לפני קצה המסך, היא נמסה אל צבע הרקע
    const paint = (c: CanvasRenderingContext2D, im: HTMLImageElement, v: ReturnType<typeof viewAt>, k = 1) => {
      const bw = v.w * W, bh = (bw * 9) / 16, w = bw * k, h = bh * k
      const x = v.x * W - v.fx * bw + (bw - w) / 2, y = v.y * H - bh / 2 + (bh - h) / 2
      if (x > 0 || y > 0 || x + w < W || y + h < H) { c.fillStyle = '#0d0d0c'; c.fillRect(0, 0, W, H) }
      c.drawImage(im, x, y, w, h)
      const melt = (from: number, to: number, across: boolean) => {
        const g = across ? c.createLinearGradient(from, 0, to, 0) : c.createLinearGradient(0, from, 0, to), a = Math.min(from, to) - 1, d = Math.abs(to - from) + 2
        g.addColorStop(0, 'rgba(13,13,12,0)'); g.addColorStop(1, 'rgb(13,13,12)'); c.fillStyle = g
        if (across) c.fillRect(a, 0, d, H); else c.fillRect(0, a, W, d)
      }
      const side = v.x < 0.45 ? 0.15 : 0.04
      if (x > 0) melt(x + w * 0.04, x, true)
      if (x + w < W) melt(x + w * (1 - side), x + w, true)
      if (y > 0) melt(y + h * 0.16, y, false)
      if (y + h < H) melt(y + h * 0.8, y + h, false)
    }

    const draw = (p: number) => {
      const { master, open, back } = stills
      if (!master) return
      const v = viewAt(cam, p)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalAlpha = 1; ctx.imageSmoothingQuality = 'high'
      const go = span(p, T.film, T.opened), ret = span(p, T.close, T.closed), t = ret > 0 ? 1 - ret : go
      const f = t > 0 && t < 1 ? frame(Math.round(t * (FRAMES - 1))) : undefined
      const over = (im: HTMLImageElement | undefined, a: number) => { if (im && a > 0) { ctx.globalAlpha = a; paint(ctx, im, v); ctx.globalAlpha = 1 } }
      if (f) { paint(ctx, f, v, FILM); over(master, 1 - span(t, 0, 0.05)); over(open, span(t, 0.95, 1)) }
      else paint(ctx, t >= 1 && open ? open : master, v)
      // הגב נחשף מאחורי פס אור שחולף על הזהב
      const s = span(p, T.closed, T.back)
      if (s > 0 && back) {
        const edge = (ease(s) * 1.5 - 0.25) * W, soft = W * 0.16, g = (c: CanvasRenderingContext2D, stops: [number, string][]) => { const q = c.createLinearGradient(edge - soft, 0, edge + soft, H * 0.25); stops.forEach(([o, k]) => q.addColorStop(o, k)); return q }
        if (s >= 1) paint(ctx, back, v)
        else {
          mx.setTransform(dpr, 0, 0, dpr, 0, 0); mx.globalCompositeOperation = 'source-over'; mx.clearRect(0, 0, W, H); paint(mx, back, v)
          mx.globalCompositeOperation = 'destination-in'; mx.fillStyle = g(mx, [[0, '#000'], [0.5, '#000'], [1, 'transparent']]); mx.fillRect(0, 0, W, H)
          ctx.drawImage(mask, 0, 0, W, H)
          ctx.globalCompositeOperation = 'color-dodge'; ctx.fillStyle = g(ctx, [[0, '#000'], [0.5, 'rgb(112,97,72)'], [1, '#000']]); ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'
        }
      }
    }

    const intro = el.querySelector<HTMLElement>('.hero-intro')!, trust = el.querySelector<HTMLElement>('.hero-trust')!, halo = el.querySelector<HTMLElement>('.halo')!, parts = el.querySelector<HTMLElement>('.hero-parts')!, backBox = el.querySelector<HTMLElement>('.hero-back')!
    const items = [...el.querySelectorAll<HTMLElement>('.part')], cuts = [...el.querySelectorAll<HTMLElement>('.cuts i')], skip = el.querySelector<HTMLElement>('.skip-film')!
    const show = (n: HTMLElement, a: number, y = 0, on = 'visible') => { n.style.opacity = a.toFixed(3); n.style.transform = y ? `translateY(${y.toFixed(1)}px)` : ''; n.style.visibility = a < 0.02 ? 'hidden' : on }
    const layout = (p: number) => {
      const phone = W / H < 0.85, v = viewAt(cam, p)
      const a = 1 - span(p, T.leave, T.film + 0.04); show(intro, a, -40 * (1 - a))
      const h = 1 - span(p, 0.015, T.film); show(trust, h, -20 * (1 - h)); show(halo, h) // נעלמים לפני שהשעון מתחיל לזוז
      show(parts, Math.min(span(p, T.opened - 0.03, T.partsIn), 1 - span(p, T.partsOut, T.close)))
      const q = span(p, T.partsIn, T.partsOut) * PARTS.length
      items.forEach((n, i) => {
        if (phone) { n.style.width = ''; show(n, clamp(Math.min(q - i + (i ? 0 : 1), i === PARTS.length - 1 ? 1 : i + 1 - q) * 5), 0, 'inherit') }
        else { n.style.left = `${(v.x - v.fx * v.w + PARTS[i].x * v.w) * 100}%`; n.style.width = `${Math.max(104, v.w * W * 0.108)}px`; const b = ease(clamp(q * 1.5 - i)); show(n, b, 18 * (1 - b), 'inherit') }
      })
      const b = ease(span(p, T.back - 0.03, T.back + 0.03)); show(backBox, b, 24 * (1 - b)); show(skip, Math.min(span(p, T.film, T.film + 0.04), 1 - span(p, T.closed, T.back)))
      cuts.forEach((c, i) => c.classList.toggle('on', p * 18 >= i + 0.5))
      // המספר החרוט יושב על הגב וזז איתו
      const k = num.current!, n = 1 + Math.round(span(p, T.back + 0.01, T.end) * 17); if (k.textContent !== String(n)) k.textContent = String(n)
      k.style.left = `${(v.x - v.fx * v.w + 0.4405 * v.w) * W}px`; k.style.top = `${v.y * H + (0.529 - 0.5) * ((v.w * W * 9) / 16)}px`; k.style.fontSize = `${v.w * W * 0.085}px`; k.style.opacity = String(span(p, T.back, T.back + 0.02))
    }

    const resize = () => {
      W = cv.clientWidth; H = cv.clientHeight; dpr = Math.min(devicePixelRatio || 1, small ? 2 : 1.5)
      cv.width = mask.width = Math.round(W * dpr); cv.height = mask.height = Math.round(H * dpr); cam = cameraFor(W, H); dirty = true
    }
    const progress = () => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)) }
    const tick = (now: number) => {
      const want = progress(), dt = Math.min(0.1, Math.max(0, (now - last) / 1000)); last = now
      const p = shown < 0 || Math.abs(want - shown) < 0.0004 || Math.abs(want - shown) > 0.5 ? want : shown + (want - shown) * (1 - Math.exp(-11 * dt))
      if (p !== shown || dirty) { shown = p; dirty = false; draw(p); layout(p); if (stills.master) el.classList.add('is-live') } // עד שהתמונה נטענה רואים את התמונה העומדת, לא מסך שחור
      raf = requestAnimationFrame(tick)
    }
    const redraw = () => { dirty = true }; cv.addEventListener('contextrestored', redraw) // כרטיס המסך איפס את הקנבס: מציירים שוב
    const ro = new ResizeObserver(resize); ro.observe(cv); resize()
    const io = new IntersectionObserver(([x]) => { cancelAnimationFrame(raf); if (x.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(tick) } }); io.observe(el)
    const toWatch = (e: MouseEvent) => {
      if (!(e.target as Element).closest?.('a[href="#watch"]')) return
      e.preventDefault(); scrollTo({ top: el.offsetTop + (el.offsetHeight - innerHeight) * (W / H < 0.85 ? T.partsIn : T.partsOut - 0.06), behavior: 'smooth' })
    }
    document.addEventListener('click', toWatch)
    const off = () => location.reload(); calm.addEventListener('change', off)
    return () => { dead = true; document.removeEventListener('click', toWatch); cancelAnimationFrame(raf); cv.removeEventListener('contextrestored', redraw); ro.disconnect(); io.disconnect(); calm.removeEventListener('change', off); el.classList.remove('is-live') }
  }, [])

  return (
    <section ref={root} className="hero" id="top" aria-label="BAREKET">
      <div className="stage">
        <picture className="still still-1"><source media="(max-width: 767px)" srcSet={`${V}/master-1200.webp`} /><img src={`${V}/master-2200.webp`} alt="BAREKET: שעון זהב עם טבעת יהלומים, לוח ירוק ואזמרגדים" width="2200" height="1238" fetchPriority="high" /></picture>
        <canvas ref={canvas} aria-hidden="true" />
        <div className="halo" style={{ '--watch': `url(${V}/halo-mask.webp)` } as CSSProperties}><Engraving art={HALO} box="0 0 1600 900" /></div>
        <div className="hero-intro">
          <img className="bareket" src={`${BASE}/brand/bareket-on-dark.svg`} alt="BAREKET" width="292" height="41" />
          <h1>רגע <br className="wide" />אחד.<small>18 שעונים.</small></h1>
          <p>ברקת. זהב 18 קראט, טבעת יהלומים ולוח ירוק כמו האבן שעל שמה הוא נקרא. גימור ידני והרכבה סופית ביפו.</p>
          <div className="actions"><a href="#reserve" className="btn">לבחירת מספר</a><a href="#watch" className="text-link">לראות את השעון מקרוב</a></div>
        </div>
        <ul className="hero-trust" aria-label="למה לסמוך עלינו">{TRUST.map(([id, a, b]) => <li key={id}><Engraving art={ICONS[id]} /><span>{a} <br />{b}</span></li>)}</ul>
        <div className="hero-parts" id="watch">
          <picture className="still"><img src={`${V}/open-1200.webp`} alt="השעון פתוח לשבעת חלקיו" width="1200" height="675" loading="lazy" /></picture>
          <h2>40 מ"מ של זהב, יהלומים ואזמרגד.</h2>
          <ol>{PARTS.map((c) => <li key={c.name} className="part"><b>{c.name}</b><span>{c.text}</span></li>)}</ol>
        </div>
        <span ref={num} className="engraved" aria-hidden="true">1</span>
        <div className="hero-back">
          <picture className="still"><img src={`${V}/back-1200.webp`} alt="גב השעון, זהב חלק" width="1200" height="675" loading="lazy" /></picture>
          <h2>כאן ייחרט המספר שלכם.</h2>
          <p>מ-1 עד 18.</p>
          <a href="#reserve" className="btn">לבחירת מספר</a>
        </div>
        <a href="#moment" className="skip-film text-link">לדלג על הסרטון</a>
        <div className="cuts" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} />)}</div>
      </div>
    </section>
  )
}

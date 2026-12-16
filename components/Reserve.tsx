'use client'
import { useRef, useState } from 'react'
import { BASE } from './base'
import { stone } from './stones'

const ALL = Array.from({ length: 18 }, (_, k) => k + 1)
const at = (n: number, r: number) => { const a = (n * 20 * Math.PI) / 180; return [50 + r * Math.sin(a), 50 - r * Math.cos(a)] }

export default function Reserve() {
  const [n, setN] = useState(0), [focus, setFocus] = useState(0), [done, setDone] = useState(false)
  const [err, setErr] = useState({ name: '', tel: '' })
  const name = useRef<HTMLInputElement>(null), tel = useRef<HTMLInputElement>(null), title = useRef<HTMLHeadingElement>(null), ring = useRef<HTMLFieldSetElement>(null)

  const pick = (v: number) => { setN(v); setDone(false) }
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const digits = tel.current!.value.replace(/\D/g, '')
    const next = { name: name.current!.value.trim() ? '' : 'איך קוראים לכם?', tel: !digits ? 'לאיזה מספר לחזור אליכם?' : /^(05\d{8}|9725\d{8})$/.test(digits) ? '' : 'מספר נייד הוא 10 ספרות, למשל 050-0000000' }
    setErr(next)
    if (next.name) return name.current!.focus()
    if (next.tel) return tel.current!.focus()
    setDone(true) // הדגמה: שום דבר לא נשלח ולא נשמר
    requestAnimationFrame(() => title.current?.focus())
  }
  const again = () => { setN(0); setDone(false); requestAnimationFrame(() => ring.current?.querySelector('input')?.focus()) }

  return (
    <section className="zone reserve" id="reserve" aria-labelledby="reserve-h">
      <h2 id="reserve-h" data-reveal>18 מספרים פנויים. אחד מהם שלכם.</h2>
      <div className="reserve-grid">
        <fieldset ref={ring} className="stone-ring" data-reveal>
          <legend className="sr-only">בחרו את המספר שייחרט על גב השעון.</legend>
          <div className="caseback" aria-hidden="true">
            <img src={`${BASE}/media/v1/caseback.webp`} alt="" width="760" height="760" loading="lazy" />
            {n ? <span key={n} className="cut-number">{n}</span> : <span className="hint">בחרו אבן</span>}
          </div>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            {ALL.map((k) => { const [x, y] = at(k, 40.5); return <g key={k} className={`${k === n ? 'on ' : ''}${k === focus ? 'focus' : ''}`}><path d={stone(k, k === n ? 28.5 : 32)} /><text x={x.toFixed(2)} y={y.toFixed(2)} dy=".34em">{k}</text></g> })}
          </svg>
          {ALL.map((k) => { const [x, y] = at(k, 40.5); return <input key={k} type="radio" name="number" value={k} checked={k === n} aria-label={`שעון מספר ${k} מתוך 18`} style={{ left: `${x.toFixed(2)}%`, top: `${y.toFixed(2)}%` }} onChange={() => pick(k)} onFocus={(e) => e.target.matches(':focus-visible') && setFocus(k)} onBlur={() => setFocus(0)} /> })}
        </fieldset>
        <div className="reserve-side">
          {done ? (
            <div className="reserve-done">
              <h3 ref={title} tabIndex={-1}>מספר {n} שמור לכם ל-14 יום.</h3>
              <ol><li>השען מתקשר תוך יום עסקים.</li><li>נפגשים באטלייה ביפו, עם קפה ועם השעון.</li><li>מחליטים להזמין? השעון אצלכם תוך 6 חודשים.</li></ol>
              <p className="demo-note">זו הדגמה. שום פרט לא נשלח.</p>
              <button type="button" className="btn" onClick={again}>לבחור מספר אחר</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <p className="price">360,000 ₪</p>
              <p>כולל מע"מ. אותו מחיר לכל 18 השעונים.</p>
              <p className="how">בחרו את המספר שייחרט על גב השעון.</p>
              <label>שם מלא<input ref={name} name="name" autoComplete="name" aria-invalid={!!err.name} aria-describedby="err-name" /></label><p className="err" id="err-name" role="alert">{err.name}</p>
              <label>טלפון נייד<input ref={tel} name="tel" type="tel" autoComplete="tel" dir="rtl" aria-invalid={!!err.tel} aria-describedby="err-tel" /></label><p className="err" id="err-tel" role="alert">{err.tel}</p>
              <button className="btn" disabled={!n}>{n ? `לשריין את מספר ${n} ל-14 יום` : 'קודם בוחרים מספר'}</button>
              <p>בלי תשלום ובלי התחייבות. השען חוזר אליכם תוך יום עסקים.</p>
              <p className="demo-note">זהו אתר הדגמה. הפרטים לא נשלחים ולא נשמרים, ואף אחד לא יתקשר.</p>
            </form>
          )}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{n && !done ? `נבחר מספר ${n} מתוך 18` : ''}</p>
    </section>
  )
}

import { stone } from './stones'
// מסך הפתיחה: 18 אבנים נדלקות, הירוקה אחרונה. CSS בלבד, כדי שלא יחכה ל-JavaScript
export default function Opening() {
  return (
    <div className="opening-screen" aria-hidden="true">
      <svg viewBox="0 0 100 100">
        {Array.from({ length: 18 }, (_, k) => {
          const last = k === 17
          return <path key={k} d={stone(k + 3, last ? 25 : 32)} className={last ? 'is-green' : undefined} style={{ animationDelay: `${120 + k * 62}ms` }} />
        })}
      </svg>
    </div>
  )
}

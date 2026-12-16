import Engraving from './Engraving'
import { GEM_DIVIDER, ICONS } from './engravings'

const ITEMS = [
  [ICONS.certificate, 'תעודת אותנטיות', 'פיזית, עם כל שעון.'],
  [ICONS.passport, 'דרכון דיגיטלי', 'מתעד ייצור, בעלות וטיפולים.'],
  [ICONS.box, 'קופסת עץ אגוז', 'בעבודת יד.'],
  [ICONS.delivery, 'מסירה אישית', 'עם שליח שלנו ומשלוח מבוטח, עד הבית או המשרד.'],
] as const
const QA = [
  ['מה כולל השריון?', 'המספר שבחרתם נשמר לכם 14 יום. בלי תשלום ובלי התחייבות.'],
  ['מתי השעון יהיה אצלי?', 'תוך 6 חודשים מההזמנה, כולל 21 ימי בדיקות.'],
  ['ואם אתחרט?', 'בזמן השריון פשוט אומרים לנו. אחרי ההזמנה מקבלים החזר מלא, עד שהמספר נחרט על השעון.'],
  ['איפה מטפלים בשעון?', 'באטלייה ביפו. אין צורך לשלוח אותו לחו"ל.'],
]

export default function Trust() {
  return (
    <section className="zone trust" id="trust" aria-labelledby="trust-h">
      <h2 id="trust-h" data-reveal>5 שנות אחריות, וכל טיפול נעשה ביפו.</h2>
      <ul className="comes-with">{ITEMS.map(([art, n, t], i) => <li key={n} data-reveal style={{ transitionDelay: `${i * 90}ms` }}><Engraving art={art} /><h3>{n}</h3><p>{t}</p></li>)}</ul>
      <Engraving art={GEM_DIVIDER} box="0 0 400 30" className="gem-divider" />
      <dl className="qa">{QA.map(([q, a]) => <div key={q} data-reveal><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
    </section>
  )
}

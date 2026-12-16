'use client'
import { useRef, useState } from 'react'
import { BASE } from './base'

const DOCS = {
  privacy: ['מדיניות פרטיות', ['הטופס באתר הוא הדגמה. השם והטלפון שמקלידים בו לא נשלחים לשום מקום ולא נשמרים.', 'האתר לא משתמש בעוגיות, בכלי מדידה או בפרסום. הדפדפן זוכר רק שמסך הפתיחה כבר הוצג, והמידע הזה נמחק כשסוגרים את הלשונית.', 'האתר מתארח ב-GitHub Pages. כמו כל שירות אירוח, GitHub עשויה לרשום את כתובת ה-IP של המבקרים לצורכי אבטחה.']],
  access: ['הצהרת נגישות', ['בנינו את האתר כך שאפשר להשתמש בו במקלדת בלבד, עם סימון ברור של המקום שבו נמצאים. בחירת המספר עובדת גם עם החצים.', 'ניגודיות הטקסטים והכפתורים נבדקה מול רמה AA. לתמונות יש תיאור. מי שביקש במכשיר פחות תנועה מקבל תמונות עומדות במקום הסרטון.', 'האתר עוד לא נבדק עם קורא מסך או על ידי יועץ נגישות, וייתכן שיש בו ליקויים.']],
  terms: ['תנאי השריון', ['המספר נשמר 14 יום, בלי תשלום ובלי התחייבות.', 'אחרי הזמנה אפשר לבטל ולקבל החזר מלא, עד שהמספר נחרט על השעון. המסירה תוך 6 חודשים מההזמנה.', 'KAIROS הוא מותג בדיוני, ולכן לא נוצרת כאן הזמנה אמיתית.']],
} as const
type Key = keyof typeof DOCS

export default function Footer() {
  const box = useRef<HTMLDialogElement>(null), [doc, setDoc] = useState<Key>('privacy')
  const open = (k: Key) => { setDoc(k); box.current!.showModal() }
  return (
    <footer className="site-footer">
      <h2 data-reveal>18 שעונים בעולם. נשאר לבחור מספר.</h2>
      <a href="#reserve" className="btn">לבחירת מספר</a>
      <div className="footer-row">
        <img src={`${BASE}/brand/logo-on-dark.svg`} alt="KAIROS" width="168" height="31" loading="lazy" />
        <p>האטלייה, יפו. ביקור בתיאום מראש.</p>
        <div className="footer-links">{(Object.keys(DOCS) as Key[]).map((k) => <button key={k} type="button" onClick={() => open(k)}>{DOCS[k][0]}</button>)}</div>
      </div>
      <p className="fiction">KAIROS הוא מותג בדיוני. האתר הוא הדגמה, והשעונים, האנשים והמחירים בו אינם אמיתיים.</p>
      <dialog ref={box} aria-labelledby="doc-h" onClick={(e) => e.target === box.current && box.current!.close()}>
        <div><h2 id="doc-h">{DOCS[doc][0]}</h2>{DOCS[doc][1].map((t) => <p key={t}>{t}</p>)}<button type="button" className="btn" onClick={() => box.current!.close()}>לסגור</button></div>
      </dialog>
    </footer>
  )
}

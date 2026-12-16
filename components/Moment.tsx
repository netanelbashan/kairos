import { BASE } from './base'
import Now from './Now'

export default function Moment() {
  return (
    <section className="zone moment" id="moment" aria-labelledby="moment-h">
      <div className="moment-pic" data-reveal><img src={`${BASE}/media/v1/bezel.webp`} alt="תקריב של טבעת היהלומים והלוח הירוק" width="1000" height="1250" loading="lazy" /></div>
      <div className="moment-text">
        <h2 id="moment-h" data-reveal>ביוונית עתיקה יש שתי מילים לזמן. אתם עונדים את השנייה.</h2>
        <p data-reveal><span lang="en">Chronos</span> הוא הזמן שסופרים. <span lang="en">Kairos</span> הוא הרגע הנכון, זה שלא חוזר.</p>
        <ul className="occasions" data-reveal><li>חתונה.</li><li>יום הולדת 50.</li><li>אקזיט.</li><li>פרישה.</li></ul>
        <p data-reveal>ברקת הוא השם העברי של האזמרגד, האבן הירוקה שבשעון.</p>
        <p data-reveal>כרונוס סופר את הזמן. קאירוס יודע מתי הוא חשוב.</p>
      </div>
      <Now />
    </section>
  )
}

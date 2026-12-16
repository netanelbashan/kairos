import { BASE } from './base'
import Now from './Now'

export default function Moment() {
  return (
    <section className="zone moment" id="moment" aria-labelledby="moment-h">
      <div className="moment-pic" data-reveal><img src={`${BASE}/media/v1/bezel.webp`} alt="תקריב של טבעת היהלומים והלוח הירוק" width="1000" height="1250" loading="lazy" /></div>
      <div className="moment-text">
        <h2 id="moment-h" data-reveal><span lang="en">Kairos.</span><br />ביוונית: הרגע שלא חוזר.</h2>
        <p data-reveal><span lang="en">BAREKET</span> הוא השעון לרגע שתרצו לזכור.</p>
        <ul className="occasions" data-reveal><li>היום שאחרי האקזיט.</li><li>נעשיתם שותפים.</li><li>יום הולדת 50.</li><li>בלי סיבה. רק לכם.</li></ul>
        <p data-reveal>18 שעונים בעולם. מי שמבין, יזהה.</p>
      </div>
      <Now />
    </section>
  )
}

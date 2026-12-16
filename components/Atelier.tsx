import Engraving from './Engraving'
import { RAYS, STAMP } from './engravings'

const STEPS = [
  ['העיצוב', 'BAREKET מתחיל באבן אחת, האזמרגד.'],
  ['המנגנון', 'מיוצר אצל שותף שווייצרי, ומותאם אצלנו.'],
  ['הגימור וההרכבה', 'הגימור ידני, וההרכבה הסופית נעשית ביפו.'],
  ['הבדיקה', '21 ימים של בדיקות דיוק. רק אז השעון יוצא.'],
]

export default function Atelier() {
  return (
    <section className="zone atelier" id="atelier" aria-labelledby="atelier-h">
      <Engraving art={RAYS} box="0 0 200 200" className="rays" />
      <h2 id="atelier-h" data-reveal><span className="huge">21</span> <span>ימי בדיקות דיוק, לפני שהשעון מגיע אליכם.</span></h2>
      <Engraving art={STAMP} box="0 0 200 200" className="stamp" />
      <ol className="steps">{STEPS.map(([n, t], i) => <li key={n} data-reveal style={{ transitionDelay: `${i * 90}ms` }}><span className="step-n" aria-hidden="true">{i + 1}</span><h3>{n}</h3><p>{t}</p></li>)}</ol>
    </section>
  )
}

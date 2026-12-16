import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Opening from '@/components/Opening'

export default function Page() {
  return (
    <>
      <a href="#moment" className="skip-content">דלגו לתוכן</a>
      <Opening />
      <Header />
      <main>
        <Hero />
        {/* שאר האזורים ייבנו אחרי אישור ההירו */}
        <section className="soon" id="moment">
          <span id="reserve" /><span id="atelier" /><span id="collections" />
          <h2>כאן ימשיך הדף.</h2>
          <p>הרגע, האטלייה, האנשים, הביטחון, השריון והקולקציות ייבנו אחרי אישור הפתיחה.</p>
        </section>
      </main>
      <footer className="demo-line">KAIROS הוא מותג בדיוני. האתר הוא הדגמה, והשעונים, האנשים והמחירים בו אינם אמיתיים.</footer>
    </>
  )
}

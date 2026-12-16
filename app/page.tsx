import Atelier from '@/components/Atelier'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Moment from '@/components/Moment'
import Opening from '@/components/Opening'
import Reserve from '@/components/Reserve'
import Reveals from '@/components/Reveals'
import Trust from '@/components/Trust'

export default function Page() {
  return (
    <>
      <a href="#moment" className="skip-content">דלגו לתוכן</a>
      <Opening />
      <Header />
      <main>
        <Hero />
        <Moment />
        <Atelier />
        {/* האנשים: מחכה לשתי תמונות */}
        <Trust />
        <Reserve />
        {/* הקולקציות: מחכה לשלוש תמונות */}
      </main>
      <Footer />
      <Reveals />
    </>
  )
}

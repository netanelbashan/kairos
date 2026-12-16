import type { Metadata, Viewport } from 'next'
import { Assistant, Bona_Nova } from 'next/font/google'
import { BASE } from '@/components/base'
import './globals.css'

const body = Assistant({ subsets: ['hebrew', 'latin'], weight: ['400', '600'], variable: '--font-assistant' })
const display = Bona_Nova({ subsets: ['hebrew', 'latin'], weight: '400', variable: '--font-bona' })

export const metadata: Metadata = {
  title: 'KAIROS BAREKET | 18 שעוני זהב ויהלומים, אתר הדגמה',
  description: 'שעון זהב 18 קראט עם טבעת יהלומים, לוח ירוק ואזמרגדים. 18 שעונים ממוספרים. מותג בדיוני, אתר הדגמה.',
  icons: { icon: `${BASE}/brand/symbol-small-on-dark.svg` },
  metadataBase: new URL('https://netanelbashan.github.io'),
  openGraph: { title: 'KAIROS BAREKET', description: 'רגע אחד. 18 שעונים. מותג בדיוני, אתר הדגמה.', locale: 'he_IL', type: 'website', images: [{ url: `${BASE}/media/v1/og.jpg`, width: 1200, height: 630 }] },
}
export const viewport: Viewport = { themeColor: '#0D0D0C' }

// מסך הפתיחה מוצג פעם אחת בביקור, ונסגר לבד גם אם משהו נתקע
const boot = `document.documentElement.classList.add('js');try{if(!sessionStorage.kairos&&!matchMedia('(prefers-reduced-motion:reduce)').matches){document.documentElement.classList.add('opening');sessionStorage.kairos=1;setTimeout(function(){document.documentElement.classList.remove('opening')},1900)}}catch(e){}`

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={`${body.variable} ${display.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        {children}
      </body>
    </html>
  )
}

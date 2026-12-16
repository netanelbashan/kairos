// ציור תחריט מקובץ קבוע שלנו, ולא מקלט של משתמש
export default function Engraving({ art, box = '0 0 64 64', className }: { art: string; box?: string; className?: string }) {
  return <svg viewBox={box} className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: art }} />
}

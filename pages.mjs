// בונה את האתר ל-GitHub Pages, לתיקיית out
import { execSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
execSync('npx next build', { stdio: 'inherit', env: { ...process.env, NEXT_PUBLIC_BASE: '/kairos' } })
writeFileSync('out/.nojekyll', '')

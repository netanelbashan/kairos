import type { NextConfig } from 'next'
const base = process.env.NEXT_PUBLIC_BASE
// npm run pages בונה אתר סטטי לתיקיית out
const config: NextConfig = { reactStrictMode: true, ...(base ? { output: 'export', basePath: base, trailingSlash: true } : {}) }
export default config

// גיאומטריית 18 האבנים של הלוגו, משותפת ללואודר ולטבעת השריון
const R = Math.PI / 180
export const stone = (i: number, inner = 32, gap = 0.5) =>
  'M' + [[49, -1], [49, 1], [inner, 1], [inner, -1]].map(([r, s]) => {
    const h = s * (r * Math.sin(10 * R) - gap), d = -r * Math.cos(10 * R), m = i * 20 * R
    return `${(50 + h * Math.cos(m) - d * Math.sin(m)).toFixed(2)} ${(50 + h * Math.sin(m) + d * Math.cos(m)).toFixed(2)}`
  }).join('L') + 'Z'

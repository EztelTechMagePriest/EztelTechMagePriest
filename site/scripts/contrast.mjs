// WCAG contrast self-check for the theme tokens. Run: node scripts/contrast.mjs
import assert from 'node:assert/strict'
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const themes = {
  dark: { bg: '#0d0f12', panel: '#15181d', fg: '#e6dcc6', muted: '#aba491', 'accent-ink': '#e3705f', 'brass-ink': '#b8995e' },
  light: { bg: '#e6dcc6', panel: '#ddd1b6', fg: '#0d0f12', muted: '#45413a', 'accent-ink': '#9c1f18', 'brass-ink': '#5f4b22' },
}
for (const [name, t] of Object.entries(themes))
  for (const surface of ['bg', 'panel'])
    for (const text of ['fg', 'muted', 'accent-ink', 'brass-ink']) {
      const r = ratio(t[text], t[surface])
      console.log(`${name.padEnd(5)} ${text.padEnd(10)} on ${surface.padEnd(5)} ${r.toFixed(2)}`)
      assert(r >= 4.5, `${name}: ${text} on ${surface} is ${r.toFixed(2)} < 4.5`)
    }
// button: bone text on Mars red fill (both themes)
assert(ratio('#e6dcc6', '#b3261e') >= 4.5, 'bone on red')
console.log('bone on red', ratio('#e6dcc6', '#b3261e').toFixed(2), '\ncontrast ok')

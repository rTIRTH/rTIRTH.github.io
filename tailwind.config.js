const v = n => `var(--${n})`
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: Object.fromEntries(['bg','box','ink','mute','line','edge','accent','neon','on'].map(n => [n, v(n)])),
    fontFamily: { sans: ['Space Grotesk','sans-serif'], name: ['Sora','sans-serif'], mono: ['JetBrains Mono','monospace'] }
  } }
}

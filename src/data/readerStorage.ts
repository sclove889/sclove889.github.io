export const themes = ['paper','sepia','dark'] as const
export const sizes = ['sm','md','lg'] as const
export type Theme = typeof themes[number]
export type Size = typeof sizes[number]

function read(key: string) {
  try { return localStorage.getItem('shice.' + key) }
  catch { return null }
}

function save(key: string, value: string) {
  try {
    localStorage.setItem('shice.' + key, value)
  } catch { /* Reading preferences still work for this page. */ }
}

export const readerStorage = {
  theme: () => themes.find(t => t === read('theme')) ?? 'paper',
  size: () => sizes.find(t => t === read('size')) ?? 'md',
  setTheme: (t: Theme) => save('theme', t),
  setSize: (s: Size) => save('size', s),
}

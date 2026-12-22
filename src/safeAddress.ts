export function safeAddress(source: string, image = false) {
  if (!source) return ''
  try {
    const url = new URL(source, document.baseURI)
    if (!image && url.protocol === 'mailto:') return url.href
    if (url.protocol === 'https:' || (url.protocol === 'http:' && (!image || url.origin === location.origin))) {
      return url.href
    }
  } catch { /* An invalid link remains readable as plain text. */ }
  return ''
}

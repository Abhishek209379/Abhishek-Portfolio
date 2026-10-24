// Lightweight text obfuscation: XOR + base64. Keeps copy out of plain-text source.
const KEY = 'ag-portfolio-2026'

export function decodeText(encoded) {
  const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0))
  const out = bytes.map((b, i) => b ^ KEY.charCodeAt(i % KEY.length))
  return new TextDecoder().decode(out)
}

export function encodeText(text) {
  const bytes = new TextEncoder().encode(text)
  const out = bytes.map((b, i) => b ^ KEY.charCodeAt(i % KEY.length))
  return btoa(String.fromCharCode(...out))
}

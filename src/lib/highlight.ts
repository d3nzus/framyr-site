const KEYWORDS = new Set([
  'let', 'if', 'else', 'while', 'print', 'render',
  'true', 'false', 'null', 'and', 'or', 'not',
])
const ELEMENTS = new Set(['div', 'text', 'par', 'button', 'box', 'image', 'script'])
const ATTRIBUTES = new Set([
  'id', 'class', 'align', 'padding', 'margin', 'height', 'width',
  'border', 'color', 'on_click', 'title', 'lang',
])

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

export function highlightFramyr(line: string): string {
  const pattern =
    /(#[^\n]*)|("(?:[^"\\\n]|\\.)*")|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|([^\s\w])/g
  let html = ''
  let last = 0
  let match: RegExpExecArray | null
  while ((match = pattern.exec(line)) !== null) {
    html += escapeHtml(line.slice(last, match.index))
    const text = match[0]
    let kind = ''
    if (match[1]) kind = 'tok-comment'
    else if (match[2]) kind = 'tok-string'
    else if (match[3]) kind = 'tok-number'
    else if (match[4]) {
      if (KEYWORDS.has(text)) kind = 'tok-keyword'
      else if (ELEMENTS.has(text)) kind = 'tok-element'
      else if (ATTRIBUTES.has(text)) kind = 'tok-attr'
      else kind = 'tok-name'
    }
    html += kind
      ? `<span class="${kind}">${escapeHtml(text)}</span>`
      : escapeHtml(text)
    last = match.index + text.length
  }
  html += escapeHtml(line.slice(last))
  return html || ' '
}

const KEYWORDS = new Set([
  'let', 'const', 'function', 'return', 'if', 'else', 'while', 'render',
  'true', 'false', 'null', 'and', 'or', 'not',
])

const NATIVES = new Set(['print', 'to_string', 'length', 'type_of'])

const ELEMENTS = new Set([
  'button', 'box', 'checkbox', 'column', 'div', 'dropdown', 'grid', 'icon',
  'image', 'input', 'item', 'list', 'option', 'par', 'radio', 'row', 'script',
  'slider', 'style', 'stylesheet', 'text',
])

const ATTRIBUTES = new Set([
  'id', 'class', 'align', 'padding', 'margin', 'height', 'width',
  'border', 'color', 'on_click', 'on_change', 'src',
])

const OPTIONS = new Set([
  'type', 'value', 'placeholder', 'name', 'checked', 'disabled', 'required',
  'readonly', 'multiple', 'selected', 'min', 'max', 'step', 'columns', 'rows',
  'gap', 'label', 'title', 'lang',
])

interface HighlightState {
  inBlockComment: boolean
  inString: boolean
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function renderString(raw: string): string {
  const escaped = escapeHtml(raw).replace(
    /(\$\{[^}]*\})/g,
    '<span class="tok-interp">$1</span>',
  )
  return `<span class="tok-string">${escaped}</span>`
}

function classify(word: string, following: string, previousWord: string | null): string {
  if (KEYWORDS.has(word)) return 'tok-keyword'
  if (NATIVES.has(word)) return 'tok-native'
  if (ELEMENTS.has(word)) return 'tok-element'
  if (
    previousWord !== 'let'
    && previousWord !== 'const'
    && /^\s*=/.test(following)
    && (ATTRIBUTES.has(word) || OPTIONS.has(word))
  ) {
    return 'tok-attr'
  }
  return 'tok-name'
}

function highlightLine(line: string, state: HighlightState): string {
  let html = ''
  let i = 0
  let previousWord: string | null = null

  const push = (kind: string, text: string) => {
    html += `<span class="${kind}">${escapeHtml(text)}</span>`
  }

  while (i < line.length) {
    if (state.inBlockComment) {
      const end = line.indexOf('*#', i)
      if (end === -1) {
        push('tok-comment', line.slice(i))
        i = line.length
      } else {
        push('tok-comment', line.slice(i, end + 2))
        i = end + 2
        state.inBlockComment = false
      }
      continue
    }

    if (state.inString) {
      let j = i
      let closed = false
      while (j < line.length) {
        if (line[j] === '\\') {
          j += 2
          continue
        }
        if (line[j] === '"') {
          j += 1
          closed = true
          break
        }
        j += 1
      }
      html += renderString(line.slice(i, j))
      i = j
      state.inString = !closed
      continue
    }

    const char = line[i]

    if (char === '#' && line[i + 1] === '*') {
      const end = line.indexOf('*#', i + 2)
      if (end === -1) {
        push('tok-comment', line.slice(i))
        state.inBlockComment = true
        i = line.length
      } else {
        push('tok-comment', line.slice(i, end + 2))
        i = end + 2
      }
      continue
    }

    if (char === '#') {
      push('tok-comment', line.slice(i))
      i = line.length
      continue
    }

    if (char === '"') {
      let j = i + 1
      let closed = false
      while (j < line.length) {
        if (line[j] === '\\') {
          j += 2
          continue
        }
        if (line[j] === '"') {
          j += 1
          closed = true
          break
        }
        j += 1
      }
      html += renderString(line.slice(i, j))
      i = j
      state.inString = !closed
      continue
    }

    if (/\d/.test(char)) {
      let j = i + 1
      while (j < line.length && /\d/.test(line[j])) j += 1
      if (line[j] === '.' && /\d/.test(line[j + 1] ?? '')) {
        j += 1
        while (j < line.length && /\d/.test(line[j])) j += 1
      }
      push('tok-number', line.slice(i, j))
      i = j
      continue
    }

    if (/[A-Za-z_]/.test(char)) {
      let j = i + 1
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) j += 1
      const word = line.slice(i, j)
      push(classify(word, line.slice(j), previousWord), word)
      previousWord = word
      i = j
      continue
    }

    html += escapeHtml(char)
    i += 1
  }

  return html || ' '
}

export function highlightFramyrLines(lines: string[]): string[] {
  const state: HighlightState = { inBlockComment: false, inString: false }
  return lines.map((line) => highlightLine(line, state))
}

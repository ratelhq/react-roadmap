// Small syntax highlighter (own implementation). Output uses the tk-* classes already in style.css.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const span = (c: string, s: string) => `<span class="${c}">${esc(s)}</span>`

const KW = new Set(
  'import export default from const let var function return if else for while new class extends async await true false null undefined typeof in of switch case break continue this try catch throw'.split(' '),
)

function js(code: string): string {
  const re = new RegExp(
    [
      '(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/|\\{\\/\\*[\\s\\S]*?\\*\\/\\})', // 1 comments
      '("(?:[^"\\\\\\n]|\\\\.)*"|\'(?:[^\'\\\\\\n]|\\\\.)*\'|`(?:[^`\\\\]|\\\\.)*`)', // 2 strings
      '(<\\/?)([A-Za-z][\\w.]*)?', // 3,4 tag open
      '(\\/?>)', // 5 tag close
      '(\\b\\d+(?:\\.\\d+)?\\b)', // 6 number
      '([A-Za-z_$][\\w$]*)', // 7 word
    ].join('|'),
    'g',
  )
  let out = ''
  let last = 0
  let inTag = false
  let m: RegExpExecArray | null
  while ((m = re.exec(code))) {
    out += esc(code.slice(last, m.index))
    last = re.lastIndex
    if (m[1]) out += span('tk-c', m[1])
    else if (m[2]) out += span('tk-s', m[2])
    else if (m[3] !== undefined) {
      // a "<" followed by a tag name (or fragment) opens a JSX tag; otherwise it is a comparison
      if (m[4] || m[3] === '</' || code[last] === '>') {
        out += span('tk-p', m[3]) + (m[4] ? span('tk-t', m[4]) : '')
        inTag = true
      } else out += esc(m[0])
    } else if (m[5]) {
      out += span('tk-p', m[5])
      inTag = false
    } else if (m[6]) out += esc(m[6])
    else if (m[7]) {
      const w = m[7]
      const next = code[last]
      if (KW.has(w)) out += span('tk-k', w)
      else if (inTag && (next === '=' || next === ' ' || next === '\n') && /^[a-z]/.test(w)) out += span('tk-n', w)
      else if (/^[A-Z]/.test(w) || next === '(') out += span('tk-t', w)
      else out += esc(w)
    }
  }
  return out + esc(code.slice(last))
}

function css(code: string): string {
  const re = /(\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|([^{}:;]+)(?=\{)|([\w-]+)(?=\s*:)/g
  let out = ''
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(code))) {
    out += esc(code.slice(last, m.index))
    last = re.lastIndex
    if (m[1]) out += span('tk-c', m[1])
    else if (m[2]) out += span('tk-s', m[2])
    else if (m[3]) {
      const lead = m[3].match(/^\s*/)![0]
      out += esc(lead) + span('tk-t', m[3].slice(lead.length))
    } else if (m[4]) out += span('tk-n', m[4])
  }
  return out + esc(code.slice(last))
}

function sh(code: string): string {
  return code
    .split('\n')
    .map((l) => {
      if (/^\s*#/.test(l)) return span('tk-c', l)
      const m = l.match(/^(\s*)(\S+)(.*)$/)
      return m ? esc(m[1]) + span('tk-k', m[2]) + esc(m[3]) : esc(l)
    })
    .join('\n')
}

function json(code: string): string {
  return esc(code).replace(/(&quot;|")([^"\n]*?)\1(?=\s*:)/g, '<span class="tk-n">"$2"</span>').replace(/: ("(?:[^"\\\n]|\\.)*")/g, ': <span class="tk-s">$1</span>')
}

export function highlight(code: string, lang: string): string {
  if (lang === 'css') return css(code)
  if (lang === 'bash' || lang === 'sh') return sh(code)
  if (lang === 'json') return json(code)
  return js(code)
}

// Split highlighted html into lines, closing and reopening spans that cross a newline.
export function htmlLines(html: string): string[] {
  const lines: string[] = []
  let open: string[] = []
  for (const raw of html.split('\n')) {
    let line = open.join('') + raw
    const tags = raw.match(/<span class="[^"]*">|<\/span>/g) || []
    for (const t of tags) {
      if (t === '</span>') open.pop()
      else open.push(t)
    }
    line += '</span>'.repeat(open.length)
    lines.push(line)
  }
  return lines
}

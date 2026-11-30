import React from 'react'
import { useTranslation } from 'react-i18next'

const CH = `[A-Za-z0-9_<>{}()\\[\\]@#$.\\/='"+*&|\\\\-]`
const RUN = new RegExp(`${CH}+(?: ${CH}+)*`, 'g')
const BAL: Record<string, string> = { ')': '(', ']': '[', '}': '{', '>': '<' }

const OPEN: Record<string, string> = { '(': ')', '[': ']', '{': '}', '<': '>' }
const cnt = (s: string, c: string) => s.split(c).length - 1

function trim(m: string, idx: number): [string, number] {
  let s = m
  let start = idx
  for (;;) {
    if (!s) break
    const a = s[s.length - 1]
    const b = s[0]
    const badEnd =
      /[.\-=+*&|\\\s]/.test(a) ||
      (OPEN[a] !== undefined && cnt(s, a) > cnt(s, OPEN[a])) ||
      (BAL[a] !== undefined && cnt(s, a) > cnt(s, BAL[a])) ||
      (/['"]/.test(a) && cnt(s, a) % 2 === 1)
    if (badEnd) { s = s.slice(0, -1); continue }
    const badStart =
      /[.\-=+*&|\\\s]/.test(b) ||
      (BAL[b] !== undefined && cnt(s, b) > cnt(s, BAL[b])) ||
      (OPEN[b] !== undefined && cnt(s, b) > cnt(s, OPEN[b])) ||
      (/['"]/.test(b) && cnt(s, b) % 2 === 1)
    if (badStart) { s = s.slice(1); start++; continue }
    break
  }
  return [s, start]
}

/** Split a run at brackets that are not closed inside it, so those stay in the surrounding RTL text. */
function split(m: string): [string, number][] {
  const bad = new Set<number>()
  const stack: number[] = []
  const pair: Record<string, string> = { ')': '(', ']': '[', '}': '{' }
  for (let i = 0; i < m.length; i++) {
    const c = m[i]
    if ('([{'.includes(c)) stack.push(i)
    else if (pair[c]) {
      if (stack.length && m[stack[stack.length - 1]] === pair[c]) stack.pop()
      else bad.add(i)
    }
  }
  stack.forEach((i) => bad.add(i))
  const out: [string, number][] = []
  let st = 0
  for (let i = 0; i <= m.length; i++) {
    if (i === m.length || bad.has(i)) {
      if (i > st) out.push([m.slice(st, i), st])
      st = i + 1
    }
  }
  return out
}

/** In Arabic, isolates runs of English / code (Latin terms, commands, tags) so punctuation and order stay correct. */
export function Bidi({ text }: { text: string }) {
  const { i18n } = useTranslation()
  if (i18n.language !== 'ar') return <>{text}</>
  const out: React.ReactNode[] = []
  let last = 0
  let k = 0
  for (const m of text.matchAll(RUN)) {
    if (!/[A-Za-z]/.test(m[0])) continue
    for (const [seg, off] of split(m[0])) {
      const [s, st0] = trim(seg, m.index! + off)
      if (!/[A-Za-z]/.test(s)) continue
      const st = st0
      if (st > last) out.push(text.slice(last, st))
      if (st > 0 && /[\u0621-\u064A]/.test(text[st - 1])) out.push(' ')
      out.push(<bdi key={k++} dir="ltr" className="lt">{s}</bdi>)
      last = st + s.length
    }
  }
  out.push(text.slice(last))
  return <>{out}</>
}

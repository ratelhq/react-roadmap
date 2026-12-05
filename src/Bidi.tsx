import React from 'react'
import { useTranslation } from 'react-i18next'

const CH = `[A-Za-z0-9_<>{}()\\[\\]@#$.\\/='"+*&|\\\\-]`
const RUN = new RegExp(`${CH}+(?:(?: |: )${CH}+)*`, 'g')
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

const ID = String.raw`!?[A-Za-z_][\w.]*(?:\([^()]*\))?`
const LIT = String.raw`"[^"]*"|'\w*'|\d+|\(\)`
const OP = String.raw`===|!==|&&|\|\||=>|>=|<=`
const OPERAND = `(?:${ID}|${LIT})`
const CODE = new RegExp(
  [
    String.raw`<\/?[A-Z][\w.]*(?:\s+\w+(?:=\{[^{}]*\})?)*\s*\/?>`,       // JSX tags with props
    String.raw`(?:[\w./-]+\/)?[\w-]+\.(?:jsx|js|tsx|ts|css|json|html|md)\b`, // files
    `${OPERAND}(?:\\s*(?:${OP})\\s*${OPERAND})+`,                            // a === b && !c
    String.raw`\buse[A-Z]\w*\b`,                         // camelCase
    String.raw`\b(?:[A-Z][a-z0-9]+){2,}\b`,                               // PascalCase
  ].join('|'),
  'g',
)
const isOp = (c: string) => new RegExp(`^(?:${OPERAND})(?:\\s*(?:${OP})\\s*${OPERAND})+$`).test(c) || /^['"]/.test(c) || /^(?:true|false|null|undefined)$/.test(c)

/** Cairo draws a lone و like a Latin "g"; between Latin runs use a font with a conventional و. */
function waw(piece: string, prevLatin: boolean, nextLatin: boolean, key: string): React.ReactNode[] {
  if (!piece.includes('\u0648')) return [piece]
  let m: RegExpMatchArray | null = null
  if (prevLatin && nextLatin && /^\s*\u0648\s*$/.test(piece)) m = piece.match(/^(\s*)(\u0648)(\s*)$/)
  else if (prevLatin && (m = piece.match(/^(\s*)(\u0648)(\s.*)$/s))) { /* waw right after a Latin run */ }
  else if (nextLatin && (m = piece.match(/^(.*\s)(\u0648)(\s*)$/s))) { /* waw right before a Latin run */ }
  if (!m) return [piece]
  return [m[1], <span key={key} className="waw">{m[2]}</span>, m[3]]
}

function bidiPlain(text: string, base: number, ar: boolean): React.ReactNode[] {
  if (!ar) return [text]
  const out: React.ReactNode[] = []
  let last = 0
  let k = 0
  for (const m of text.matchAll(RUN)) {
    if (!/[A-Za-z]/.test(m[0])) continue
    for (const [seg, off] of split(m[0])) {
      const [s, st0] = trim(seg, m.index! + off)
      if (!/[A-Za-z]/.test(s)) continue
      const st = st0
      if (st > last) out.push(...waw(text.slice(last, st), k > 0, true, base + 'w' + k))
      if (st > 0 && /[\u0621-\u064A]/.test(text[st - 1])) out.push(' ')
      out.push(<bdi key={base + k++} dir="ltr" className="lt">{s}</bdi>)
      last = st + s.length
    }
  }
  out.push(...waw(text.slice(last), k > 0, false, base + 'wl'))
  return out
}

/** Wraps code-like terms (identifiers, operators, files, tags) in chips; in Arabic also isolates other Latin runs. */
export function Bidi({ text }: { text: string }) {
  const { i18n } = useTranslation()
  const ar = i18n.language === 'ar'
  const out: React.ReactNode[] = []
  const hits: { i: number; c: string }[] = []
  for (const m of text.matchAll(CODE)) {
    const c = m[0].replace(/[.]+$/, '')
    if (!/[A-Za-z]/.test(c) || c.length < 2) continue
    const p = hits[hits.length - 1]
    if (p && /^\s*$/.test(text.slice(p.i + p.c.length, m.index!))) {
      p.c = text.slice(p.i, m.index! + c.length)
      continue
    }
    hits.push({ i: m.index!, c })
  }
  let last = 0
  let n = 0
  const seen = new Set<string>()
  let afterBlk = false
  for (const { i, c } of hits) {
    const isShortTok = c.length <= 16 && !/\s/.test(c) && !isOp(c) && !/^</.test(c) && !/=\{/.test(c)
    if (isShortTok && seen.has(c)) continue
    seen.add(c)
    if (i > last) out.push(...bidiPlain(afterBlk ? text.slice(last, i).replace(/^[.,;]\s*/, '') : text.slice(last, i), n * 1000, ar))
    afterBlk = false
    const short = c.length <= 16 && !/\s/.test(c) && !isOp(c) && !/^</.test(c) && !/=\{/.test(c)
    out.push(<code key={'c' + n} dir="ltr" className={short ? 'chip' : c.length > 40 ? 'cx blk' : 'cx'}>{c}</code>)
    afterBlk = !short && c.length > 40
    n++
    last = i + c.length
  }
  out.push(...bidiPlain(afterBlk ? text.slice(last).replace(/^[.,;]\s*/, '') : text.slice(last), n * 1000 + 500, ar))
  return <>{out}</>
}

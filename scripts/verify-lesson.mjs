#!/usr/bin/env node
// Checks a lesson entry against the two sources that can settle what a video teaches:
//   1. the instructor's published lesson code  (elzero.org/courses/reactjs/<slug>)
//   2. the video's own captions               (youtubetotranscript.com)
//
// Names written in backticks in the entry are a hard claim: they must appear in the
// lesson code or in what the instructor says. camelCase names in plain prose are listed
// for a human look, because a file name from an older lesson can be legitimate there.
// The captions are reported as original Arabic or as the English auto-translation, since
// the translation garbles variable names and is what produced the wrong names on
// episodes 16, 28, 36 and 42.
//
//   node scripts/verify-lesson.mjs 55 57 64
//   node scripts/verify-lesson.mjs 16 --transcript-file tr.json
//   node scripts/verify-lesson.mjs 16 --no-fetch          (local files only)
//
// Exit code 1 when a hard claim is unsupported.
import { readFile } from 'node:fs/promises'

const ROOT = new URL('../src/', import.meta.url)
const args = process.argv.slice(2)
const episodes = args.filter((a) => /^\d+$/.test(a)).map(Number)
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null }
const noFetch = args.includes('--no-fetch')
const trFile = opt('--transcript-file')
if (!episodes.length) {
  console.error('usage: node scripts/verify-lesson.mjs <episode...> [--transcript-file f] [--no-fetch]')
  process.exit(2)
}

const data = JSON.parse(await readFile(new URL('data.json', ROOT), 'utf8'))
const slugs = JSON.parse(await readFile(new URL('lessonSlugs.json', ROOT), 'utf8'))
const lessonCode = JSON.parse(await readFile(new URL('lessonCode.json', ROOT), 'utf8'))

const EZ = 'https://elzero.org/courses/reactjs/'
const TR = 'https://youtubetotranscript.com/transcript?v='
const HEADERS = {
  'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36',
  'accept-language': 'en-US,en;q=0.9',
}
const LANG = new Set(['jsx', 'tsx', 'css', 'html', 'json', 'js', 'ts', 'dom', 'api', 'http', 'url', 'ui', 'md'])
const PROSE = new Set(('the and or of to in on for from with is are was be it its this that these those you your we our ' +
  'not no yes if else return true false null undefined new class extends function import export default').split(/\s+/))

async function fetchText(url) {
  const r = await fetch(url, { headers: HEADERS })
  if (!r.ok) throw new Error(`${url} -> HTTP ${r.status}`)
  return r.text()
}

function codeNames(code) {
  const out = new Set()
  for (const m of code.matchAll(/[A-Za-z_$][\w$]*/g)) if (m[0].length > 2 && !LANG.has(m[0].toLowerCase())) out.add(m[0])
  return out
}

function entryNames(ep) {
  const text = [
    ep.summary,
    ...(ep.topics || []).flatMap((t) => [t.title, t.detail]),
    ...(ep.instructorExamples || []),
    ...(ep.projectSteps || []),
  ].join('\n')
  const hard = new Set()
  const soft = new Set()
  for (const m of text.matchAll(/`([^`]+)`/g)) {
    for (const w of m[1].matchAll(/[A-Za-z_$][\w$]*/g)) {
      if (w[0].length > 2 && !LANG.has(w[0].toLowerCase()) && !PROSE.has(w[0])) hard.add(w[0])
    }
  }
  for (const m of text.matchAll(/\b[a-z][a-z0-9]*[A-Z][A-Za-z0-9]*\b/g)) soft.add(m[0])
  return { hard, soft }
}

const isArabic = (s) => (s.match(/[\u0600-\u06FF]/g) || []).length / Math.max(1, s.length) > 0.2

let failed = 0
for (const n of episodes) {
  const ep = data.episodes.find((e) => e.episode === n)
  if (!ep) { console.log(`#${n}: no entry in src/data.json`); failed++; continue }
  const slug = slugs[n - 1]

  let code = (lessonCode[String(n)] || []).map((b) => b.code).join('\n')
  let codeSrc = 'src/lessonCode.json'
  if (!code.trim() && !noFetch) {
    try { code = await fetchText(EZ + slug); codeSrc = EZ + slug } catch (e) { codeSrc = `unavailable (${e.message})` }
  }

  let tr = ''
  let trSrc = 'not read'
  try {
    if (trFile) { const raw = JSON.parse(await readFile(trFile, 'utf8')); tr = raw.text || raw[0]?.text || ''; trSrc = trFile }
    else if (!noFetch) { const raw = JSON.parse(await fetchText(TR + ep.videoId)); tr = raw.text || raw[0]?.text || ''; trSrc = TR + ep.videoId }
  } catch (e) { trSrc = `unavailable (${e.message})` }

  const known = new Set([...codeNames(code), ...codeNames(tr)])
  const { hard, soft } = entryNames(ep)
  const hardMiss = [...hard].filter((t) => !known.has(t)).sort()
  const softMiss = [...soft].filter((t) => !known.has(t)).sort()

  console.log(`\n#${n} ${ep.title}  (${ep.duration})`)
  console.log(`  lesson code: ${codeSrc} (${codeNames(code).size} names)`)
  console.log(`  captions:    ${trSrc}${tr ? ' — ' + (isArabic(tr) ? 'original Arabic' : 'ENGLISH auto-translation, names unreliable') : ''}`)
  console.log(`  entry:       ${hard.size} names in backticks, ${soft.size} camelCase in prose`)
  if (hardMiss.length) { console.log(`  ✗ in the entry, in neither source: ${hardMiss.join(', ')}`); failed++ }
  if (softMiss.length) console.log(`  · check by hand: ${softMiss.join(', ')}`)
  if (!hardMiss.length) console.log('  ✓ every backticked name is supported by the lesson')
}
process.exit(failed ? 1 : 0)

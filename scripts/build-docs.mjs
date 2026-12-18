#!/usr/bin/env node
// Builds src/docsData.json from the official React docs.
// Source of truth: https://react.dev/llms.txt (page list) and each page's .md twin.
// Re-run with: node scripts/build-docs.mjs
import { writeFile } from 'node:fs/promises'

const LLMS = 'https://react.dev/llms.txt'
const ORIGIN = 'https://react.dev'
const OUT = new URL('../src/docsData.json', import.meta.url)

// Which official page(s) teach the same thing as each Elzero lesson.
// Empty array = the official docs have no matching page (routing, design passes).
const EPISODE_PAGES = {
  1: ['learn'],
  2: ['learn', 'thinking-in-react'],
  3: ['installation', 'editor-setup'],
  4: ['creating-a-react-app', 'installation'],
  5: ['creating-a-react-app', 'build-a-react-app-from-scratch'],
  6: ['build-a-react-app-from-scratch'],
  7: ['writing-markup-with-jsx'],
  8: ['javascript-in-jsx-with-curly-braces'],
  9: ['your-first-component'],
  10: ['importing-and-exporting-components'],
  11: ['passing-props-to-a-component'],
  12: ['passing-props-to-a-component', 'understanding-your-ui-as-a-tree'],
  13: [],
  14: ['passing-props-to-a-component'],
  15: ['passing-props-to-a-component'],
  16: ['passing-props-to-a-component'],
  17: ['passing-props-to-a-component'],
  18: ['passing-props-to-a-component'],
  19: ['passing-props-to-a-component'],
  20: ['conditional-rendering'],
  21: ['conditional-rendering'],
  22: [],
  23: ['thinking-in-react'],
  24: ['rendering-lists'],
  25: ['rendering-lists'],
  26: ['rendering-lists'],
  27: ['conditional-rendering'],
  28: ['passing-props-to-a-component'],
  29: ['responding-to-events'],
  30: ['responding-to-events'],
  31: ['responding-to-events'],
  32: ['responding-to-events'],
  33: ['state-a-components-memory'],
  34: ['state-a-components-memory'],
  35: ['state-a-components-memory', 'conditional-rendering'],
  36: ['conditional-rendering', 'state-a-components-memory'],
  37: ['reacting-to-input-with-state'],
  38: ['queueing-a-series-of-state-updates'],
  39: ['state-as-a-snapshot'],
  40: ['reacting-to-input-with-state'],
  41: ['choosing-the-state-structure'],
  42: ['choosing-the-state-structure'],
  43: ['choosing-the-state-structure'],
  44: ['choosing-the-state-structure'],
  45: ['sharing-state-between-components'],
  46: [],
  47: [],
  48: [],
  49: [],
  50: [],
  51: [],
  52: [],
  53: [],
  54: [],
  55: [],
  56: [],
  57: ['synchronizing-with-effects', 'lifecycle-of-reactive-effects'],
  58: ['synchronizing-with-effects'],
  59: ['rendering-lists'],
  60: ['synchronizing-with-effects'],
  61: ['synchronizing-with-effects'],
  62: ['synchronizing-with-effects'],
  63: ['conditional-rendering'],
  64: ['reacting-to-input-with-state'],
  65: ['reacting-to-input-with-state'],
  66: ['reacting-to-input-with-state'],
  67: ['reacting-to-input-with-state'],
  68: ['managing-state'],
  69: ['managing-state'],
  70: ['managing-state'],
  71: ['sharing-state-between-components'],
  72: ['sharing-state-between-components'],
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function inline(s) {
  let t = esc(s)
  t = t.replace(/`([^`]+)`/g, (_, c) => '<code>' + c + '</code>')
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
  t = t.replace(/\*\*((?:[^*]|\*(?!\*))+)\*\*/g, '<b>$1</b>')
  t = t.replace(/(^|[\s(])\*([^*\n]+)\*/g, '$1<i>$2</i>')
  return t
}

const isItem = (l) => /^[-*]\s+/.test(l)
const isNum = (l) => /^\d+\.\s+/.test(l)
const isBlockStart = (l) => isItem(l) || isNum(l) || /^#{1,6}\s/.test(l) || /^\|/.test(l)

function mdToHtml(md) {
  const lines = md.split('\n')
  const out = []
  let i = 0
  let para = []
  const flush = () => {
    const t = para.join(' ').trim()
    if (t) out.push('<p>' + inline(t) + '</p>')
    para = []
  }
  const list = (marker, tag) => {
    const items = []
    while (i < lines.length) {
      const l = lines[i]
      if (marker(l)) {
        items.push(l.replace(/^([-*]|\d+\.)\s+/, ''))
        i++
      } else if (l.trim() && items.length && !isBlockStart(l)) {
        items[items.length - 1] += ' ' + l.trim()
        i++
      } else break
    }
    out.push('<' + tag + '>' + items.map((x) => '<li>' + inline(x) + '</li>').join('') + '</' + tag + '>')
  }
  while (i < lines.length) {
    const l = lines[i]
    if (!l.trim()) {
      flush()
      i++
      continue
    }
    if (/^\|/.test(l) && /^\|[\s:|-]+\|?$/.test(lines[i + 1] || '')) {
      flush()
      const head = l.split('|').slice(1, -1).map((c) => c.trim())
      i += 2
      const rows = []
      while (i < lines.length && /^\|/.test(lines[i])) {
        rows.push(lines[i].split('|').slice(1, -1).map((c) => c.trim()))
        i++
      }
      out.push(
        '<table><thead><tr>' +
          head.map((h) => '<th>' + inline(h) + '</th>').join('') +
          '</tr></thead><tbody>' +
          rows.map((r) => '<tr>' + r.map((c) => '<td>' + inline(c) + '</td>').join('') + '</tr>').join('') +
          '</tbody></table>',
      )
      continue
    }
    if (isItem(l)) {
      flush()
      list(isItem, 'ul')
      continue
    }
    if (isNum(l)) {
      flush()
      list(isNum, 'ol')
      continue
    }
    if (/^```/.test(l)) {
      flush()
      const lang = l.replace(/^```/, '').trim().split(/\s+/)[0] || 'js'
      i++
      const code = []
      while (i < lines.length && !/^```/.test(lines[i])) {
        code.push(lines[i])
        i++
      }
      i++
      out.push('<pre class="chpre" data-lang="' + lang + '"><code>' + esc(code.join('\n')) + '</code></pre>')
      continue
    }
    if (/^#{1,6}\s/.test(l)) {
      flush()
      out.push('<h4>' + inline(l.replace(/^#+\s+/, '')) + '</h4>')
      i++
      continue
    }
    para.push(l.trim())
    i++
  }
  flush()
  return out.join('')
}

const LANG = { js: 'js', jsx: 'js', ts: 'js', tsx: 'js', html: 'js', css: 'css', json: 'json', bash: 'bash', sh: 'bash' }

// Pull every <Sandpack> block out of a fragment, returning the files and the rest of the text.
function takeSandpacks(fragment) {
  const files = []
  const rest = fragment.replace(/<Sandpack[^>]*>([\s\S]*?)<\/Sandpack>/g, (_, body) => {
    const re = /```([^\n]*)\n([\s\S]*?)```/g
    let m
    while ((m = re.exec(body))) {
      const head = m[1].trim()
      const parts = head.split(/\s+/).filter(Boolean)
      const lang = (parts[0] || 'js').toLowerCase()
      const def = { css: 'styles.css', json: 'package.json', bash: 'terminal', sh: 'terminal' }[lang] || 'App.js'
      const file = parts.slice(1).join(' ') || def
      files.push({ file, lang: LANG[lang] || 'js', code: m[2].replace(/\n$/, '') })
    }
    return ''
  })
  return { files, rest }
}

function cleanTitle(s) {
  return s
    .replace(/\{\/\*[^*]*\*\/\}/g, '')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\*\*([^*]*)\*\*/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

function parseChallenges(md) {
  const block = md.match(/<Challenges>([\s\S]*?)<\/Challenges>/)
  if (!block) return []
  const parts = block[1].split(/^#### /m).slice(1)
  const out = []
  for (const raw of parts) {
    const nl = raw.indexOf('\n')
    const title = cleanTitle(nl === -1 ? raw : raw.slice(0, nl))
    let body = nl === -1 ? '' : raw.slice(nl + 1)

    let hint = ''
    body = body.replace(/<Hint>([\s\S]*?)<\/Hint>/g, (_, h) => {
      hint = h
      return ''
    })
    let answer = ''
    body = body.replace(/<Solution>([\s\S]*?)<\/Solution>/g, (_, a) => {
      answer = a
      return ''
    })

    const prompt = takeSandpacks(body)
    const sol = takeSandpacks(answer)
    out.push({
      n: out.length + 1,
      title,
      prompt: mdToHtml(prompt.rest),
      hint: hint.trim() ? mdToHtml(hint) : '',
      files: prompt.files,
      answer: mdToHtml(sol.rest),
      answerFiles: sol.files,
    })
  }
  return out
}

const get = async (url) => {
  const r = await fetch(url, { headers: { 'user-agent': 'react-roadmap-docs-builder' } })
  if (!r.ok) throw new Error(url + ' -> ' + r.status)
  return r.text()
}

// ---- 1. the page list, straight from llms.txt ----
const llms = await get(LLMS)
const pages = []
{
  let part = ''
  let chapter = ''
  let inLearn = false
  for (const line of llms.split('\n')) {
    if (/^## /.test(line)) {
      inLearn = /Learn React/i.test(line)
      continue
    }
    if (!inLearn) continue
    if (/^### /.test(line)) {
      part = line.replace(/^###\s+/, '').trim()
      continue
    }
    if (/^#### /.test(line)) {
      chapter = line.replace(/^####\s+/, '').trim()
      continue
    }
    const m = line.match(/^- \[([^\]]+)\]\((https:\/\/react\.dev\/(learn[^)]*?)(?:\.md)?)\)/)
    if (m) {
      const slug = m[3].replace(/^learn\/?/, '').replace(/\/$/, '') || 'learn'
      pages.push({ slug, title: m[1].trim(), chapter, part, url: m[2].replace(/\.md$/, '') })
    }
  }
}

// ---- 2. fetch each page and pull its challenges ----
const BATCH = 6
for (let i = 0; i < pages.length; i += BATCH) {
  await Promise.all(
    pages.slice(i, i + BATCH).map(async (p) => {
      const md = await get(ORIGIN + '/learn' + (p.slug === 'learn' ? '' : '/' + p.slug) + '.md')
      p.challenges = parseChallenges(md)
    }),
  )
}

const byPage = {}
for (const p of pages) {
  byPage[p.slug] = { title: p.title, chapter: p.chapter, part: p.part, url: p.url, challenges: p.challenges }
}

// ---- 3. pages with challenges that no lesson covers ----
const used = new Set(Object.values(EPISODE_PAGES).flat())
const extra = pages.filter((p) => p.challenges.length && !used.has(p.slug)).map((p) => p.slug)

const data = {
  source: LLMS,
  generatedAt: new Date().toISOString().slice(0, 10),
  pages: byPage,
  episodes: EPISODE_PAGES,
  extra,
}

await writeFile(OUT, JSON.stringify(data))
const challenges = pages.reduce((a, p) => a + p.challenges.length, 0)
console.log('pages:', pages.length, 'challenges:', challenges, 'extra pages:', extra.length)
console.log('written:', OUT.pathname, (JSON.stringify(data).length / 1024).toFixed(0) + ' KB')

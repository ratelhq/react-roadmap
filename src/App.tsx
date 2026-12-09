import { useEffect, useMemo, useRef, useState } from 'react'
import data from './data.json'
import { CLOVER } from './clover'
import { highlight, htmlLines } from './hl'
import lessonCode from './lessonCode.json'
import assignmentData from './assignments.json'
import lessonSlugs from './lessonSlugs.json'
import { useTranslation } from 'react-i18next'
import { applyLang, type Lang } from './i18n'
import { Bidi } from './Bidi'

type Topic = { title: string; detail: string }
type Episode = {
  episode: number
  title: string
  section: string
  videoId: string
  url: string
  duration: string
  summary: string
  topics: Topic[]
  instructorExamples: string[]
  projectSteps: string[]
}
type Section = { name: string; episodeRange: [number, number] }

const episodes = data.episodes as unknown as Episode[]
const sections = data.sections as unknown as Section[]

const SECTION_INTRO: string[] = [
  'How React works, what to know first, and how to set up your environment, create your first app and read its structure.',
  'How JSX works, what you can put inside it, and how components fit together.',
  'Passing data into components: props, destructuring, defaults, objects, spreading and children.',
  'Showing the right thing at the right time: conditions, lists with map, keys, filtering and stats.',
  'Handling clicks and other events, passing arguments, the event object and propagation.',
  'Making components remember: useState, counters, toggles, styles from state and live filters.',
  'Moving between pages: why routing, installing React Router, and your first routes, creating pages and linking them with Link, moving the courses into their own page, organizing CSS, highlighting the active link with NavLink, a Not Found page, multiple layouts with Outlet, and dynamic routes with the course details page.',
]

type CodeBlk = { file: string; lang: string; code: string }
type Task = { ar: string[]; en: string[]; code: CodeBlk[] }
type AGroup = { slug: string; from: number; to: number; section: number; tasks: Task[] }
type FsCode = { file: string; lang: string; html: string; raw: string; ep: number | null }
const LESSON_CODE = lessonCode as unknown as Record<string, CodeBlk[]>
const ASSIGN = assignmentData as unknown as AGroup[]
const EZ = 'https://elzero.org/courses/reactjs/'
const DOCS_HOME = 'https://react.dev/learn'
// review build: which hint treatment to render (?hint=a|b|c)
const HINT_Q = (new URLSearchParams(location.search).get('hint') || 'a').toLowerCase()
const HINT_V = HINT_Q === 'b' || HINT_Q === 'c' ? HINT_Q : 'a'

type DocChallenge = {
  n: number
  title: string
  prompt: string
  hint: string
  files: CodeBlk[]
  answer: string
  answerFiles: CodeBlk[]
}
type DocPage = { title: string; chapter: string; part: string; url: string; challenges: DocChallenge[] }
type Docs = { source: string; generatedAt: string; pages: Record<string, DocPage>; episodes: Record<string, string[]>; extra: string[] }
const BADGE: Record<string, string> = { jsx: 'JSX', js: 'JS', css: 'CSS', bash: 'SH', json: 'JSON' }
const hlCache = new Map<string, string>()
const hl = (b: CodeBlk) => {
  const k = b.lang + '\u0000' + b.code
  let h = hlCache.get(k)
  if (h === undefined) { h = highlight(b.code, b.lang); hlCache.set(k, h) }
  return h
}

const toSec = (d: string) => d.split(':').reduce((a, p) => a * 60 + Number(p), 0)
const fmtTotal = (s: number) => {
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const r = s % 60
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}` : `${m}:${String(r).padStart(2, '0')}`
}
const stripTags = (h: string) =>
  h.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')

const oneLine = (t: string) => {
  const first = t.split(/\.\s/)[0].replace(/\.$/, '')
  if (first.length <= 110) return first
  const cut = first.slice(0, 110)
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,:;\s]+$/, '') + '…'
}

const KEY = 'react-roadmap:v1'
type Saved = { done: number[]; section: number; mini: boolean }
const load = (): Saved => {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || '')
    return { done: Array.isArray(s.done) ? s.done : [], section: Number(s.section) || 0, mini: !!s.mini }
  } catch {
    return { done: [], section: 0, mini: false }
  }
}

const Clover = ({ cls, children }: { cls: string; children?: React.ReactNode }) => (
  <svg viewBox="0 0 100 100" className={cls} fill={cls === 'glyph' ? 'currentColor' : undefined}>
    <path d={CLOVER} />
    {children}
  </svg>
)

const Sun = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
)
const Moon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round">
    <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" />
  </svg>
)
const CopyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
)
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
)
const Sparkle = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2c.7 4.8 2.6 6.9 7.5 7.6-4.9.9-6.8 2.9-7.5 7.7-.7-4.8-2.6-6.8-7.5-7.7C9.4 8.9 11.3 6.8 12 2z" />
  </svg>
)

const Dur = ({ d, m }: { d: string; m?: boolean }) => (
  <span className={'dur-pill' + (m ? ' m' : '')}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
    <b className="ltr">{d}</b>
  </span>
)

const Swap = () => (
  <svg className="sw-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 4 3.5 7.5 7 11M3.5 7.5H17M17 13l3.5 3.5L17 20M20.5 16.5H7" />
  </svg>
)

function LangChip({ lang, onChange, label, cls = '' }: { lang: Lang; onChange: (l: Lang) => void; label: string; cls?: string }) {
  const name = lang === 'en' ? 'English' : 'العربية'
  const next: Lang = lang === 'en' ? 'ar' : 'en'
  return (
    <button type="button" className={'sw sw-lang ' + cls} onClick={() => onChange(next)} aria-label={`${label}: ${name}`} title={`${label}: ${name}`}>
      <span className="sw-badge" key={lang}>
        {lang === 'en' ? 'EN' : 'ع'}
      </span>
      <svg className="sw-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.7 2.6 15.3 0 18M12 3c-2.6 2.7-2.6 15.3 0 18" /></svg>
      <span className="sw-txt">{name}</span>
      <Swap />
    </button>
  )
}

function MobLang({ lang, onChange, label }: { lang: Lang; onChange: (l: Lang) => void; label: string }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const h = () => setOpen(false)
    const id = setTimeout(() => document.addEventListener('click', h), 0)
    return () => { clearTimeout(id); document.removeEventListener('click', h) }
  }, [open])
  const opts: { l: Lang; name: string }[] = [{ l: 'en', name: 'English' }, { l: 'ar', name: 'العربية' }]
  return (
    <div className="mlang">
      <button type="button" className="sw m sw-lang" aria-label={label} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="sw-badge">{lang === 'en' ? 'EN' : 'ع'}</span>
      </button>
      {open && (
        <div className="mlang-menu" role="listbox" aria-label={label}>
          {opts.map((o) => (
            <button key={o.l} type="button" role="option" aria-selected={o.l === lang} className={'mlang-opt' + (o.l === lang ? ' on' : '')} onClick={() => { onChange(o.l); setOpen(false) }}>
              {o.name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function ThemeChip({ dark, onToggle, label, text, cls = '' }: { dark: boolean; onToggle: () => void; label: string; text: string; cls?: string }) {
  return (
    <button type="button" className={'sw sw-theme ' + cls} onClick={onToggle} aria-label={label} title={label}>
      <span className="sw-badge" key={String(dark)}>
        {dark ? <Moon /> : <Sun />}
      </span>
      <span className="sw-txt">{text}</span>
      <Swap />
    </button>
  )
}

function CopyBtn({ text, cls }: { text: string; cls: string }) {
  const { t } = useTranslation()
  const [ok, setOk] = useState(false)
  const label = t('copy')
  return (
    <button
      className={cls + (ok ? ' ok' : '')}
      aria-label={ok ? t('copied') : label}
      title={ok ? t('copied') : label}
      onClick={() => {
        navigator.clipboard?.writeText(text).catch(() => {})
        setOk(true)
        setTimeout(() => setOk(false), 1400)
      }}
    >
      {ok ? <CheckIcon /> : <CopyIcon />}
    </button>
  )
}

export default function App() {
  const { t, i18n } = useTranslation()
  const lang: Lang = i18n.language === 'ar' ? 'ar' : 'en'
  const isAr = lang === 'ar'
  const setLang = (l: Lang) => {
    if (l === lang) return
    i18n.changeLanguage(l)
    applyLang(l)
  }
  const [arc, setArc] = useState<typeof import('./arContent') | null>(null)
  useEffect(() => {
    if (isAr && !arc) import('./arContent').then(setArc)
  }, [isAr, arc])
  // official docs data is generated by scripts/build-docs.mjs; loaded after first paint
  const [docs, setDocs] = useState<Docs | null>(null)
  const [ans, setAns] = useState<Record<string, boolean>>({})
  const [xo, setXo] = useState(false)
  useEffect(() => {
    import('./docsData.json').then((m) => setDocs(m.default as unknown as Docs))
  }, [])
  const arEpisodes = arc?.arEpisodes ?? {}
  const arMeta = arc?.arMeta ?? { sections: [] as string[], intros: [] as string[] }
  const loc = (e: Episode): Episode => (isAr && arEpisodes[e.episode] ? ({ ...e, ...arEpisodes[e.episode] } as Episode) : e)
  const secName = (i: number) => (isAr ? arMeta.sections[i] || sections[i].name : sections[i].name)
  const secIntro = (i: number) => (isAr ? arMeta.intros[i] || SECTION_INTRO[i] : SECTION_INTRO[i])
  const init = useMemo(load, [])
  const [done, setDone] = useState<Set<number>>(new Set(init.done))
  const [sec, setSec] = useState(Math.min(Math.max(init.section, 0), sections.length - 1))
  const [mini, setMini] = useState(init.mini)
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const [sheet, setSheet] = useState(false)
  const [fs, setFs] = useState<FsCode | null>(null)
  const [watch, setWatch] = useState<number | null>(null)
  const playerX = useRef<HTMLButtonElement>(null)
  const ytHost = useRef<HTMLDivElement>(null)
  const ytRef = useRef<any>(null)
  const ytVid = useRef('')
  const nextRef = useRef<() => void>(() => {})
  const listRef = useRef<HTMLDivElement>(null)
  const [autoNext, setAutoNext] = useState(localStorage.getItem('react-roadmap:autonext') !== '0')
  const [openEp, setOpenEp] = useState<number | null>(null)
  const [acc, setAcc] = useState<Record<string, boolean>>({})

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify({ done: [...done], section: sec, mini }))
  }, [done, sec, mini])
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    localStorage.setItem('react-roadmap:theme', dark ? 'dark' : 'light')
  }, [dark])
  useEffect(() => {
    document.body.classList.toggle('nav-mini', mini)
  }, [mini])
  useEffect(() => {
    const upd = () => {
      const bar = document.querySelector<HTMLElement>('.mob-top')
      const mob = window.matchMedia('(max-width:720px)').matches
      const bh = mob && bar ? bar.offsetHeight : 0
      document.documentElement.style.setProperty('--bar', bh + 'px')
      const doc = document.documentElement
      const rp = Math.min(Math.max(window.scrollY / Math.max(doc.scrollHeight - window.innerHeight, 1), 0), 1)
      bar?.style.setProperty('--rp', rp.toFixed(4))
      bar?.classList.toggle('scrolled', window.scrollY > 4)
    }
    upd()
    window.addEventListener('scroll', upd, { passive: true })
    window.addEventListener('resize', upd)
    const id = window.setInterval(upd, 400)
    return () => {
      window.removeEventListener('scroll', upd)
      window.removeEventListener('resize', upd)
      window.clearInterval(id)
    }
  }, [])
  useEffect(() => {
    const q = new URLSearchParams(location.search)
    if (q.get('section')) setSec(Math.min(Math.max(Number(q.get('section')) - 1, 0), sections.length - 1))
    if (q.get('open')) setOpenEp(Number(q.get('open')))
    if (q.get('menu') === 'open') setSheet(true)
    if (q.get('watch')) setWatch(Number(q.get('watch')))
    if (q.get('codefs') === 'open') { const b = LESSON_CODE['8']?.[0]; if (b) setFs({ file: b.file, lang: b.lang, html: hl(b), raw: b.code, ep: 8 }) }
    if (q.get('nav') === 'mini') setMini(true)
    if (q.get('theme')) setDark(q.get('theme') === 'dark')
  }, [])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFs(null)
        setSheet(false)
        setWatch(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const secEps = (i: number) => episodes.filter((e) => e.episode >= sections[i].episodeRange[0] && e.episode <= sections[i].episodeRange[1])
  const secDone = (i: number) => secEps(i).filter((e) => done.has(e.episode)).length
  const eps = secEps(sec).map(loc)
  const doneHere = secDone(sec)
  const total = episodes.length
  const totalDone = done.size
  const pct = Math.round((totalDone / total) * 100)
  const current = eps.find((e) => !done.has(e.episode))?.episode ?? null
  const shown = openEp === -1 ? null : openEp !== null && eps.some((e) => e.episode === openEp) ? openEp : current
  const totalDur = eps.reduce((a, e) => a + toSec(e.duration), 0)
  const extraSlugs = docs?.extra ?? []
  const extraTotal = extraSlugs.reduce((a, s) => a + (docs?.pages[s]?.challenges.length || 0), 0)

  const toggle = (n: number) =>
    setDone((p) => {
      const s = new Set(p)
      s.has(n) ? s.delete(n) : s.add(n)
      return s
    })
  const go = (i: number) => {
    setSec(i)
    setOpenEp(null)
    setSheet(false)
    window.scrollTo({ top: 0 })
  }

  const rail = (variant: 'side' | 'sheet') => (
    <nav className="rail">
      {sections.map((s, i) => {
        const d = secDone(i)
        const n = secEps(i).length
        const cls = i === sec ? 'on' : d === n && n > 0 ? 'done' : ''
        return (
          <a
            key={s.name}
            href="#"
            className={cls}
            title={secName(i)}
            aria-current={i === sec ? 'page' : undefined}
            onClick={(ev) => {
              ev.preventDefault()
              go(i)
            }}
          >
            <Clover cls="glyph" />
            {variant === 'side' ? (
              <>
                <span className="nm">{secName(i)}</span>
                <span className="pr">
                  <span className="pc">
                    <bdi className="ltr">{d}/{n}</bdi>
                  </span>
                  <span className="pt">
                    <i style={{ width: `${(d / n) * 100}%` }} />
                  </span>
                </span>
              </>
            ) : (
              <>
                {secName(i)}
                <span className="ct">
                  <bdi className="ltr">{d}/{n}</bdi>
                </span>
              </>
            )}
          </a>
        )
      })}
    </nav>
  )

  const fsCode = fs
  const fsLines = fsCode ? htmlLines(fsCode.html) : []
  const codeBox = (b: CodeBlk, ep: number | null, key: string) => {
    const html = hl(b)
    return (
      <div className="code" key={key}>
        <div className="code-h">
          <span>{b.file}</span>
          <span className="code-acts">
            <button className="fs-open" aria-label={t('fullscreen')} title={t('fullscreen')} onClick={() => setFs({ file: b.file, lang: b.lang, html, raw: b.code, ep })}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
              </svg>
            </button>
            <CopyBtn cls="copy" text={b.code} />
          </span>
        </div>
        <pre dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    )
  }
  const docCard = (c: DocChallenge, base: string) => {
    const k = base + '#' + c.n
    const open = !!ans[k]
    const codeOpen = !!ans[k + ':q']
    return (
      <div className="task ch-task" key={k}>
        <div className="task-h">
          <span className="tn">{String(c.n).padStart(2, '0')}</span>
          <span className="tt ch-t" dir="ltr">
            {c.title}
          </span>
        </div>
        <div className="chq" dir="ltr" dangerouslySetInnerHTML={{ __html: c.prompt }} />
        <div className="ch-acts">
          {c.files.length > 0 && (
            <button
              type="button"
              className={'ans-btn' + (codeOpen ? ' on' : '')}
              aria-expanded={codeOpen}
              onClick={() => setAns({ ...ans, [k + ':q']: !codeOpen })}
            >
              {codeOpen ? t('hideCode') : t('startCode') + ' · ' + c.files.length}
            </button>
          )}
          <button type="button" className={'ans-btn' + (open ? ' on' : '')} aria-expanded={open} onClick={() => setAns({ ...ans, [k]: !open })}>
            {open ? t('hideAnswer') : t('showAnswer')}
          </button>
        </div>
        {codeOpen && <div className="ans-body qcode">{c.files.map((b, i) => codeBox(b, null, k + ':q' + i))}</div>}
        {c.hint ? (
          <div className={'chint ' + HINT_V}>
            {HINT_V === 'b' ? (
              <svg className="chmark chbub" viewBox="0 0 36 34" aria-hidden="true">
                <path className="msk" d="M6.00 4.56C6.28 4.55 7.13 4.51 7.70 4.51C8.27 4.51 8.84 4.60 9.41 4.55C9.97 4.50 10.53 4.32 11.08 4.20C11.64 4.08 12.20 3.91 12.76 3.86C13.33 3.81 13.90 3.87 14.47 3.88C15.04 3.88 15.61 3.86 16.17 3.89C16.74 3.92 17.30 3.97 17.87 4.07C18.43 4.17 18.98 4.43 19.54 4.50C20.11 4.57 20.68 4.52 21.25 4.49C21.82 4.45 22.38 4.33 22.95 4.29C23.52 4.25 24.09 4.30 24.65 4.25C25.21 4.20 25.77 4.06 26.34 4.00C26.91 3.94 27.54 3.83 28.05 3.91C28.56 3.98 29.10 4.08 29.40 4.43C29.70 4.78 29.67 5.47 29.84 6.00C30.01 6.53 30.34 7.05 30.43 7.59C30.52 8.13 30.38 8.69 30.38 9.26C30.38 9.82 30.40 10.40 30.42 10.96C30.44 11.52 30.50 12.06 30.52 12.63C30.54 13.19 30.51 13.76 30.54 14.32C30.57 14.89 30.74 15.45 30.70 16.00C30.66 16.56 30.45 17.10 30.31 17.63C30.18 18.16 30.23 18.86 29.91 19.20C29.60 19.53 28.94 19.52 28.41 19.65C27.89 19.78 27.30 19.90 26.74 19.99C26.18 20.08 25.61 20.13 25.05 20.17C24.48 20.21 23.91 20.28 23.35 20.24C22.78 20.20 22.22 20.01 21.66 19.93C21.10 19.84 20.53 19.76 19.97 19.74C19.40 19.73 18.83 19.84 18.26 19.84C17.69 19.84 17.13 19.75 16.56 19.76C16.00 19.77 15.44 19.83 14.87 19.91C14.31 19.98 13.76 20.17 13.20 20.20C12.63 20.22 12.05 20.09 11.48 20.07C10.91 20.05 10.35 20.07 9.79 20.07C9.23 20.08 8.66 20.13 8.11 20.09C7.55 20.05 6.92 20.00 6.44 19.84C5.96 19.69 5.53 19.52 5.20 19.15C4.86 18.78 4.60 18.15 4.42 17.61C4.24 17.07 4.11 16.48 4.12 15.91C4.13 15.35 4.42 14.79 4.50 14.23C4.57 13.66 4.57 13.09 4.58 12.52C4.59 11.96 4.63 11.38 4.58 10.82C4.53 10.26 4.37 9.71 4.27 9.15C4.17 8.59 3.94 8.03 3.97 7.47C4.00 6.90 4.18 6.21 4.45 5.77C4.73 5.33 5.19 5.06 5.62 4.85C6.04 4.64 6.76 4.57 6.98 4.51" />
                <path className="" d="M6.00 4.56C6.28 4.55 7.13 4.51 7.70 4.51C8.27 4.51 8.84 4.60 9.41 4.55C9.97 4.50 10.53 4.32 11.08 4.20C11.64 4.08 12.20 3.91 12.76 3.86C13.33 3.81 13.90 3.87 14.47 3.88C15.04 3.88 15.61 3.86 16.17 3.89C16.74 3.92 17.30 3.97 17.87 4.07C18.43 4.17 18.98 4.43 19.54 4.50C20.11 4.57 20.68 4.52 21.25 4.49C21.82 4.45 22.38 4.33 22.95 4.29C23.52 4.25 24.09 4.30 24.65 4.25C25.21 4.20 25.77 4.06 26.34 4.00C26.91 3.94 27.54 3.83 28.05 3.91C28.56 3.98 29.10 4.08 29.40 4.43C29.70 4.78 29.67 5.47 29.84 6.00C30.01 6.53 30.34 7.05 30.43 7.59C30.52 8.13 30.38 8.69 30.38 9.26C30.38 9.82 30.40 10.40 30.42 10.96C30.44 11.52 30.50 12.06 30.52 12.63C30.54 13.19 30.51 13.76 30.54 14.32C30.57 14.89 30.74 15.45 30.70 16.00C30.66 16.56 30.45 17.10 30.31 17.63C30.18 18.16 30.23 18.86 29.91 19.20C29.60 19.53 28.94 19.52 28.41 19.65C27.89 19.78 27.30 19.90 26.74 19.99C26.18 20.08 25.61 20.13 25.05 20.17C24.48 20.21 23.91 20.28 23.35 20.24C22.78 20.20 22.22 20.01 21.66 19.93C21.10 19.84 20.53 19.76 19.97 19.74C19.40 19.73 18.83 19.84 18.26 19.84C17.69 19.84 17.13 19.75 16.56 19.76C16.00 19.77 15.44 19.83 14.87 19.91C14.31 19.98 13.76 20.17 13.20 20.20C12.63 20.22 12.05 20.09 11.48 20.07C10.91 20.05 10.35 20.07 9.79 20.07C9.23 20.08 8.66 20.13 8.11 20.09C7.55 20.05 6.92 20.00 6.44 19.84C5.96 19.69 5.53 19.52 5.20 19.15C4.86 18.78 4.60 18.15 4.42 17.61C4.24 17.07 4.11 16.48 4.12 15.91C4.13 15.35 4.42 14.79 4.50 14.23C4.57 13.66 4.57 13.09 4.58 12.52C4.59 11.96 4.63 11.38 4.58 10.82C4.53 10.26 4.37 9.71 4.27 9.15C4.17 8.59 3.94 8.03 3.97 7.47C4.00 6.90 4.18 6.21 4.45 5.77C4.73 5.33 5.19 5.06 5.62 4.85C6.04 4.64 6.76 4.57 6.98 4.51" />
                <path className="p2" d="M6.23 4.86C6.51 4.86 7.37 4.88 7.93 4.83C8.50 4.78 9.05 4.62 9.61 4.55C10.18 4.48 10.75 4.49 11.31 4.42C11.87 4.36 12.43 4.27 12.99 4.16C13.56 4.05 14.12 3.77 14.69 3.75C15.26 3.74 15.83 3.96 16.39 4.07C16.96 4.17 17.51 4.33 18.08 4.39C18.64 4.45 19.21 4.35 19.78 4.40C20.34 4.46 20.90 4.68 21.47 4.74C22.04 4.79 22.61 4.81 23.18 4.74C23.74 4.67 24.30 4.40 24.86 4.30C25.43 4.20 25.99 4.18 26.56 4.15C27.13 4.12 27.74 4.05 28.27 4.10C28.81 4.15 29.45 4.10 29.77 4.43C30.10 4.77 30.12 5.55 30.24 6.11C30.36 6.66 30.49 7.22 30.51 7.77C30.54 8.32 30.39 8.85 30.39 9.41C30.40 9.96 30.52 10.55 30.56 11.11C30.60 11.68 30.57 12.23 30.61 12.79C30.65 13.35 30.69 13.91 30.80 14.48C30.92 15.04 31.29 15.61 31.28 16.17C31.27 16.73 30.92 17.32 30.72 17.83C30.52 18.35 30.42 18.99 30.07 19.29C29.72 19.59 29.13 19.54 28.61 19.64C28.08 19.74 27.49 19.80 26.93 19.89C26.37 19.97 25.81 20.06 25.25 20.16C24.69 20.25 24.13 20.42 23.57 20.47C23.00 20.52 22.42 20.51 21.86 20.47C21.29 20.42 20.73 20.32 20.17 20.22C19.61 20.12 19.05 19.95 18.49 19.88C17.92 19.80 17.35 19.79 16.78 19.78C16.21 19.78 15.65 19.81 15.08 19.83C14.51 19.85 13.94 19.81 13.38 19.91C12.82 20.02 12.28 20.31 11.72 20.44C11.16 20.58 10.58 20.74 10.01 20.72C9.44 20.69 8.89 20.39 8.32 20.30C7.75 20.21 7.08 20.34 6.60 20.17C6.12 20.00 5.69 19.72 5.45 19.29C5.21 18.86 5.30 18.15 5.16 17.61C5.02 17.07 4.70 16.59 4.60 16.05C4.50 15.51 4.56 14.93 4.56 14.37C4.57 13.81 4.63 13.24 4.62 12.68C4.61 12.12 4.58 11.57 4.51 11.01C4.44 10.46 4.24 9.89 4.21 9.33C4.18 8.77 4.20 8.18 4.34 7.65C4.48 7.12 4.80 6.56 5.07 6.15C5.33 5.73 5.56 5.39 5.92 5.17C6.28 4.95 7.01 4.87 7.23 4.81" />
                <path className="" d="M10.65 20.21C10.56 20.48 10.35 21.31 10.15 21.84C9.95 22.37 9.62 22.85 9.46 23.41C9.29 23.97 9.00 25.11 9.14 25.21C9.27 25.31 9.88 24.39 10.28 24.00C10.67 23.60 11.11 23.24 11.52 22.84C11.92 22.44 12.30 22.02 12.69 21.61C13.09 21.20 13.65 20.63 13.88 20.40C14.12 20.16 14.07 20.24 14.11 20.21" />
                <path className="p2" d="M10.95 20.40C10.88 20.67 10.68 21.50 10.52 22.04C10.36 22.58 10.12 23.14 9.97 23.65C9.81 24.16 9.49 25.01 9.59 25.11C9.69 25.21 10.18 24.56 10.57 24.24C10.97 23.93 11.53 23.59 11.95 23.22C12.38 22.84 12.74 22.41 13.12 21.99C13.51 21.56 14.02 20.94 14.24 20.69C14.46 20.44 14.40 20.51 14.44 20.48" />
                <path className="" d="M13.45 9.45C13.48 9.18 13.39 8.22 13.63 7.81C13.88 7.39 14.44 7.04 14.91 6.96C15.38 6.88 16.01 7.08 16.47 7.33C16.94 7.58 17.51 7.96 17.69 8.44C17.88 8.93 17.83 9.77 17.58 10.24C17.33 10.72 16.57 10.89 16.19 11.31C15.80 11.72 15.46 12.39 15.27 12.73C15.08 13.07 15.10 13.24 15.06 13.34" />
                <path className="p2" d="M13.52 9.58C13.53 9.27 13.27 8.16 13.53 7.73C13.80 7.30 14.59 7.06 15.12 7.02C15.64 6.99 16.22 7.26 16.67 7.53C17.12 7.80 17.67 8.17 17.82 8.64C17.96 9.10 17.77 9.82 17.53 10.29C17.28 10.75 16.69 10.99 16.35 11.43C16.02 11.86 15.69 12.56 15.54 12.91C15.39 13.27 15.46 13.46 15.44 13.57" />
                <path className="" d="M13.62 16.18C13.83 16.37 14.43 17.21 14.87 17.34C15.32 17.47 15.91 17.16 16.28 16.96C16.65 16.76 16.97 16.27 17.11 16.13" />
                <path className="p2" d="M13.62 16.59C13.86 16.77 14.61 17.60 15.06 17.65C15.52 17.69 16.01 17.15 16.35 16.87C16.68 16.60 16.96 16.14 17.08 16.00" />
                <path className="acc" d="M30.83 0.14C30.65 0.36 30.03 1.00 29.76 1.47C29.48 1.94 29.17 2.52 29.17 2.97C29.16 3.43 29.43 3.98 29.73 4.21C30.02 4.45 30.59 4.54 30.93 4.37C31.28 4.20 31.73 3.66 31.82 3.19C31.91 2.71 31.63 2.04 31.49 1.53C31.36 1.03 31.10 0.38 31.02 0.15" />
                <path className="acc p2" d="M31.23 0.45C31.02 0.65 30.36 1.20 30.00 1.64C29.63 2.08 29.08 2.60 29.03 3.11C28.99 3.61 29.35 4.41 29.71 4.67C30.08 4.93 30.85 4.88 31.23 4.66C31.61 4.44 31.93 3.82 31.98 3.34C32.03 2.85 31.70 2.23 31.52 1.75C31.34 1.26 31.00 0.67 30.90 0.45" />
              </svg>
            ) : HINT_V === 'c' ? (
              <svg className="chmark chman" viewBox="0 4 34 24" aria-hidden="true">
                <path className="" d="M13.38 9.32C13.66 9.27 14.49 9.07 15.05 8.99C15.61 8.91 16.19 8.90 16.76 8.84C17.32 8.79 17.90 8.79 18.45 8.66C19.01 8.54 19.53 8.25 20.07 8.09C20.62 7.92 21.17 7.79 21.72 7.67C22.28 7.56 22.84 7.51 23.40 7.39C23.96 7.27 24.50 7.02 25.06 6.96C25.63 6.91 26.29 6.88 26.78 7.04C27.28 7.19 27.76 7.67 28.03 7.88C28.31 8.10 28.36 8.27 28.43 8.34" />
                <path className="p2" d="M13.64 9.67C13.92 9.62 14.76 9.46 15.31 9.34C15.86 9.22 16.42 9.13 16.97 8.95C17.51 8.78 18.02 8.43 18.57 8.28C19.11 8.13 19.69 8.10 20.25 8.05C20.82 8.00 21.41 8.08 21.98 8.00C22.54 7.92 23.07 7.66 23.63 7.58C24.18 7.49 24.77 7.51 25.32 7.50C25.88 7.48 26.44 7.45 26.95 7.50C27.46 7.56 28.06 7.70 28.39 7.82C28.72 7.95 28.84 8.20 28.93 8.27" />
                <path className="" d="M12.99 12.34C13.27 12.28 14.09 12.04 14.65 11.95C15.21 11.86 15.78 11.82 16.35 11.80C16.92 11.78 17.51 11.89 18.07 11.82C18.64 11.76 19.18 11.54 19.73 11.40C20.28 11.26 20.83 11.10 21.38 11.00C21.94 10.90 22.51 10.89 23.07 10.77C23.63 10.66 24.17 10.41 24.72 10.31C25.27 10.20 25.85 10.24 26.38 10.13C26.92 10.03 27.59 9.85 27.94 9.67C28.29 9.50 28.39 9.18 28.48 9.08" />
                <path className="p2" d="M13.23 12.59C13.51 12.58 14.37 12.58 14.94 12.51C15.50 12.45 16.06 12.35 16.61 12.21C17.16 12.08 17.70 11.85 18.25 11.72C18.80 11.58 19.37 11.52 19.92 11.41C20.48 11.31 21.04 11.20 21.59 11.07C22.14 10.94 22.68 10.68 23.24 10.61C23.80 10.55 24.39 10.68 24.97 10.69C25.55 10.70 26.20 10.84 26.73 10.69C27.25 10.53 27.78 10.00 28.11 9.75C28.44 9.51 28.60 9.32 28.69 9.23" />
                <path className="" d="M28.65 8.21C28.60 8.34 28.40 8.86 28.35 8.99" />
                <path className="p2" d="M28.87 8.37C28.85 8.51 28.77 9.06 28.75 9.19" />
                <path className="" d="M13.23 9.30C12.94 9.27 12.07 9.25 11.51 9.15C10.96 9.05 10.44 8.72 9.90 8.69C9.35 8.66 8.79 8.89 8.24 8.99C7.69 9.09 7.06 9.02 6.61 9.27C6.15 9.52 5.82 10.02 5.52 10.49C5.22 10.96 4.87 11.53 4.81 12.09C4.76 12.64 5.10 13.24 5.17 13.81C5.25 14.38 5.12 14.97 5.27 15.50C5.42 16.03 5.79 16.52 6.07 16.99C6.35 17.46 6.56 17.94 6.93 18.32C7.31 18.69 7.82 19.00 8.32 19.24C8.82 19.47 9.39 19.71 9.94 19.72C10.50 19.74 11.17 19.56 11.66 19.35C12.15 19.13 12.61 18.84 12.89 18.42C13.17 17.99 13.32 17.35 13.33 16.80C13.35 16.25 13.04 15.69 12.99 15.13C12.94 14.57 13.03 13.88 13.05 13.42C13.06 12.96 13.06 12.56 13.07 12.39" />
                <path className="p2" d="M13.43 9.51C13.15 9.47 12.29 9.36 11.74 9.29C11.18 9.23 10.66 9.15 10.11 9.11C9.56 9.06 9.01 9.02 8.44 9.04C7.87 9.06 7.12 8.95 6.70 9.23C6.27 9.52 6.17 10.23 5.88 10.73C5.60 11.23 5.07 11.69 4.97 12.23C4.86 12.78 5.11 13.42 5.23 13.99C5.35 14.55 5.49 15.09 5.67 15.61C5.86 16.13 6.10 16.64 6.34 17.13C6.57 17.62 6.71 18.20 7.08 18.56C7.45 18.92 8.07 19.07 8.58 19.28C9.10 19.48 9.61 19.69 10.17 19.76C10.73 19.84 11.45 19.89 11.96 19.70C12.46 19.51 12.96 19.11 13.21 18.65C13.46 18.19 13.41 17.51 13.44 16.94C13.47 16.38 13.42 15.84 13.38 15.28C13.34 14.72 13.27 14.04 13.21 13.59C13.15 13.14 13.06 12.75 13.03 12.58" />
                <path className="" d="M13.33 11.32C13.58 11.45 14.41 11.79 14.82 12.08C15.24 12.37 15.59 12.73 15.80 13.06C16.01 13.38 16.03 13.87 16.07 14.03" />
                <path className="p2" d="M13.59 11.34C13.87 11.43 14.82 11.58 15.26 11.87C15.71 12.15 16.09 12.69 16.25 13.08C16.42 13.46 16.26 14.01 16.27 14.19" />
                <path className="" d="M13.19 15.22C13.44 15.33 14.34 15.58 14.71 15.90C15.07 16.21 15.24 16.84 15.36 17.13C15.49 17.41 15.45 17.54 15.46 17.62" />
                <path className="p2" d="M13.43 15.34C13.69 15.45 14.63 15.66 14.98 15.99C15.33 16.31 15.44 17.00 15.54 17.30C15.64 17.60 15.57 17.71 15.57 17.79" />
                <path className="" d="M6.96 19.65C7.17 19.85 7.77 20.54 8.24 20.81C8.70 21.08 9.20 21.28 9.73 21.30C10.26 21.31 11.05 20.98 11.40 20.88C11.75 20.78 11.76 20.73 11.83 20.71" />
                <path className="p2" d="M7.18 19.81C7.39 20.00 8.01 20.71 8.47 20.94C8.94 21.17 9.45 21.23 9.96 21.18C10.46 21.13 11.17 20.76 11.50 20.65C11.83 20.54 11.87 20.53 11.94 20.51" />
                <path className="" d="M3.79 9.36C3.76 9.64 3.71 10.50 3.63 11.06C3.54 11.62 3.35 12.17 3.29 12.73C3.23 13.29 3.18 13.86 3.24 14.42C3.31 14.98 3.60 15.53 3.68 16.09C3.76 16.65 3.72 17.50 3.73 17.79" />
                <path className="p2" d="M3.99 9.52C3.95 9.80 3.77 10.63 3.75 11.20C3.72 11.77 3.85 12.37 3.83 12.93C3.82 13.49 3.67 14.02 3.66 14.58C3.64 15.13 3.67 15.71 3.72 16.27C3.77 16.83 3.92 17.67 3.96 17.95" />
                <path className="" d="M5.38 9.56C5.34 9.84 5.18 10.68 5.15 11.25C5.11 11.82 5.20 12.40 5.18 12.97C5.17 13.53 5.06 14.08 5.06 14.64C5.05 15.20 5.12 15.77 5.16 16.33C5.21 16.89 5.30 17.71 5.33 17.99" />
                <path className="p2" d="M6.06 9.80C6.00 10.08 5.83 10.91 5.71 11.46C5.59 12.02 5.43 12.57 5.34 13.12C5.25 13.68 5.21 14.24 5.19 14.80C5.16 15.36 5.18 15.94 5.17 16.50C5.17 17.07 5.17 17.90 5.17 18.18" />
              </svg>
            ) : (
              <svg className="chmark chbulb" viewBox="0 0 26 28" aria-hidden="true">
                <path className="" d="M9.44 15.84C9.24 15.65 8.56 15.12 8.21 14.69C7.86 14.26 7.62 13.76 7.35 13.27C7.08 12.77 6.70 12.27 6.58 11.73C6.45 11.20 6.57 10.61 6.59 10.07C6.61 9.53 6.58 9.02 6.70 8.49C6.82 7.96 7.06 7.40 7.32 6.91C7.59 6.42 7.90 5.92 8.29 5.53C8.68 5.15 9.21 4.91 9.67 4.60C10.14 4.29 10.56 3.87 11.06 3.67C11.56 3.46 12.12 3.41 12.67 3.36C13.22 3.32 13.82 3.31 14.37 3.41C14.92 3.52 15.49 3.73 15.98 4.00C16.48 4.26 16.98 4.60 17.35 5.02C17.72 5.44 17.89 6.05 18.19 6.52C18.49 6.99 18.95 7.35 19.17 7.84C19.40 8.33 19.48 8.90 19.53 9.45C19.59 10.00 19.55 10.59 19.49 11.15C19.42 11.72 19.32 12.30 19.13 12.84C18.94 13.37 18.70 13.94 18.34 14.37C17.98 14.81 17.28 15.20 16.98 15.44C16.68 15.68 16.61 15.74 16.53 15.80" />
                <path className="p2" d="M9.61 16.06C9.38 15.89 8.62 15.43 8.22 15.02C7.82 14.61 7.44 14.12 7.21 13.60C6.98 13.07 6.83 12.45 6.83 11.89C6.83 11.33 7.18 10.77 7.22 10.23C7.26 9.70 7.01 9.20 7.08 8.67C7.15 8.15 7.36 7.59 7.62 7.11C7.87 6.63 8.28 6.24 8.62 5.79C8.96 5.34 9.24 4.80 9.67 4.42C10.10 4.04 10.65 3.62 11.19 3.50C11.73 3.38 12.33 3.69 12.90 3.71C13.46 3.73 14.04 3.50 14.58 3.60C15.12 3.69 15.68 3.97 16.14 4.27C16.60 4.58 16.95 5.04 17.34 5.43C17.73 5.82 18.11 6.20 18.49 6.62C18.87 7.03 19.39 7.43 19.61 7.93C19.84 8.43 19.81 9.04 19.84 9.61C19.87 10.17 19.87 10.76 19.78 11.32C19.69 11.89 19.54 12.46 19.32 12.99C19.11 13.51 18.84 14.05 18.47 14.47C18.10 14.89 17.38 15.25 17.09 15.49C16.79 15.73 16.76 15.83 16.70 15.90" />
                <path className="" d="M9.99 16.21C10.03 16.49 10.20 17.56 10.24 17.89C10.29 18.23 10.27 18.15 10.27 18.20" />
                <path className="p2" d="M10.17 16.37C10.21 16.66 10.36 17.73 10.42 18.06C10.47 18.39 10.50 18.31 10.51 18.36" />
                <path className="" d="M15.73 16.18C15.70 16.46 15.59 17.54 15.57 17.88C15.55 18.21 15.61 18.14 15.62 18.19" />
                <path className="p2" d="M16.29 16.38C16.27 16.66 16.18 17.74 16.15 18.07C16.12 18.41 16.11 18.33 16.11 18.38" />
                <path className="" d="M9.20 18.47C9.49 18.47 10.34 18.50 10.90 18.50C11.47 18.50 12.04 18.51 12.60 18.46C13.17 18.41 13.73 18.24 14.30 18.18C14.86 18.12 15.58 18.10 15.99 18.09C16.41 18.07 16.66 18.09 16.80 18.08" />
                <path className="p2" d="M9.43 18.80C9.71 18.77 10.56 18.70 11.12 18.62C11.69 18.55 12.25 18.40 12.82 18.34C13.38 18.27 13.95 18.22 14.51 18.21C15.08 18.20 15.80 18.31 16.22 18.30C16.63 18.30 16.88 18.22 17.02 18.20" />
                <path className="" d="M9.90 20.62C10.18 20.62 11.04 20.64 11.60 20.63C12.17 20.63 12.73 20.60 13.30 20.59C13.87 20.59 14.54 20.62 15.00 20.60C15.47 20.57 15.92 20.47 16.10 20.44" />
                <path className="p2" d="M10.12 20.62C10.40 20.61 11.25 20.56 11.81 20.54C12.38 20.52 12.95 20.49 13.51 20.53C14.08 20.56 14.75 20.72 15.22 20.77C15.69 20.82 16.14 20.82 16.33 20.83" />
                <path className="" d="M10.42 11.98C10.59 11.75 11.11 10.75 11.46 10.57C11.81 10.38 12.20 10.67 12.53 10.87C12.86 11.06 13.22 11.87 13.44 11.73C13.65 11.59 13.60 10.07 13.80 10.03C14.00 9.99 14.45 11.17 14.65 11.48C14.84 11.79 14.91 11.83 14.96 11.90" />
                <path className="p2" d="M11.09 12.44C11.20 12.17 11.48 11.10 11.76 10.86C12.04 10.62 12.46 10.88 12.75 11.02C13.05 11.16 13.31 11.85 13.52 11.70C13.73 11.54 13.73 10.16 14.01 10.11C14.29 10.06 14.96 11.10 15.21 11.39C15.46 11.68 15.45 11.76 15.50 11.83" />
                <path className="acc" d="M20.27 4.72C20.44 4.48 20.92 3.59 21.25 3.29C21.59 3.00 22.03 2.90 22.28 2.96C22.53 3.02 22.68 3.54 22.76 3.66" />
                <path className="acc p2" d="M20.69 5.01C20.86 4.79 21.42 3.95 21.71 3.70C21.99 3.45 22.23 3.46 22.41 3.51C22.59 3.55 22.72 3.88 22.78 3.96" />
              </svg>
            )}
            <span className="chl">
              {t('hintLabel')}
              {HINT_V === 'c' ? (
                <svg className="chul" viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2.01 3.60C3.01 3.43 5.99 2.64 7.99 2.56C9.98 2.49 12.00 3.17 14.00 3.15C16.00 3.13 17.99 2.47 19.99 2.46C21.99 2.45 24.00 3.14 26.00 3.09C28.01 3.04 29.99 2.22 31.99 2.15C33.99 2.09 35.98 2.63 37.98 2.68C39.98 2.73 42.00 2.36 43.99 2.46C45.99 2.56 47.97 3.14 49.97 3.27C51.97 3.40 53.97 3.21 55.97 3.24C57.97 3.28 59.97 3.46 61.97 3.49C63.97 3.51 65.97 3.44 67.97 3.40C69.97 3.37 71.96 3.27 73.96 3.28C75.96 3.30 77.97 3.54 79.97 3.50C81.97 3.45 83.96 3.10 85.96 3.04C87.96 2.98 89.97 3.24 91.96 3.13C93.96 3.01 96.95 2.50 97.95 2.37" vectorEffect="non-scaling-stroke" />
              <path className="p2" d="M2.22 3.48C3.22 3.46 6.22 3.41 8.22 3.35C10.22 3.29 12.22 3.26 14.22 3.13C16.22 3.00 18.21 2.62 20.21 2.56C22.20 2.49 24.21 2.78 26.21 2.73C28.21 2.68 30.21 2.21 32.21 2.24C34.21 2.28 36.20 2.90 38.20 2.95C40.20 3.00 42.22 2.43 44.22 2.52C46.22 2.61 48.19 3.38 50.19 3.48C52.18 3.59 54.21 3.04 56.20 3.17C58.20 3.29 60.18 4.20 62.17 4.26C64.17 4.32 66.18 3.60 68.19 3.54C70.19 3.49 72.20 4.02 74.19 3.94C76.19 3.86 78.18 3.12 80.17 3.05C82.17 2.98 84.19 3.57 86.19 3.53C88.19 3.48 90.17 2.89 92.17 2.79C94.17 2.69 97.18 2.90 98.18 2.92" vectorEffect="non-scaling-stroke" />
                </svg>
              ) : null}
            </span>
            <div className="chh" dir="ltr" dangerouslySetInnerHTML={{ __html: c.hint }} />
          </div>
        ) : null}
        {open && (
          <div className="ans-body">
            <div className="dpage" style={{ marginBottom: 2 }}>
              {t('answerLabel')}
            </div>
            {c.answer.trim() ? <div className="chq" dir="ltr" dangerouslySetInnerHTML={{ __html: c.answer }} /> : null}
            {c.answerFiles.map((b, i) => codeBox(b, null, k + ':a' + i))}
          </div>
        )}
      </div>
    )
  }

  const practiceBody = (slugs: string[]) => {
    const list = slugs.map((s) => docs?.pages[s]).filter((p): p is DocPage => !!p && p.challenges.length > 0)
    return (
      <div className="assign">
        {list.map((p) => (
          <div className="chgroup" key={p.url}>
            <div>
              <div className="dpage" dir="ltr">
                {p.title}
              </div>
              <div className="chlist">{p.challenges.map((c) => docCard(c, p.url))}</div>
            </div>
            <a className="src-link" href={p.url} target="_blank" rel="noopener noreferrer">
              {t('docsCredit')}
            </a>
          </div>
        ))}
      </div>
    )
  }

  const watchEp = watch !== null ? loc(episodes.find((x) => x.episode === watch) as Episode) : null

  useEffect(() => {
    if (watch === null) return
    const prev = document.activeElement as HTMLElement | null
    const id = requestAnimationFrame(() => playerX.current?.focus())
    document.documentElement.style.overflow = 'hidden'
    return () => {
      cancelAnimationFrame(id)
      document.documentElement.style.overflow = ''
      prev?.focus?.()
    }
  }, [watch])

  const watchIdx = watch !== null ? episodes.findIndex((x) => x.episode === watch) : -1
  const prevEp = watchIdx > 0 ? episodes[watchIdx - 1] : null
  const nextEp = watchIdx >= 0 && watchIdx < episodes.length - 1 ? episodes[watchIdx + 1] : null
  nextRef.current = () => {
    if (watch !== null) setDone((d) => (d.has(watch) ? d : new Set(d).add(watch)))
    if (autoNext && nextEp) setWatch(nextEp.episode)
  }
  useEffect(() => {
    localStorage.setItem('react-roadmap:autonext', autoNext ? '1' : '0')
  }, [autoNext])
  const open = watch !== null
  useEffect(() => {
    if (!open || !ytHost.current) return
    const host = ytHost.current
    const start = episodes.find((x) => x.episode === watch)?.videoId || ''
    ytVid.current = start
    let dead = false
    const w = window as any
    const fallback = () => {
      host.innerHTML = ''
      const f = document.createElement('iframe')
      f.src = `https://www.youtube-nocookie.com/embed/${ytVid.current}?autoplay=1&rel=0&modestbranding=1&playsinline=1`
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'
      f.allowFullscreen = true
      f.title = 'Video'
      host.appendChild(f)
    }
    const make = () => {
      if (dead) return
      const el = document.createElement('div')
      host.innerHTML = ''
      host.appendChild(el)
      ytRef.current = new w.YT.Player(el, {
        host: 'https://www.youtube-nocookie.com',
        videoId: start,
        playerVars: { autoplay: 1, rel: 0, modestbranding: 1, playsinline: 1 },
        events: { onStateChange: (e: any) => { if (e.data === 0) nextRef.current() } },
      })
    }
    if (w.YT && w.YT.Player) make()
    else {
      const prevCb = w.onYouTubeIframeAPIReady
      w.onYouTubeIframeAPIReady = () => { prevCb?.(); make() }
      if (!document.getElementById('yt-api')) {
        const sc = document.createElement('script')
        sc.id = 'yt-api'
        sc.src = 'https://www.youtube.com/iframe_api'
        sc.onerror = fallback
        document.head.appendChild(sc)
      }
    }
    return () => {
      dead = true
      try { ytRef.current?.destroy?.() } catch { /* ignore */ }
      ytRef.current = null
      host.innerHTML = ''
    }
  }, [open])
  useEffect(() => {
    if (watch === null) return
    const id = episodes.find((x) => x.episode === watch)?.videoId || ''
    if (id && id !== ytVid.current) {
      ytVid.current = id
      if (ytRef.current?.loadVideoById) ytRef.current.loadVideoById(id)
      else { const f = ytHost.current?.querySelector('iframe'); if (f) f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1` }
    }
    const el = listRef.current?.querySelector<HTMLElement>('.pl-item.now')
    if (el && listRef.current) {
      const l = listRef.current
      l.scrollTo({ top: el.offsetTop - l.clientHeight / 2 + el.offsetHeight / 2, behavior: 'smooth' })
    }
  }, [watch])

  return (
    <>
      <div className="app">
        <aside className="side">
          <div className="brand">
            <span className="mark">&lt;R&gt;</span>
            <span className="bt">
              React Roadmap<small>{t('tagline', { n: total })}</small>
            </span>
          </div>
          <div className="micro">
            <span>{t('sections', { n: sections.length })}</span>
            <button className="nav-toggle" aria-label={mini ? t('expand') : t('collapse')} onClick={() => setMini(!mini)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect className="tg-fill" x="3" y="4" width="7" height="16" rx="2" fill="currentColor" fillOpacity=".16" stroke="none" />
                <rect x="3" y="4" width="18" height="16" rx="3.5" />
                <path d="M10 4v16" />
                <path className="tg-arrow" d="m17.5 8.5-3.5 3.5 3.5 3.5" />
              </svg>
            </button>
          </div>
          {rail('side')}
          <div className="side-sw">
            <LangChip lang={lang} onChange={setLang} label={t('langLabel')} />
            <ThemeChip dark={dark} onToggle={() => setDark(!dark)} label={t('toggleTheme')} text={dark ? t('dark') : t('light')} />
          </div>
          <div className="side-card">
            <div className="sc-top">
              <span>{t('courseProgress')}</span>
              <b className="ltr">{pct}%</b>
            </div>
            <div className="sc-num ltr">
              <em>{totalDone}</em>
              <i>/ {total}</i>
            </div>
            <div className="tally ltr" aria-hidden="true">
              {sections.map((sec, si) => (
                <span className="tg" key={si} style={{ flex: sec.episodeRange[1] - sec.episodeRange[0] + 1 }}>
                  {episodes
                    .filter((e) => e.episode >= sec.episodeRange[0] && e.episode <= sec.episodeRange[1])
                    .map((e) => (
                      <u key={e.episode} className={done.has(e.episode) ? 'on' : ''} />
                    ))}
                </span>
              ))}
            </div>
            <small>{t('lessonsOf', { done: totalDone, total })}</small>
          </div>
        </aside>

        <div className="mob-top">
        <header className="mob-nav">
          <button className="icon-btn" aria-label={t('openMenu')} onClick={() => setSheet(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h10" />
            </svg>
          </button>
          <div className="brand">
            <span className="mark" style={{ width: 22, height: 22, fontSize: 11 }}>
              &lt;R&gt;
            </span>{' '}
            React Roadmap
          </div>
          <div className="mob-r">
            <LangChip lang={lang} onChange={setLang} label={t('langLabel')} cls="m" />
            <ThemeChip dark={dark} onToggle={() => setDark(!dark)} label={t('toggleTheme')} text={dark ? t('dark') : t('light')} cls="m" />
          </div>
        </header>
        <div className="mob-progress">
          <i style={{ width: `${pct}%` }} />
        </div>
        </div>

        <main className="main">
          <div className="top">
            <div className="crumb">{t('roadmapSec', { n: sec + 1 })}</div>

          </div>

          <div className="counter">
            {t('counter', { n: sec + 1, d: doneHere, t: eps.length })}
          </div>
          <div className="sec-head">
            <div className="txt">
              <h1>
                <span className="sq" />
                <Bidi text={secName(sec)} />
              </h1>
              <p className="sub">
                {sections[sec].episodeRange[0] === sections[sec].episodeRange[1] ? t('lessonOneRange', { a: sections[sec].episodeRange[0] }) : t('lessonsRange', { a: sections[sec].episodeRange[0], b: sections[sec].episodeRange[1] })} <Bidi text={secIntro(sec)} />
              </p>
              <div className="meta-line">
                <span>
                  <b>{eps.length}</b> {eps.length === 1 ? t('lessonOne') : t('lessons')}
                </span>
                <span>
                  <b className="ltr">{fmtTotal(totalDur)}</b> {t('total')}
                </span>
                <span>
                  <b>{doneHere}</b> {t('completed')}
                </span>
              </div>
            </div>
            <svg className="illus" viewBox="0 0 120 96" aria-hidden="true">
              <path className="ln" d="M60 22v14M60 36c0 10-26 8-26 20M60 36v24M60 36c0 10 26 8 26 20" />
              <rect className="nd" x="46" y="6" width="28" height="16" rx="5" />
              <rect className="nd ol" x="12" y="56" width="26" height="15" rx="5" />
              <rect className="nd" x="47" y="60" width="26" height="15" rx="5" />
              <rect className="nd" x="82" y="56" width="26" height="15" rx="5" />
              <circle className="ndp pulse" cx="60" cy="14" r="3" />
              <circle className="ndp pulse" cx="25" cy="63.5" r="2.4" style={{ animationDelay: '.6s' }} />
              <circle className="ndp pulse" cx="95" cy="63.5" r="2.4" style={{ animationDelay: '1.2s' }} />
            </svg>
          </div>

          <div className="path" id="path">
            {eps.map((e) => {
                            const isDone = done.has(e.episode)
              const isCur = e.episode === current
              const isOpen = shown === e.episode
              const lcode = LESSON_CODE[String(e.episode)]
              const agroup = ASSIGN.find((g) => g.to === e.episode)
              const status = isDone ? (
                <span className="status done">
                  <i />
                  {t('statusDone')}
                </span>
              ) : isCur ? (
                <span className="status cur">
                  <i />
                  {t('statusCur')}
                </span>
              ) : null
              const accs: { id: string; label: string; body: React.ReactNode }[] = [
                {
                  id: 'topics',
                  label: t('topics'),
                  body: (
                    <ul>
                      {e.topics.map((t) => (
                        <li key={t.title}>
                          <b><Bidi text={t.title} />.</b> <Bidi text={t.detail} />
                        </li>
                      ))}
                    </ul>
                  ),
                },
              ]
              if (docs) {
                const slugs = docs.episodes[String(e.episode)] || []
                const dlist = slugs.map((s) => docs.pages[s]).filter(Boolean) as DocPage[]
                const chN = dlist.reduce((a, p) => a + p.challenges.length, 0)
                accs.push({
                  id: 'docs',
                  label: t('docsTab'),
                  body: (
                    <div className="docs">
                      {dlist.map((p) => (
                        <a className="dlink" key={p.url} href={p.url} target="_blank" rel="noopener noreferrer">
                          <span className="dt" dir="ltr">
                            {p.title}
                          </span>
                          <span className="dm">
                            <span dir="ltr">{p.chapter}</span> · {p.challenges.length === 1 ? t('docsChOne') : t('docsCh', { n: p.challenges.length })}
                          </span>
                        </a>
                      ))}
                      {!dlist.length && <p className="dnote">{t('docsNone')}</p>}
                      <a className="src-link" href={DOCS_HOME} target="_blank" rel="noopener noreferrer">
                        {t('docsCredit')}
                      </a>
                    </div>
                  ),
                })
                if (chN > 0)
                  accs.push({
                    id: 'practice',
                    label: t('practiceTab') + ' · ' + chN,
                    body: practiceBody(slugs),
                  })
              }
              if (lcode?.length)
                accs.push({
                  id: 'code',
                  label: t('lessonCode'),
                  body: (
                    <>
                      <div className="code-list">{lcode.map((b, i) => codeBox(b, e.episode, e.episode + ':' + i))}</div>
                      <a className="src-link" href={EZ + (lessonSlugs as string[])[e.episode - 1]} target="_blank" rel="noopener noreferrer">{t('source')}</a>
                    </>
                  ),
                })
              if (e.instructorExamples?.length)
                accs.push({
                  id: 'ex',
                  label: t('examples'),
                  body: (
                    <ul>
                      {e.instructorExamples.map((x) => (
                        <li key={x}><Bidi text={x} /></li>
                      ))}
                    </ul>
                  ),
                })
              if (e.projectSteps?.length)
                accs.push({
                  id: 'steps',
                  label: t('steps'),
                  body: (
                    <ol>
                      {e.projectSteps.map((x) => (
                        <li key={x}><Bidi text={x} /></li>
                      ))}
                    </ol>
                  ),
                })
              if (agroup)
                accs.push({
                  id: 'assign',
                  label: t('assignments', { a: agroup.from, b: agroup.to }),
                  body: (
                    <div className="assign">
                      {agroup.tasks.map((tk, ti) => (
                        <div className="task" key={ti}>
                          <div className="task-h"><span className="tn">{String(ti + 1).padStart(2, '0')}</span><span className="tt">{t('assignmentLabel')}</span></div>
                          <ul>
                            {(isAr ? tk.ar : tk.en).map((x, xi) => (
                              <li key={xi}><Bidi text={x} /></li>
                            ))}
                          </ul>
                          {tk.code.map((b, bi) => codeBox(b, e.episode, e.episode + ':a' + ti + ':' + bi))}
                        </div>
                      ))}
                      <a className="src-link" href={EZ + 'assignments/' + agroup.slug} target="_blank" rel="noopener noreferrer">{t('source')}</a>
                    </div>
                  ),
                })
              return (
                <div key={e.episode} style={{ display: 'contents' }}>
                  <div className={'step' + (isOpen ? ' sel' : '') + (isDone ? ' isdone' : '')}>
                    <span className="node">
                      <span className="mask">
                        {isDone ? (
                          <Clover cls="clv-done">
                            <path className="clv-tick" d="M36 51 l10 10 l19 -21" />
                          </Clover>
                        ) : isCur ? (
                          <Clover cls="clv-cur">
                            <circle className="clv-cut" cx="50" cy="50" r="11" />
                          </Clover>
                        ) : (
                          <Clover cls="clv-next" />
                        )}
                      </span>
                    </span>
                    <div
                      className="lrow"
                      aria-current={isOpen ? 'true' : undefined}
                      onClick={() => setOpenEp(isOpen ? -1 : e.episode)}
                      role="button"
                      tabIndex={0}
                      aria-expanded={isOpen}
                      onKeyDown={(ev) => {
                        if (ev.key === 'Enter' || ev.key === ' ') {
                          ev.preventDefault()
                          setOpenEp(isOpen ? -1 : e.episode)
                        }
                      }}
                    >
                      <button
                        className={'chk' + (isDone ? ' on' : '')}
                        aria-label={isDone ? t('unmarkAria', { n: e.episode }) : t('markAria', { n: e.episode })}
                        aria-pressed={isDone}
                        onClick={(ev) => {
                          ev.stopPropagation()
                          toggle(e.episode)
                        }}
                      >
                        <Sparkle />
                      </button>
                      <div className="lmain">
                        <div className="ltitle">
                          <span className="num">{String(e.episode).padStart(2, '0')}</span>
                          <Bidi text={e.title} />
                          {isOpen && <span className="selmark">{t('statusSel')}</span>}
                        </div>
                        <div className="lsum"><Bidi text={oneLine(e.summary)} /></div>
                        <div className="mmeta">
                          <Dur d={e.duration} m />
                          {status}
                        </div>
                      </div>
                      <div className="lright">
                        <Dur d={e.duration} />
                        {status}
                      </div>
                    </div>
                  </div>
                  {isOpen && (
                    <div className="open">
                      <div className="open-clip">
                        <div className="open-grid">
                        <div>
                          <p className="lsum" style={{ whiteSpace: 'normal', margin: '0 0 12px' }}>
                            <Bidi text={e.summary} />
                          </p>

{accs.map((a) => {
                            const k = e.episode + a.id
                            const o = acc[k] ?? (a.id === 'topics' || a.id === 'code')
                            return (
                              <div className="acc" key={a.id}>
                                <div
                                  className="acc-h"
                                  role="button"
                                  tabIndex={0}
                                  aria-expanded={o}
                                  onClick={() => setAcc({ ...acc, [k]: !o })}
                                  onKeyDown={(ev) => {
                                    if (ev.key === 'Enter' || ev.key === ' ') {
                                      ev.preventDefault()
                                      setAcc({ ...acc, [k]: !o })
                                    }
                                  }}
                                >
                                  <span>{a.label}</span>
                                  <span className="pm">{o ? '−' : '+'}</span>
                                </div>
                                {o && <div className="acc-b">{a.body}</div>}
                              </div>
                            )
                          })}
                        </div>
                                              </div>
                      <div className="actions">
                        <button type="button" className="watch" aria-haspopup="dialog" onClick={() => setWatch(e.episode)}>
                          <svg className="ytlogo" viewBox="0 0 28 20" aria-hidden="true">
                            <rect width="28" height="20" rx="5.5" fill="#f00" />
                            <path d="M11 5.8v8.4L18.4 10z" fill="#fff" />
                          </svg>
                          <span className="wtxt">{t('watch')}</span>
                          <span className="wdur">{e.duration}</span>
                        </button>
                        <button className={'check' + (isDone ? ' on' : '')} aria-pressed={isDone} onClick={() => toggle(e.episode)}>
                          <span className="cnode">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                              <path d="m5 12.5 4.5 4.5L19 7.5" />
                            </svg>
                          </span>
                          <span className="ctxt">{isDone ? t('markUndone') : t('markDone')}</span>
                        </button>
                      </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}

            {sec === sections.length - 1 && extraSlugs.length > 0 && (
              <div className="xp">
                <div
                  className="xp-h"
                  role="button"
                  tabIndex={0}
                  aria-expanded={xo}
                  onClick={() => setXo(!xo)}
                  onKeyDown={(ev) => {
                    if (ev.key === 'Enter' || ev.key === ' ') {
                      ev.preventDefault()
                      setXo(!xo)
                    }
                  }}
                >
                  <span className="xp-t">{t('extraTitle')}</span>
                  <span className="xp-c">{t('extraCount', { n: extraTotal })}</span>
                  <span className="pm">{xo ? '−' : '+'}</span>
                </div>
                <p className="xp-sub">{t('extraSub')}</p>
                {xo && (
                  <div className="xp-b">
                    {extraSlugs.map((slug) => {
                      const p = docs?.pages[slug]
                      if (!p) return null
                      const k = 'x:' + slug
                      const o = acc[k] ?? false
                      return (
                        <div className="acc" key={slug}>
                          <div
                            className="acc-h"
                            role="button"
                            tabIndex={0}
                            aria-expanded={o}
                            onClick={() => setAcc({ ...acc, [k]: !o })}
                            onKeyDown={(ev) => {
                              if (ev.key === 'Enter' || ev.key === ' ') {
                                ev.preventDefault()
                                setAcc({ ...acc, [k]: !o })
                              }
                            }}
                          >
                            <span>
                              <span dir="ltr">{p.title}</span> <i className="xp-n">{p.challenges.length}</i>
                            </span>
                            <span className="pm">{o ? '−' : '+'}</span>
                          </div>
                          {o && <div className="acc-b">{practiceBody([slug])}</div>}
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="next">
            {sec > 0 ? (
              <a className="nl" href="#" onClick={(ev) => { ev.preventDefault(); go(sec - 1) }}>
                <svg className="flip" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="m15 18-6-6 6-6" />
                </svg>
                <span>
                  {secName(sec - 1)}
                  <small>{t('prev')}</small>
                </span>
              </a>
            ) : (
              <span />
            )}
            {sec < sections.length - 1 ? (
              <a className="nl" href="#" onClick={(ev) => { ev.preventDefault(); go(sec + 1) }}>
                <span className="nx">
                  {secName(sec + 1)}
                  <small>{t('next')}</small>
                </span>
                <svg className="flip" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            ) : (
              <span />
            )}
          </div>
        </main>
      </div>

      <div className={'sheet-backdrop' + (sheet ? ' open' : '')} onClick={() => setSheet(false)} style={sheet ? { display: 'block' } : undefined} />
      <div className={'sheet' + (sheet ? ' open' : '')} role="dialog" aria-label="Sections">
        <div className="handle" />
        <div className="s-head">
          <div className="brand">
            <span className="mark" style={{ width: 22, height: 22, fontSize: 11 }}>
              &lt;R&gt;
            </span>{' '}
            React Roadmap
          </div>
          <div className="micro" style={{ padding: 0 }}>
            {t('sections', { n: sections.length })}
          </div>
        </div>
        {rail('sheet')}
        <div className="foot">
          <small>{t('courseProgress')}</small>
          <div className="pbar">
            <i style={{ width: `${pct}%` }} />
          </div>
          <small>{t('lessonsOfPct', { done: totalDone, total, pct })}</small>
        </div>
      </div>

      <div className={'code-fs' + (fsCode ? ' open' : '')} role="dialog" aria-label="Code full screen">
        <div className="cf-h">
          <span className="cf-file">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6" />
              <path d="m10 13-2 2 2 2" />
              <path d="m14 17 2-2-2-2" />
            </svg>
            <span className="cf-name">{fsCode?.file}</span>
            <span className="cf-badge">{BADGE[fsCode?.lang ?? ""] ?? "JSX"}</span>
          </span>
          <span className="cf-acts">
            {fsCode && <CopyBtn cls="cf-copy" text={fsCode.raw} />}
            <button className="cf-close" aria-label={t('closeFs')} title={t('closeFs')} onClick={() => setFs(null)}>
              <svg viewBox="0 0 100 100">
                <path className="clv-bg" d={CLOVER} />
                <path className="clv-x" d="M35 35 L65 65 M65 35 L35 65" />
              </svg>
            </button>
          </span>
        </div>
        <div className="cf-body">
          <pre>
            {fsLines.map((l, i) => (
              <span className="l" key={i} dangerouslySetInnerHTML={{ __html: l || ' ' }} />
            ))}
          </pre>
        </div>
        <div className="cf-f">
          <span className="cf-crumb">
            <svg viewBox="0 0 100 100">
              <path d={CLOVER} />
            </svg>
            {fs ? (fs.ep ? t('lessonLine', { n: String(fs.ep).padStart(2, '0'), title: loc(episodes[fs.ep - 1]).title }) : t('docsTab')) : ''}
          </span>
          <span>{t('linesN', { n: fsLines.length })}</span>
        </div>
      </div>

      {watchEp && (
        <div
          className="player"
          role="dialog"
          aria-modal="true"
          aria-label={watchEp.title}
          onClick={() => setWatch(null)}
          onKeyDown={(ev) => {
            if (ev.key !== 'Tab') return
            const f = ev.currentTarget.querySelectorAll<HTMLElement>('button, iframe')
            if (!f.length) return
            const first = f[0]
            const last = f[f.length - 1]
            const active = document.activeElement as HTMLElement | null
            if (ev.shiftKey && (active === first || !ev.currentTarget.contains(active))) {
              last.focus()
              ev.preventDefault()
            } else if (!ev.shiftKey && active === last) {
              first.focus()
              ev.preventDefault()
            }
          }}
        >
          <div className="player-box" onClick={(ev) => ev.stopPropagation()}>
            <button ref={playerX} type="button" className="player-x" aria-label={t('closePlayer')} title={t('closePlayer')} onClick={() => setWatch(null)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
            <div className="pl-main">
              <div className="player-frame" ref={ytHost} />
              <div className="pl-now">
                <div className="pl-now-t">
                  <span className="pl-now-n">{String(watchEp.episode).padStart(2, '0')}</span>
                  <span className="pl-now-title">{watchEp.title}</span>
                </div>
                <div className="pl-ctrl">
                  <button type="button" className="pl-btn" disabled={!prevEp} aria-label={t('prevLesson')} title={t('prevLesson')} onClick={() => prevEp && setWatch(prevEp.episode)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 5v14M19 6v12l-9-6z" /></svg>
                  </button>
                  <button type="button" className="pl-btn" disabled={!nextEp} aria-label={t('nextLesson')} title={t('nextLesson')} onClick={() => nextEp && setWatch(nextEp.episode)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 5v14M5 6v12l9-6z" /></svg>
                  </button>
                  <button type="button" className={'pl-auto' + (autoNext ? ' on' : '')} role="switch" aria-checked={autoNext} onClick={() => setAutoNext(!autoNext)}>
                    <span className="pl-sw" aria-hidden="true" />
                    <span className="l-full">{t('autoNext')}</span><span className="l-short">{t('autoShort')}</span>
                  </button>
                  <button type="button" className={'pl-done' + (done.has(watchEp.episode) ? ' on' : '')} aria-pressed={done.has(watchEp.episode)} onClick={() => toggle(watchEp.episode)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                    <span className="l-full">{done.has(watchEp.episode) ? t('markUndone') : t('markDone')}</span><span className="l-short">{done.has(watchEp.episode) ? t('doneShort') : t('completeShort')}</span>
                  </button>
                </div>
              </div>
            </div>
            <aside className="pl-side" aria-label={t('playlist')}>
              <div className="pl-head">
                <span className="pl-head-t">{t('playlist')}</span>
                <span className="pl-head-c">{watchIdx + 1} / {episodes.length}</span>
              </div>
              <div className="pl-list" ref={listRef}>
                {episodes.map((x, i) => {
                  const ex = loc(x)
                  const si = sections.findIndex((sc) => x.episode >= sc.episodeRange[0] && x.episode <= sc.episodeRange[1])
                  const first = si >= 0 && sections[si].episodeRange[0] === x.episode
                  return (
                    <div key={x.episode}>
                      {first && <div className="pl-sec">{secName(si)}</div>}
                      <button type="button" className={'pl-item' + (x.episode === watch ? ' now' : '') + (done.has(x.episode) ? ' done' : '')} aria-current={x.episode === watch ? 'true' : undefined} onClick={() => setWatch(x.episode)}>
                        <span className="pl-i-n">
                          {x.episode === watch ? (
                            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
                          ) : done.has(x.episode) ? (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                          ) : (
                            String(i + 1).padStart(2, '0')
                          )}
                        </span>
                        <span className="pl-i-t">{ex.title}</span>
                        <span className="pl-i-d">{x.duration}</span>
                      </button>
                    </div>
                  )
                })}
              </div>
            </aside>
          </div>
        </div>
      )}
    </>
  )
}

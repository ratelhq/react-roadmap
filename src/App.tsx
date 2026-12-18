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

// Animated show/hide: the panel stays mounted so it can collapse, and the grid row
// goes 0fr -> 1fr so the height animates without measuring anything in JS.
function Reveal({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <div className={'reveal' + (open ? ' open' : '')}>
      <div className="reveal-in">{children}</div>
    </div>
  )
}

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
  'Moving between pages: why routing, installing React Router, and your first routes, creating pages and linking them with Link, moving the courses into their own page, organizing CSS, highlighting the active link with NavLink, a Not Found page, multiple layouts with Outlet, dynamic routes with the course details page, handling a course that does not exist, and previous/next navigation.',
  'After the render: useEffect, the dependency array, when an effect runs again, and keeping the tab title in step with the page state.',
  'Data from the network: users from a local file, then a fetch request, with the loading, error and empty states and the card layout.',
  'The user session: a login form and its validation, sending the data with POST, the login loading state, showing the logged-in user, keeping the session in localStorage, logging out, and lifting the state to App so the navbar follows it.',
]

type CodeBlk = { file: string; lang: string; code: string }
type Task = { ar: string[]; en: string[]; code: CodeBlk[] }
type AGroup = { slug: string; from: number; to: number; section: number; tasks: Task[] }
type FsCode = { file: string; lang: string; html: string; raw: string; ep: number | null }
const LESSON_CODE = lessonCode as unknown as Record<string, CodeBlk[]>
const ASSIGN = assignmentData as unknown as AGroup[]
const EZ = 'https://elzero.org/courses/reactjs/'
const DOCS_HOME = 'https://react.dev/learn'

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
  const secIntro = (i: number) => (isAr ? arMeta.intros[i] || SECTION_INTRO[i] || '' : SECTION_INTRO[i] || '')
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
        <Reveal open={codeOpen}>
          <div className="ans-body qcode">{c.files.map((b, i) => codeBox(b, null, k + ':q' + i))}</div>
        </Reveal>
        {c.hint ? (
          <div className="chint">
            <span className="chl">
              <svg className="chmark chbulb" viewBox="0 0 17 23" aria-hidden="true">
                <circle cx="8.5" cy="8" r="6.2" />
                <path d="M6.35 13.9v2.3M10.65 13.9v2.3" />
                <path d="M6.1 17.6h4.8M6.45 20h4.1" />
                <path d="M6.5 9.7a2 2 0 0 1 4 0" />
              </svg>
              {t('hintLabel')}
            </span>
            <div className="chh" dir="ltr" dangerouslySetInnerHTML={{ __html: c.hint }} />
          </div>
        ) : null}
        <Reveal open={open}>
          <div className="ans-body">
            <div className="dpage" style={{ marginBottom: 2 }}>
              {t('answerLabel')}
            </div>
            {c.answer.trim() ? <div className="chq" dir="ltr" dangerouslySetInnerHTML={{ __html: c.answer }} /> : null}
            {c.answerFiles.map((b, i) => codeBox(b, null, k + ':a' + i))}
          </div>
        </Reveal>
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

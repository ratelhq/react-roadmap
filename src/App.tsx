import { useEffect, useMemo, useState } from 'react'
import data from './data.json'
import { CLOVER, EP8_CODE } from './clover'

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
]

const CODE: Record<number, { file: string; html: string }> = {
  8: { file: 'App.jsx', html: EP8_CODE },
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

function CopyBtn({ text, cls, label = 'Copy code' }: { text: string; cls: string; label?: string }) {
  const [ok, setOk] = useState(false)
  return (
    <button
      className={cls + (ok ? ' ok' : '')}
      aria-label={ok ? 'Copied' : label}
      title={ok ? 'Copied' : 'Copy'}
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
  const init = useMemo(load, [])
  const [done, setDone] = useState<Set<number>>(new Set(init.done))
  const [sec, setSec] = useState(Math.min(Math.max(init.section, 0), sections.length - 1))
  const [mini, setMini] = useState(init.mini)
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const [sheet, setSheet] = useState(false)
  const [fs, setFs] = useState<number | null>(null)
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
    const q = new URLSearchParams(location.search)
    if (q.get('section')) setSec(Math.min(Math.max(Number(q.get('section')) - 1, 0), sections.length - 1))
    if (q.get('open')) setOpenEp(Number(q.get('open')))
    if (q.get('menu') === 'open') setSheet(true)
    if (q.get('codefs') === 'open') setFs(8)
    if (q.get('nav') === 'mini') setMini(true)
    if (q.get('theme')) setDark(q.get('theme') === 'dark')
  }, [])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFs(null)
        setSheet(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const secEps = (i: number) => episodes.filter((e) => e.episode >= sections[i].episodeRange[0] && e.episode <= sections[i].episodeRange[1])
  const secDone = (i: number) => secEps(i).filter((e) => done.has(e.episode)).length
  const eps = secEps(sec)
  const doneHere = secDone(sec)
  const total = episodes.length
  const totalDone = done.size
  const pct = Math.round((totalDone / total) * 100)
  const current = eps.find((e) => !done.has(e.episode))?.episode ?? null
  const shown = openEp === -1 ? null : openEp !== null && eps.some((e) => e.episode === openEp) ? openEp : current
  const totalDur = eps.reduce((a, e) => a + toSec(e.duration), 0)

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
            title={s.name}
            aria-current={i === sec ? 'page' : undefined}
            onClick={(ev) => {
              ev.preventDefault()
              go(i)
            }}
          >
            <Clover cls="glyph" />
            {variant === 'side' ? (
              <>
                <span className="nm">{s.name}</span>
                <span className="pr">
                  <span className="pc">
                    {d}/{n}
                  </span>
                  <span className="pt">
                    <i style={{ width: `${(d / n) * 100}%` }} />
                  </span>
                </span>
              </>
            ) : (
              <>
                {s.name}
                <span className="ct">
                  {d}/{n}
                </span>
              </>
            )}
          </a>
        )
      })}
    </nav>
  )

  const fsCode = fs ? CODE[fs] : null
  const fsLines = fsCode ? fsCode.html.split('\n') : []

  return (
    <>
      <div className="app">
        <aside className="side">
          <div className="brand">
            <span className="mark">&lt;R&gt;</span>
            <span className="bt">
              React Roadmap<small>Elzero &middot; {total} lessons</small>
            </span>
          </div>
          <div className="micro">
            <span>Sections &middot; {sections.length}</span>
            <button className="nav-toggle" aria-label={mini ? 'Expand sidebar' : 'Collapse sidebar'} onClick={() => setMini(!mini)}>
              <svg className="ic-col" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m14 7-5 5 5 5" />
                <path d="m19 7-5 5 5 5" />
              </svg>
              <svg className="ic-exp" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m10 7 5 5-5 5" />
                <path d="m5 7 5 5-5 5" />
              </svg>
            </button>
          </div>
          {rail('side')}
          <div className="side-card">
            <div className="sc-top">
              <span>Course progress</span>
              <b>{pct}%</b>
            </div>
            <div className="pbar">
              <i style={{ width: `${pct}%` }} />
            </div>
            <small>
              {totalDone} of {total} lessons
            </small>
          </div>
        </aside>

        <header className="mob-nav">
          <button className="icon-btn" aria-label="Open sections menu" onClick={() => setSheet(true)}>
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
          <button className="icon-btn dim" aria-label="Toggle theme" onClick={() => setDark(!dark)}>
            {dark ? <Moon /> : <Sun />}
          </button>
        </header>
        <div className="mob-progress">
          <i style={{ width: `${pct}%` }} />
        </div>

        <main className="main">
          <div className="top">
            <div className="crumb">Roadmap / Section {sec + 1}</div>
            <button className="toggle" onClick={() => setDark(!dark)} aria-label="Toggle theme">
              {dark ? <Moon /> : <Sun />}
              <span className="tl">{dark ? 'Dark' : 'Light'}</span>
            </button>
          </div>

          <div className="counter">
            Section {sec + 1} · {doneHere} of {eps.length} done
          </div>
          <div className="sec-head">
            <div className="txt">
              <h1>
                <span className="sq" />
                {sections[sec].name}
              </h1>
              <p className="sub">
                Lessons {sections[sec].episodeRange[0]}–{sections[sec].episodeRange[1]} from Elzero's React playlist. {SECTION_INTRO[sec]}
              </p>
              <div className="meta-line">
                <span>
                  <b>{eps.length}</b> lessons
                </span>
                <span>
                  <b>{fmtTotal(totalDur)}</b> total
                </span>
                <span>
                  <b>{doneHere}</b> completed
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
              const code = CODE[e.episode]
              const status = isDone ? (
                <span className="status done">
                  <i />
                  Completed
                </span>
              ) : isCur ? (
                <span className="status cur">
                  <i />
                  Current
                </span>
              ) : null
              const accs: { id: string; label: string; body: React.ReactNode }[] = [
                {
                  id: 'topics',
                  label: 'Topics covered',
                  body: (
                    <ul>
                      {e.topics.map((t) => (
                        <li key={t.title}>
                          <b>{t.title}.</b> {t.detail}
                        </li>
                      ))}
                    </ul>
                  ),
                },
              ]
              if (e.instructorExamples?.length)
                accs.push({
                  id: 'ex',
                  label: "Instructor's examples",
                  body: (
                    <ul>
                      {e.instructorExamples.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  ),
                })
              if (e.projectSteps?.length)
                accs.push({
                  id: 'steps',
                  label: 'Project steps',
                  body: (
                    <ol>
                      {e.projectSteps.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ol>
                  ),
                })
              return (
                <div key={e.episode} style={{ display: 'contents' }}>
                  <div className="step">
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
                        aria-label={isDone ? `Mark lesson ${e.episode} not done` : `Mark lesson ${e.episode} done`}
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
                          {e.title}
                        </div>
                        <div className="lsum">{oneLine(e.summary)}</div>
                        <div className="mmeta">
                          <span>{e.duration}</span>
                          {status}
                        </div>
                      </div>
                      <div className="lright">
                        <span className="dur">{e.duration}</span>
                        {status}
                      </div>
                    </div>
                  </div>
                  {isOpen && (
                    <div className="open">
                      <div className="open-grid" style={code ? undefined : { gridTemplateColumns: 'minmax(0,1fr)' }}>
                        <div>
                          <p className="lsum" style={{ whiteSpace: 'normal', margin: '0 0 12px' }}>
                            {e.summary}
                          </p>
                          {accs.map((a) => {
                            const k = e.episode + a.id
                            const o = acc[k] ?? a.id === 'topics'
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
                        {code && (
                          <div className="code">
                            <div className="code-h">
                              <span>{code.file.toUpperCase()}</span>
                              <span className="code-acts">
                                <button className="fs-open" aria-label="View code full screen" title="Full screen" onClick={() => setFs(e.episode)}>
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                                  </svg>
                                </button>
                                <CopyBtn cls="copy" text={stripTags(code.html)} />
                              </span>
                            </div>
                            <pre dangerouslySetInnerHTML={{ __html: code.html }} />
                          </div>
                        )}
                      </div>
                      <div className="actions">
                        <a className="btn primary" href={e.url} target="_blank" rel="noreferrer">
                          <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                          Watch on YouTube
                        </a>
                        <button className="btn" onClick={() => toggle(e.episode)}>
                          <CheckIcon />
                          {isDone ? 'Mark not done' : 'Mark complete'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="next">
            {sec > 0 ? (
              <a className="nl" href="#" onClick={(ev) => { ev.preventDefault(); go(sec - 1) }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="m15 18-6-6 6-6" />
                </svg>
                <span>
                  {sections[sec - 1].name}
                  <small>Previous section</small>
                </span>
              </a>
            ) : (
              <span />
            )}
            {sec < sections.length - 1 ? (
              <a className="nl" href="#" onClick={(ev) => { ev.preventDefault(); go(sec + 1) }}>
                <span style={{ textAlign: 'right' }}>
                  {sections[sec + 1].name}
                  <small>Next section</small>
                </span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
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
            Sections · {sections.length}
          </div>
        </div>
        {rail('sheet')}
        <div className="foot">
          <small>Course progress</small>
          <div className="pbar">
            <i style={{ width: `${pct}%` }} />
          </div>
          <small>
            {totalDone} of {total} lessons · {pct}%
          </small>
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
            <span className="cf-badge">JSX</span>
          </span>
          <span className="cf-acts">
            {fsCode && <CopyBtn cls="cf-copy" text={stripTags(fsCode.html)} />}
            <button className="cf-close" aria-label="Close full screen" title="Close" onClick={() => setFs(null)}>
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
            {fs ? `Lesson ${String(fs).padStart(2, '0')} · ${episodes[fs - 1].title}` : ''}
          </span>
          <span>{fsLines.length} lines</span>
        </div>
      </div>
    </>
  )
}

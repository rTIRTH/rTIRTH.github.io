import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { skills, profiles } from './data'
import './index.css'

const box = 'rounded-3xl border border-line bg-box p-8 max-[680px]:p-6'
const grid = 'grid grid-cols-3 gap-5 max-[1000px]:grid-cols-2 max-[680px]:grid-cols-1'
const chip = 'inline-flex items-center gap-2 rounded-full border border-edge px-3.5 py-1.5 text-sm'
const btn = 'rounded-full border px-7 py-4 font-semibold'
const out = { target: '_blank', rel: 'noopener' }
const hide = e => e.currentTarget.remove()

const Section = ({ id, n, title, children }) => (
  <section id={id} className="mb-24 scroll-mt-6">
    <p className="font-mono text-sm tracking-widest text-accent">{n}</p>
    <h2 className="mb-7 mt-2 text-4xl font-bold">{title}</h2>
    {children}
  </section>
)

function App() {
  const [light, setLight] = useState(() => localStorage.getItem('theme') === 'light')
  useEffect(() => {
    document.documentElement.classList.toggle('light', light)
    localStorage.setItem('theme', light ? 'light' : 'dark')
  }, [light])

  return (
    <div className="mx-auto max-w-[1312px] px-8 py-7 max-[680px]:px-4">
      <nav className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-line px-6 py-3.5 max-[680px]:justify-center max-[680px]:rounded-3xl">
        <b>TR<span className="text-accent">.</span></b>
        <div className="flex flex-wrap justify-center gap-6 text-sm text-mute max-[680px]:gap-3">
          {['Work','Skills','Profiles','Journey','Contact'].map(x => <a key={x} className="hover:text-accent" href={'#' + x.toLowerCase()}>{x}</a>)}
        </div>
      </nav>

      <header className="flex min-h-[calc(100svh-40px)] flex-col items-start justify-center pb-10 max-[680px]:min-h-[100svh] max-[680px]:justify-start max-[680px]:pt-[18svh]">
        <p className="font-mono text-sm tracking-widest text-accent">CSE · PARUL UNIVERSITY · 2028</p>
        <h1 aria-label="Tirth Rohit" className="outline-name my-6 flex flex-wrap gap-x-[.3em] font-name text-[clamp(56px,10.4vw,150px)] font-bold leading-tight">
          {['Tirth','Rohit'].map(w => (
            <span key={w} className="whitespace-nowrap">
              {[...w].map((c, i) => <span key={i} className="transition-colors hover:text-neon">{c}</span>)}
            </span>
          ))}
        </h1>
        <p className="max-w-xl text-xl leading-relaxed text-mute">Aspiring software engineer focused on backend, full-stack and AI.</p>
        <div className="mt-8 flex flex-wrap gap-5">
          <a className={`${btn} border-accent bg-accent text-on`} href="resume.pdf" download>Download résumé</a>
          <a className={`${btn} border-edge`} href="#work">View work</a>
        </div>
      </header>

      <Section id="work" n="01 / WORK" title="Selected projects">
        <article className={box}>
          <h3 className="mb-3 flex items-center gap-3 text-3xl font-bold"><img src="logo.png" alt="" className="h-10 w-10" onError={hide} />Link Shortener</h3>
          <p className="mb-5 text-mute">Multi-user URL shortener with per-user namespaces, click analytics, QR codes and CSV export.</p>
          <div className="flex flex-wrap gap-2">{['FastAPI','PostgreSQL','Redis','Docker','GitHub Actions'].map(t => <span key={t} className={chip}>{t}</span>)}</div>
          <div className="mt-6 flex gap-6 text-accent">
            <a href="https://link-shortener-tcom.onrender.com" {...out}>Live demo ↗</a>
            <a href="https://github.com/rTIRTH/Link-Shortener" {...out}>GitHub ↗</a>
          </div>
        </article>
      </Section>

      <Section id="skills" n="02 / SKILLS" title="Toolkit">
        <div className={grid}>{Object.entries(skills).map(([title, list]) => (
          <article key={title} className={box}>
            <h3 className="mb-3 text-xl font-bold">{title}</h3>
            <div className="flex flex-wrap gap-2">{list.split(',').map(item => {
              const [name, slug, type = 'original'] = item.split(':')
              return <span key={name} className={chip}>{slug && <img className="h-5 w-5 rounded bg-white p-0.5" alt="" src={`https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/${slug}/${slug}-${type}.svg`} />}{name}</span>
            })}</div>
          </article>
        ))}</div>
      </Section>

      <Section id="profiles" n="03 / PROFILES" title="Where I practise">
        <div className={grid}>{profiles.map(([name, site, url, stats, chart]) => (
          <a key={name} href={url} {...out} className="flex flex-col gap-3.5 border border-line p-5 hover:border-neon">
            <h3 className="flex items-center gap-3 text-xl font-bold text-accent"><img className="h-10 w-10 rounded-lg bg-white p-1.5" alt="" src={`https://www.google.com/s2/favicons?domain=${site}&sz=64`} />{name}<span className="ml-auto text-mute">↗</span></h3>
            <div className="grid grid-cols-2 gap-2">{stats.split(',').map(s => {
              const [v, l] = s.split(':')
              return <div key={l} className="border border-line px-3.5 py-2.5 text-xs text-mute only:col-span-2"><b className="block text-2xl text-ink">{v}</b>{l}</div>
            })}</div>
            {chart && <img className="mt-auto w-full rounded" src={chart} alt={`${name} activity`} onError={hide} />}
          </a>
        ))}</div>
      </Section>

      <Section id="journey" n="04 / JOURNEY" title="Certificates, workshops, travel">
        <div className={grid}>{['Certificates','Workshops','Travel'].map(t => (
          <article key={t} className={box}><h3 className="mb-3 text-xl font-bold">{t}</h3><p className="text-mute">Coming soon</p></article>
        ))}</div>
      </Section>

      <section id="contact" className={`${box} text-center`}>
        <h2 className="mb-5 text-4xl font-bold">Let’s build something.</h2>
        <a className={`${btn} inline-block border-accent bg-accent text-on`} href="https://github.com/rTIRTH" {...out}>Find me on GitHub</a>
      </section>

      <div className="fixed bottom-5 right-5 flex gap-1 rounded-full border border-line bg-box p-1.5 max-[680px]:bottom-3 max-[680px]:right-3">
        {[['☀︎', true, 'Light mode'], ['☾︎', false, 'Dark mode']].map(([icon, value, label]) => (
          <button key={label} aria-label={label} aria-pressed={light === value} onClick={() => setLight(value)}
            className={`h-9 w-9 rounded-full ${light === value ? 'bg-accent text-on' : 'text-mute'}`}>{icon}</button>
        ))}
      </div>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)

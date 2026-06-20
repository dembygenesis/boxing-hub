import { useState, useEffect } from 'react'
import { fighters } from '../../data'
import './design11.css'

// Design 11 = Design 10, tightened. No "names that made him". THE MOMENT
// widened to the gallery's width (it's the centerpiece). The closing line
// sits just a hair above the memento prose — emphatic, not a headline.
// No "who's next" — the story simply ends.
const FOCUS = {
  broner: '50% 22%', marquez: '50% 20%', crawford: '50% 18%',
  tyson: '50% 18%', ali: '50% 22%', canelo: '50% 22%',
  tank: '50% 18%', naseem: '50% 22%',
}
const BADGES = { poster: 'FIGHT POSTER', actual: 'FIGHT PHOTO', subject: 'THE OPPONENT', portrait: 'FILE PORTRAIT' }

function resolveMoment(f) {
  const m = f.moment
  if (m.realImg) return { img: m.realImg, kind: m.realImgKind, caption: m.realImgCaption, credit: m.realImgCredit }
  if (m.img) return { img: m.img, kind: m.imgKind, caption: m.imgCaption, credit: m.imgCredit }
  return { img: f.img, kind: 'portrait', caption: `${f.name} — file portrait.`, credit: f.imgCredit }
}

function Img({ src, alt, focus, className, fallback }) {
  const [broken, setBroken] = useState(false)
  if (broken || !src) return fallback
  return <img className={className} src={src} alt={alt} style={focus ? { objectPosition: focus } : undefined} loading="lazy" onError={() => setBroken(true)} />
}

function Credit({ credit, variant }) {
  if (!credit) return null
  return (
    <div className={`d11-credit d11-credit--${variant || 'inline'}`}>
      <span className="d11-credit-cam">📷</span>
      <span className="d11-credit-text">
        {credit.author}{credit.license ? <>{' · '}{credit.source
          ? <a href={credit.source} target="_blank" rel="noopener noreferrer">{credit.license}</a> : credit.license}</> : null}
      </span>
    </div>
  )
}

function Coalesce({ fighter, size }) {
  const fb = (<div className="d11-fallback"><span style={{ color: fighter.accent }}>
    {fighter.name.split(' ').map((p) => p[0]).join('').slice(0, 2)}</span></div>)
  return (
    <div className={`d11-coalesce d11-coalesce--${size}`} style={{ '--accent': fighter.accent }}>
      <div className="d11-glow" />
      <Img src={fighter.img} alt={fighter.name} focus={FOCUS[fighter.id]} className="d11-portrait" fallback={fb} />
      <div className="d11-portrait-tint" />
    </div>
  )
}

function Roster({ onPick }) {
  return (
    <div className="d11-roster">
      <header className="d11-masthead">
        <p className="d11-eyebrow">design 11 · the memento, clean</p>
        <h1 className="d11-logo">GLOVES</h1>
        <p className="d11-tagline">Their peak, their war, and how it quietly ended.</p>
      </header>
      <div className="d11-grid">
        {fighters.map((f, i) => (
          <button key={f.id} className="d11-card" style={{ '--accent': f.accent, animationDelay: `${i * 60}ms` }} onClick={() => onPick(f)}>
            <Coalesce fighter={f} size="card" />
            <div className="d11-card-copy">
              <div className="d11-card-why">WHY YOU SHOULD CARE</div>
              <div className="d11-card-hook">{f.hook}</div>
              <div className="d11-card-name">{f.name}</div>
              <div className="d11-card-moment">⚡ {f.moment.title}{f.memento ? ' · ⌛ FULL STORY' : ''}</div>
            </div>
          </button>
        ))}
      </div>
      <footer className="d11-footer">stats are boring · stories aren't · {fighters.length} fighters</footer>
    </div>
  )
}

function Moment({ fighter }) {
  const m = fighter.moment
  const { img, kind, caption, credit } = resolveMoment(fighter)
  const badge = BADGES[kind] || 'THE MOMENT'
  const mfb = (<div className="d11-moment-fallback" style={{ '--accent': fighter.accent }}><span>⚡</span></div>)
  return (
    <section className="d11-momentwrap">
      <div className="d11-moment" style={{ '--accent': fighter.accent }}>
        <div className="d11-moment-head">
          <div className="d11-moment-kicker">⚡ THE MOMENT</div>
          <h3 className="d11-moment-title">{m.title}</h3>
          <p className="d11-moment-text">{m.text}</p>
        </div>
        <figure className="d11-moment-figure">
          <div className="d11-moment-imgwrap">
            <Img src={img} alt={caption || m.title} className="d11-moment-img" fallback={mfb} />
            <span className="d11-moment-badge">{badge}</span>
          </div>
          <figcaption className="d11-moment-cap">{caption}<Credit credit={credit} variant="cap" /></figcaption>
        </figure>
      </div>
    </section>
  )
}

function Gallery({ fighter, onOpen }) {
  const g = fighter.gallery
  if (!g?.length) return null
  return (
    <section className="d11-gallery" style={{ '--accent': fighter.accent }}>
      <h2 className="d11-gallery-kicker" style={{ color: fighter.accent }}>ROUND BY ROUND</h2>
      <p className="d11-gallery-sub">The whole war, in order. Tap any frame to browse.</p>
      <div className="d11-gallery-grid">
        {g.map((item, i) => (
          <button key={i} className="d11-gallery-card" onClick={() => onOpen(i)}>
            <div className="d11-gallery-imgwrap">
              <img className="d11-gallery-img" src={item.img} alt={item.caption} loading="lazy" />
              <span className="d11-gallery-round">{item.round}</span>
            </div>
            <p className="d11-gallery-cap">{item.caption}</p>
          </button>
        ))}
      </div>
    </section>
  )
}

function Memento({ fighter }) {
  const m = fighter.memento
  if (!m) return null
  return (
    <section className="d11-memento">
      <div className="d11-breath" aria-hidden="true"><span>·</span><span>·</span><span>·</span></div>
      <div className="d11-memento-tag">MEMENTO</div>
      <p className="d11-memento-lead">
        {m.lead.map((s, i) => (typeof s === 'string'
          ? <span key={i}>{s}</span>
          : <strong key={i} className="d11-hl" style={{ color: fighter.accent }}>{s.hl}</strong>))}
      </p>
      <p className="d11-memento-closing">{m.closing}</p>
    </section>
  )
}

function MiniStats({ fighter }) {
  const f = fighter
  const koPct = Math.round((f.record.ko / Math.max(f.record.w, 1)) * 100)
  const stats = [
    { value: `${f.record.w}-${f.record.l}${f.record.d ? `-${f.record.d}` : ''}`, label: 'RECORD' },
    { value: f.record.ko, label: 'KO' },
    { value: `${koPct}%`, label: 'KO RATE' },
  ]
  return (
    <section className="d11-mini">
      {stats.map((s, i) => (
        <div key={i} className="d11-mini-stat">
          <span className="d11-mini-value" style={{ color: f.accent }}>{s.value}</span>
          <span className="d11-mini-label">{s.label}</span>
        </div>
      ))}
    </section>
  )
}

function Lightbox({ items, index, onClose, onNav }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') onNav(1); if (e.key === 'ArrowLeft') onNav(-1) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onNav])
  const item = items[index]
  return (
    <div className="d11-lb" onClick={onClose}>
      <button className="d11-lb-close" onClick={onClose}>✕</button>
      <button className="d11-lb-nav d11-lb-prev" onClick={(e) => { e.stopPropagation(); onNav(-1) }}>‹</button>
      <figure className="d11-lb-figure" onClick={(e) => e.stopPropagation()}>
        <span className="d11-lb-round">{item.round}</span>
        <img className="d11-lb-img" src={item.img} alt={item.caption} />
        <figcaption className="d11-lb-cap">{item.caption}<Credit credit={item.credit} variant="cap" /><span className="d11-lb-count">{index + 1} / {items.length}</span></figcaption>
      </figure>
      <button className="d11-lb-nav d11-lb-next" onClick={(e) => { e.stopPropagation(); onNav(1) }}>›</button>
    </div>
  )
}

function Profile({ fighter, onBack }) {
  const [lb, setLb] = useState(null)
  useEffect(() => {
    window.scrollTo(0, 0)
    const onKey = (e) => e.key === 'Escape' && lb === null && onBack()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onBack, lb])

  const f = fighter
  const nav = (d) => setLb((i) => (i + d + f.gallery.length) % f.gallery.length)

  return (
    <div className="d11-profile" style={{ '--accent': f.accent }}>
      <button className="d11-back" onClick={onBack}>← roster</button>

      <section className="d11-fold">
        <Coalesce fighter={f} size="hero" />
        <div className="d11-fold-copy">
          <div className="d11-fold-kicker" style={{ color: f.accent }}>WHY YOU SHOULD CARE</div>
          <h1 className="d11-fold-hook">{f.hook}</h1>
          <div className="d11-fold-id">
            <span className="d11-fold-name">{f.name}</span>
            <span className="d11-fold-rec">{f.country} · {f.division}</span>
          </div>
        </div>
        <div className="d11-scrollcue"><span>the full story</span><span className="d11-chevron" style={{ borderColor: f.accent }} /></div>
      </section>

      <section className="d11-story"><p className="d11-story-text">{f.care}</p></section>

      <Moment fighter={f} />
      <Gallery fighter={f} onOpen={setLb} />

      {f.memento
        ? <Memento fighter={f} />
        : <><MiniStats fighter={f} />
            <section className="d11-verdict"><div className="d11-verdict-kicker">THE VERDICT</div><p className="d11-verdict-text">"{f.verdict}"</p></section></>}

      {lb !== null && f.gallery && <Lightbox items={f.gallery} index={lb} onClose={() => setLb(null)} onNav={nav} />}
    </div>
  )
}

export default function Design11() {
  const [active, setActive] = useState(null)
  return (
    <div className="d11-root">
      {active ? <Profile fighter={active} onBack={() => setActive(null)} /> : <Roster onPick={setActive} />}
    </div>
  )
}

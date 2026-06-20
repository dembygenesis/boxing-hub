import { useState, useEffect } from 'react'
import { fighters } from '../../data'
import './design10.css'

// Design 10 = Design 9's arc, but the ending is a MEMENTO, not a scoreboard.
// After the round-by-round war: a breath, then one story-told paragraph
// that closes the career — the stats live inside the sentence, lit in his
// color. No stat boxes, no year-chapters. Then it rests, then "who's next".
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
    <div className={`d10-credit d10-credit--${variant || 'inline'}`}>
      <span className="d10-credit-cam">📷</span>
      <span className="d10-credit-text">
        {credit.author}{credit.license ? <>{' · '}{credit.source
          ? <a href={credit.source} target="_blank" rel="noopener noreferrer">{credit.license}</a> : credit.license}</> : null}
      </span>
    </div>
  )
}

function Coalesce({ fighter, size }) {
  const fb = (<div className="d10-fallback"><span style={{ color: fighter.accent }}>
    {fighter.name.split(' ').map((p) => p[0]).join('').slice(0, 2)}</span></div>)
  return (
    <div className={`d10-coalesce d10-coalesce--${size}`} style={{ '--accent': fighter.accent }}>
      <div className="d10-glow" />
      <Img src={fighter.img} alt={fighter.name} focus={FOCUS[fighter.id]} className="d10-portrait" fallback={fb} />
      <div className="d10-portrait-tint" />
    </div>
  )
}

function Roster({ onPick }) {
  return (
    <div className="d10-roster">
      <header className="d10-masthead">
        <p className="d10-eyebrow">design 10 · the memento ending</p>
        <h1 className="d10-logo">GLOVES</h1>
        <p className="d10-tagline">Their peak, their war, and how it quietly ended. Stats, story-told.</p>
      </header>
      <div className="d10-grid">
        {fighters.map((f, i) => (
          <button key={f.id} className="d10-card" style={{ '--accent': f.accent, animationDelay: `${i * 60}ms` }} onClick={() => onPick(f)}>
            <Coalesce fighter={f} size="card" />
            <div className="d10-card-copy">
              <div className="d10-card-why">WHY YOU SHOULD CARE</div>
              <div className="d10-card-hook">{f.hook}</div>
              <div className="d10-card-name">{f.name}</div>
              <div className="d10-card-moment">⚡ {f.moment.title}{f.memento ? ' · ⌛ FULL STORY' : ''}</div>
            </div>
          </button>
        ))}
      </div>
      <footer className="d10-footer">stats are boring · stories aren't · {fighters.length} fighters</footer>
    </div>
  )
}

function Moment({ fighter }) {
  const m = fighter.moment
  const { img, kind, caption, credit } = resolveMoment(fighter)
  const badge = BADGES[kind] || 'THE MOMENT'
  const mfb = (<div className="d10-moment-fallback" style={{ '--accent': fighter.accent }}><span>⚡</span></div>)
  return (
    <section className="d10-momentwrap">
      <div className="d10-moment" style={{ '--accent': fighter.accent }}>
        <div className="d10-moment-head">
          <div className="d10-moment-kicker">⚡ THE MOMENT</div>
          <h3 className="d10-moment-title">{m.title}</h3>
          <p className="d10-moment-text">{m.text}</p>
        </div>
        <figure className="d10-moment-figure">
          <div className="d10-moment-imgwrap">
            <Img src={img} alt={caption || m.title} className="d10-moment-img" fallback={mfb} />
            <span className="d10-moment-badge">{badge}</span>
          </div>
          <figcaption className="d10-moment-cap">{caption}<Credit credit={credit} variant="cap" /></figcaption>
        </figure>
      </div>
    </section>
  )
}

function Gallery({ fighter, onOpen }) {
  const g = fighter.gallery
  if (!g?.length) return null
  return (
    <section className="d10-gallery" style={{ '--accent': fighter.accent }}>
      <h2 className="d10-gallery-kicker" style={{ color: fighter.accent }}>ROUND BY ROUND</h2>
      <p className="d10-gallery-sub">The whole war, in order. Tap any frame to browse.</p>
      <div className="d10-gallery-grid">
        {g.map((item, i) => (
          <button key={i} className="d10-gallery-card" onClick={() => onOpen(i)}>
            <div className="d10-gallery-imgwrap">
              <img className="d10-gallery-img" src={item.img} alt={item.caption} loading="lazy" />
              <span className="d10-gallery-round">{item.round}</span>
            </div>
            <p className="d10-gallery-cap">{item.caption}</p>
          </button>
        ))}
      </div>
    </section>
  )
}

// The keepsake ending — a breath, then story-told prose with the stats
// woven in and lit up. No boxes.
function Memento({ fighter }) {
  const m = fighter.memento
  if (!m) return null
  return (
    <section className="d10-memento">
      <div className="d10-breath" aria-hidden="true">
        <span>·</span><span>·</span><span>·</span>
      </div>
      <div className="d10-memento-tag">MEMENTO</div>
      <p className="d10-memento-lead">
        {m.lead.map((s, i) => (typeof s === 'string'
          ? <span key={i}>{s}</span>
          : <strong key={i} className="d10-hl" style={{ color: fighter.accent }}>{s.hl}</strong>))}
      </p>
      <p className="d10-memento-closing">{m.closing}</p>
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
    <section className="d10-mini">
      {stats.map((s, i) => (
        <div key={i} className="d10-mini-stat">
          <span className="d10-mini-value" style={{ color: f.accent }}>{s.value}</span>
          <span className="d10-mini-label">{s.label}</span>
        </div>
      ))}
    </section>
  )
}

function WhoNext({ onBack }) {
  return (
    <section className="d10-whonext" onClick={onBack}>
      <div className="d10-whonext-line" />
      <p className="d10-whonext-sub">that one's settled.</p>
      <h2 className="d10-whonext-title">WHO'S NEXT?</h2>
      <span className="d10-whonext-cta">← back to the roster</span>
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
    <div className="d10-lb" onClick={onClose}>
      <button className="d10-lb-close" onClick={onClose}>✕</button>
      <button className="d10-lb-nav d10-lb-prev" onClick={(e) => { e.stopPropagation(); onNav(-1) }}>‹</button>
      <figure className="d10-lb-figure" onClick={(e) => e.stopPropagation()}>
        <span className="d10-lb-round">{item.round}</span>
        <img className="d10-lb-img" src={item.img} alt={item.caption} />
        <figcaption className="d10-lb-cap">{item.caption}<Credit credit={item.credit} variant="cap" /><span className="d10-lb-count">{index + 1} / {items.length}</span></figcaption>
      </figure>
      <button className="d10-lb-nav d10-lb-next" onClick={(e) => { e.stopPropagation(); onNav(1) }}>›</button>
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
    <div className="d10-profile" style={{ '--accent': f.accent }}>
      <button className="d10-back" onClick={onBack}>← roster</button>

      <section className="d10-fold">
        <Coalesce fighter={f} size="hero" />
        <div className="d10-fold-copy">
          <div className="d10-fold-kicker" style={{ color: f.accent }}>WHY YOU SHOULD CARE</div>
          <h1 className="d10-fold-hook">{f.hook}</h1>
          <div className="d10-fold-id">
            <span className="d10-fold-name">{f.name}</span>
            <span className="d10-fold-rec">{f.country} · {f.division}</span>
          </div>
        </div>
        <div className="d10-scrollcue"><span>the full story</span><span className="d10-chevron" style={{ borderColor: f.accent }} /></div>
      </section>

      <section className="d10-story"><p className="d10-story-text">{f.care}</p></section>

      <section className="d10-beef">
        <h2 className="d10-section-kicker" style={{ color: f.accent }}>THE NAMES THAT MADE HIM</h2>
        <div className="d10-beef-list">{f.beef.map((b) => (<span key={b} className="d10-beef-tag">{b}</span>))}</div>
      </section>

      <Moment fighter={f} />
      <Gallery fighter={f} onOpen={setLb} />

      {f.memento
        ? <Memento fighter={f} />
        : <><MiniStats fighter={f} />
            <section className="d10-verdict"><div className="d10-verdict-kicker">THE VERDICT</div><p className="d10-verdict-text">"{f.verdict}"</p></section></>}

      <WhoNext onBack={onBack} />

      {lb !== null && f.gallery && <Lightbox items={f.gallery} index={lb} onClose={() => setLb(null)} onNav={nav} />}
    </div>
  )
}

export default function Design10() {
  const [active, setActive] = useState(null)
  return (
    <div className="d10-root">
      {active ? <Profile fighter={active} onBack={() => setActive(null)} /> : <Roster onPick={setActive} />}
    </div>
  )
}

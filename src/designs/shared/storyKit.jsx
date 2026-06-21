import { useState, useEffect, useRef } from 'react'
import { fighters } from '../../data'
import './storyKit.css'

// ============================================================
//  STORY KIT — the componentized version of the GLOVES fighter
//  story (extracted from the design1–11 evolution). One source
//  of truth for the reusable pieces; designs compose these
//  instead of copy-pasting the whole tree.
//
//  Exports: <Roster>, <FighterProfile>  (+ Img for reuse)
// ============================================================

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

export function Img({ src, alt, focus, className, fallback }) {
  const [broken, setBroken] = useState(false)
  if (broken || !src) return fallback
  return <img className={className} src={src} alt={alt} style={focus ? { objectPosition: focus } : undefined} loading="lazy" onError={() => setBroken(true)} />
}

function Credit({ credit, variant }) {
  if (!credit) return null
  return (
    <div className={`sk-credit sk-credit--${variant || 'inline'}`}>
      <span className="sk-credit-cam">📷</span>
      <span className="sk-credit-text">
        {credit.author}{credit.license ? <>{' · '}{credit.source
          ? <a href={credit.source} target="_blank" rel="noopener noreferrer">{credit.license}</a> : credit.license}</> : null}
      </span>
    </div>
  )
}

function Coalesce({ fighter, size }) {
  const fb = (<div className="sk-fallback"><span style={{ color: fighter.accent }}>
    {fighter.name.split(' ').map((p) => p[0]).join('').slice(0, 2)}</span></div>)
  return (
    <div className={`sk-coalesce sk-coalesce--${size}`} style={{ '--accent': fighter.accent }}>
      <div className="sk-glow" />
      <Img src={fighter.img} alt={fighter.name} focus={FOCUS[fighter.id]} className="sk-portrait" fallback={fb} />
      <div className="sk-portrait-tint" />
    </div>
  )
}

export function Roster({ onPick }) {
  return (
    <div className="sk-roster">
      <header className="sk-masthead">
        <p className="sk-eyebrow">design 12 · componentized · full roster</p>
        <h1 className="sk-logo">GLOVES</h1>
        <p className="sk-tagline">Every fighter: their peak, their war, and how it ended.</p>
      </header>
      <div className="sk-grid">
        {fighters.map((f, i) => (
          <button key={f.id} className="sk-card" style={{ '--accent': f.accent, animationDelay: `${i * 60}ms` }} onClick={() => onPick(f)}>
            <Coalesce fighter={f} size="card" />
            <div className="sk-card-copy">
              <div className="sk-card-why">WHY YOU SHOULD CARE</div>
              <div className="sk-card-hook">{f.hook}</div>
              <div className="sk-card-name">{f.name}</div>
              <div className="sk-card-moment">⚡ {f.moment.title}{f.gallery ? ' · 🖼 GALLERY' : ''}</div>
            </div>
          </button>
        ))}
      </div>
      <footer className="sk-footer">stats are boring · stories aren't · {fighters.length} fighters</footer>
    </div>
  )
}

function Moment({ fighter }) {
  const m = fighter.moment
  const { img, kind, caption, credit } = resolveMoment(fighter)
  const badge = BADGES[kind] || 'THE MOMENT'
  const mfb = (<div className="sk-moment-fallback" style={{ '--accent': fighter.accent }}><span>⚡</span></div>)
  return (
    <section className="sk-momentwrap">
      <div className="sk-moment" style={{ '--accent': fighter.accent }}>
        <div className="sk-moment-head">
          <div className="sk-moment-kicker">⚡ THE MOMENT</div>
          <h3 className="sk-moment-title">{m.title}</h3>
          <p className="sk-moment-text">{m.text}</p>
        </div>
        <figure className="sk-moment-figure">
          <div className="sk-moment-imgwrap">
            <Img src={img} alt={caption || m.title} className="sk-moment-img" fallback={mfb} />
            <span className="sk-moment-badge">{badge}</span>
          </div>
          <figcaption className="sk-moment-cap">{caption}<Credit credit={credit} variant="cap" /></figcaption>
        </figure>
      </div>
    </section>
  )
}

function Gallery({ fighter, onOpen }) {
  const g = fighter.gallery
  if (!g?.length) return null
  return (
    <section className="sk-gallery" style={{ '--accent': fighter.accent }}>
      <h2 className="sk-gallery-kicker" style={{ color: fighter.accent }}>ROUND BY ROUND</h2>
      <p className="sk-gallery-sub">The whole war, in order. Tap any frame to browse.</p>
      <div className="sk-gallery-grid">
        {g.map((item, i) => (
          <button key={i} className="sk-gallery-card" onClick={() => onOpen(i)}>
            <div className="sk-gallery-imgwrap">
              <img className="sk-gallery-img" src={item.img} alt={item.caption} loading="lazy" />
              <span className="sk-gallery-round">{item.round}</span>
            </div>
            <p className="sk-gallery-cap">{item.caption}</p>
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
    <section className="sk-memento">
      <div className="sk-breath" aria-hidden="true"><span>·</span><span>·</span><span>·</span></div>
      <div className="sk-memento-tag">MEMENTO</div>
      <p className="sk-memento-lead">
        {m.lead.map((s, i) => (typeof s === 'string'
          ? <span key={i}>{s}</span>
          : <strong key={i} className="sk-hl" style={{ color: fighter.accent }}>{s.hl}</strong>))}
      </p>
      <p className="sk-memento-closing">{m.closing}</p>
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
    <section className="sk-mini">
      {stats.map((s, i) => (
        <div key={i} className="sk-mini-stat">
          <span className="sk-mini-value" style={{ color: f.accent }}>{s.value}</span>
          <span className="sk-mini-label">{s.label}</span>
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
    <div className="sk-lb" onClick={onClose}>
      <button className="sk-lb-close" onClick={onClose}>✕</button>
      <button className="sk-lb-nav sk-lb-prev" onClick={(e) => { e.stopPropagation(); onNav(-1) }}>‹</button>
      <figure className="sk-lb-figure" onClick={(e) => e.stopPropagation()}>
        <span className="sk-lb-round">{item.round}</span>
        <img className="sk-lb-img" src={item.img} alt={item.caption} />
        <figcaption className="sk-lb-cap">{item.caption}<Credit credit={item.credit} variant="cap" /><span className="sk-lb-count">{index + 1} / {items.length}</span></figcaption>
      </figure>
      <button className="sk-lb-nav sk-lb-next" onClick={(e) => { e.stopPropagation(); onNav(1) }}>›</button>
    </div>
  )
}

// onPrev/onNext are optional — when provided, the profile becomes a swipeable,
// looping feed (touch swipe + arrow keys + edge buttons). Designs that don't
// pass them behave exactly as before.
export function FighterProfile({ fighter, onBack, onPrev, onNext }) {
  const [lb, setLb] = useState(null)
  const touch = useRef({ x: 0, y: 0 })
  const connected = Boolean(onPrev || onNext)

  useEffect(() => {
    window.scrollTo(0, 0)
    const onKey = (e) => {
      if (lb !== null) return
      if (e.key === 'Escape') onBack()
      else if (e.key === 'ArrowRight' && onNext) onNext()
      else if (e.key === 'ArrowLeft' && onPrev) onPrev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onBack, onPrev, onNext, lb])

  const f = fighter
  const nav = (d) => setLb((i) => (i + d + f.gallery.length) % f.gallery.length)
  const onTouchStart = (e) => { const t = e.changedTouches[0]; touch.current = { x: t.clientX, y: t.clientY } }
  const onTouchEnd = (e) => {
    if (lb !== null || !connected) return
    const t = e.changedTouches[0]
    const dx = t.clientX - touch.current.x
    const dy = t.clientY - touch.current.y
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) onNext && onNext()
      else onPrev && onPrev()
    }
  }
  const pos = fighters.findIndex((x) => x.id === f.id)

  return (
    <div className="sk-profile" style={{ '--accent': f.accent }} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <button className="sk-back" onClick={onBack}>← roster</button>
      {connected && <div className="sk-pos">{pos + 1} / {fighters.length}</div>}

      <section className="sk-fold">
        <Coalesce fighter={f} size="hero" />
        <div className="sk-fold-copy">
          <div className="sk-fold-kicker" style={{ color: f.accent }}>WHY YOU SHOULD CARE</div>
          <h1 className="sk-fold-hook">{f.hook}</h1>
          <div className="sk-fold-id">
            <span className="sk-fold-name">{f.name}</span>
            <span className="sk-fold-rec">{f.country} · {f.division}</span>
          </div>
        </div>
        <div className="sk-scrollcue"><span>the full story</span><span className="sk-chevron" style={{ borderColor: f.accent }} /></div>
      </section>

      <section className="sk-story"><p className="sk-story-text">{f.care}</p></section>

      <Moment fighter={f} />
      <Gallery fighter={f} onOpen={setLb} />

      {f.memento
        ? <Memento fighter={f} />
        : <><MiniStats fighter={f} />
            <section className="sk-verdict"><div className="sk-verdict-kicker">THE VERDICT</div><p className="sk-verdict-text">"{f.verdict}"</p></section></>}

      {connected && (
        <>
          <button className="sk-fnav sk-fnav-prev" onClick={onPrev} aria-label="Previous fighter">‹</button>
          <button className="sk-fnav sk-fnav-next" onClick={onNext} aria-label="Next fighter">›</button>
          <div className="sk-swipehint">‹ swipe ›</div>
        </>
      )}

      {lb !== null && f.gallery && <Lightbox items={f.gallery} index={lb} onClose={() => setLb(null)} onNav={nav} />}
    </div>
  )
}

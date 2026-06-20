import { useState, useEffect } from 'react'
import { fighters } from '../../data'
import './design8.css'

// Design 8 = Design 7, but THE MOMENT goes vertical so the fight photo
// shows in full (no horizontal crop) with the caption beneath it — and
// fighters with a `gallery` (Márquez) get a browseable round-by-round
// lightbox below the moment.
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
  return { img: f.img, kind: 'portrait', caption: `${f.name} — file portrait (no free moment photo exists for this one yet).`, credit: f.imgCredit }
}

function Img({ src, alt, focus, className, fallback }) {
  const [broken, setBroken] = useState(false)
  if (broken || !src) return fallback
  return (
    <img className={className} src={src} alt={alt}
      style={focus ? { objectPosition: focus } : undefined}
      loading="lazy" onError={() => setBroken(true)} />
  )
}

function Credit({ credit, variant }) {
  if (!credit) return null
  return (
    <div className={`d8-credit d8-credit--${variant || 'inline'}`}>
      <span className="d8-credit-cam">📷</span>
      <span className="d8-credit-text">
        {credit.author}{credit.license ? <>{' · '}{credit.source
          ? <a href={credit.source} target="_blank" rel="noopener noreferrer">{credit.license}</a>
          : credit.license}</> : null}
      </span>
    </div>
  )
}

function Coalesce({ fighter, size }) {
  const fb = (<div className="d8-fallback"><span style={{ color: fighter.accent }}>
    {fighter.name.split(' ').map((p) => p[0]).join('').slice(0, 2)}</span></div>)
  return (
    <div className={`d8-coalesce d8-coalesce--${size}`} style={{ '--accent': fighter.accent }}>
      <div className="d8-glow" />
      <Img src={fighter.img} alt={fighter.name} focus={FOCUS[fighter.id]} className="d8-portrait" fallback={fb} />
      <div className="d8-portrait-tint" />
    </div>
  )
}

function Roster({ onPick }) {
  return (
    <div className="d8-roster">
      <header className="d8-masthead">
        <p className="d8-eyebrow">design 8 · full frame + round-by-round</p>
        <h1 className="d8-logo">GLOVES</h1>
        <p className="d8-tagline">The moment in full — and for the wars, the whole fight, round by round.</p>
      </header>
      <div className="d8-grid">
        {fighters.map((f, i) => (
          <button key={f.id} className="d8-card" style={{ '--accent': f.accent, animationDelay: `${i * 60}ms` }} onClick={() => onPick(f)}>
            <Coalesce fighter={f} size="card" />
            <div className="d8-card-copy">
              <div className="d8-card-why">WHY YOU SHOULD CARE</div>
              <div className="d8-card-hook">{f.hook}</div>
              <div className="d8-card-name">{f.name}</div>
              <div className="d8-card-moment">⚡ {f.moment.title}{f.gallery ? ' · 🖼 GALLERY' : ''}</div>
            </div>
          </button>
        ))}
      </div>
      <footer className="d8-footer">stats are boring · stories aren't · {fighters.length} fighters, real moments</footer>
    </div>
  )
}

function Stat({ value, label, accent }) {
  return (
    <div className="d8-stat">
      <div className="d8-stat-value" style={{ color: accent }}>{value}</div>
      <div className="d8-stat-label">{label}</div>
    </div>
  )
}

// Vertical moment — full image, caption at the bottom.
function Moment({ fighter }) {
  const m = fighter.moment
  const { img, kind, caption, credit } = resolveMoment(fighter)
  const badge = BADGES[kind] || 'THE MOMENT'
  const mfb = (<div className="d8-moment-fallback" style={{ '--accent': fighter.accent }}><span>⚡</span></div>)
  return (
    <section className="d8-momentwrap">
      <div className="d8-moment" style={{ '--accent': fighter.accent }}>
        <div className="d8-moment-head">
          <div className="d8-moment-kicker">⚡ THE MOMENT</div>
          <h3 className="d8-moment-title">{m.title}</h3>
          <p className="d8-moment-text">{m.text}</p>
        </div>
        <figure className="d8-moment-figure">
          <div className="d8-moment-imgwrap">
            <Img src={img} alt={caption || m.title} className="d8-moment-img" fallback={mfb} />
            <span className="d8-moment-badge">{badge}</span>
          </div>
          <figcaption className="d8-moment-cap">
            {caption}
            <Credit credit={credit} variant="cap" />
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function Gallery({ fighter, onOpen }) {
  const g = fighter.gallery
  if (!g?.length) return null
  return (
    <section className="d8-gallery" style={{ '--accent': fighter.accent }}>
      <h2 className="d8-gallery-kicker" style={{ color: fighter.accent }}>ROUND BY ROUND</h2>
      <p className="d8-gallery-sub">The whole war, in order. Tap any frame to browse.</p>
      <div className="d8-gallery-grid">
        {g.map((item, i) => (
          <button key={i} className="d8-gallery-card" onClick={() => onOpen(i)}>
            <div className="d8-gallery-imgwrap">
              <img className="d8-gallery-img" src={item.img} alt={item.caption} loading="lazy" />
              <span className="d8-gallery-round">{item.round}</span>
            </div>
            <p className="d8-gallery-cap">{item.caption}</p>
          </button>
        ))}
      </div>
    </section>
  )
}

function Lightbox({ items, index, onClose, onNav }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onNav])

  const item = items[index]
  return (
    <div className="d8-lb" onClick={onClose}>
      <button className="d8-lb-close" onClick={onClose}>✕</button>
      <button className="d8-lb-nav d8-lb-prev" onClick={(e) => { e.stopPropagation(); onNav(-1) }}>‹</button>
      <figure className="d8-lb-figure" onClick={(e) => e.stopPropagation()}>
        <span className="d8-lb-round">{item.round}</span>
        <img className="d8-lb-img" src={item.img} alt={item.caption} />
        <figcaption className="d8-lb-cap">
          {item.caption}
          <Credit credit={item.credit} variant="cap" />
          <span className="d8-lb-count">{index + 1} / {items.length}</span>
        </figcaption>
      </figure>
      <button className="d8-lb-nav d8-lb-next" onClick={(e) => { e.stopPropagation(); onNav(1) }}>›</button>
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
  const total = f.record.w + f.record.l + f.record.d
  const koPct = Math.round((f.record.ko / Math.max(f.record.w, 1)) * 100)
  const nav = (d) => setLb((i) => (i + d + f.gallery.length) % f.gallery.length)

  return (
    <div className="d8-profile" style={{ '--accent': f.accent }}>
      <button className="d8-back" onClick={onBack}>← full card</button>

      <section className="d8-fold">
        <Coalesce fighter={f} size="hero" />
        <div className="d8-fold-copy">
          <div className="d8-fold-kicker" style={{ color: f.accent }}>WHY YOU SHOULD CARE</div>
          <h1 className="d8-fold-hook">{f.hook}</h1>
          <div className="d8-fold-id">
            <span className="d8-fold-name">{f.name}</span>
            <span className="d8-fold-rec">{f.country} · {f.record.w}-{f.record.l}{f.record.d ? `-${f.record.d}` : ''} · {f.record.ko} KO</span>
          </div>
        </div>
        <div className="d8-scrollcue"><span>the full story</span><span className="d8-chevron" style={{ borderColor: f.accent }} /></div>
      </section>

      <section className="d8-story"><p className="d8-story-text">{f.care}</p></section>

      <Moment fighter={f} />
      <Gallery fighter={f} onOpen={setLb} />

      <section className="d8-stats-bar">
        <Stat value={f.record.w} label="WINS" accent={f.accent} />
        <Stat value={f.record.l} label="LOSSES" accent="#888" />
        <Stat value={f.record.ko} label="KNOCKOUTS" accent={f.accent} />
        <Stat value={`${koPct}%`} label="KO RATE" accent={f.accent} />
        <Stat value={total} label="TOTAL FIGHTS" accent="#888" />
      </section>

      <section className="d8-beef">
        <h2 className="d8-section-kicker" style={{ color: f.accent }}>THE NAMES THAT MADE HIM</h2>
        <div className="d8-beef-list">{f.beef.map((b) => (<span key={b} className="d8-beef-tag">{b}</span>))}</div>
      </section>

      <section className="d8-verdict">
        <div className="d8-verdict-kicker">THE VERDICT</div>
        <p className="d8-verdict-text">"{f.verdict}"</p>
      </section>

      {lb !== null && f.gallery && (
        <Lightbox items={f.gallery} index={lb} onClose={() => setLb(null)} onNav={nav} />
      )}
    </div>
  )
}

export default function Design8() {
  const [active, setActive] = useState(null)
  return (
    <div className="d8-root">
      {active ? <Profile fighter={active} onBack={() => setActive(null)} /> : <Roster onPick={setActive} />}
    </div>
  )
}

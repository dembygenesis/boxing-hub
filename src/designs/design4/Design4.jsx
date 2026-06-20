import { useState, useEffect } from 'react'
import { fighters } from '../../data'
import './design4.css'

// Same curated showcase as Design 3 — the new idea here is THE MOMENT
// becomes an image-led block with an honest provenance badge.
const FEATURED = ['broner', 'marquez', 'crawford']

const FOCUS = {
  broner: '50% 22%',
  marquez: '50% 20%',
  crawford: '50% 18%',
}

const roster = FEATURED.map((id) => fighters.find((f) => f.id === id)).filter(Boolean)

function Img({ src, alt, focus, className, fallback }) {
  const [broken, setBroken] = useState(false)
  if (broken || !src) return fallback
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      style={focus ? { objectPosition: focus } : undefined}
      loading="lazy"
      onError={() => setBroken(true)}
    />
  )
}

function Coalesce({ fighter, size }) {
  const fb = (
    <div className="d4-fallback">
      <span style={{ color: fighter.accent }}>
        {fighter.name.split(' ').map((p) => p[0]).join('').slice(0, 2)}
      </span>
    </div>
  )
  return (
    <div className={`d4-coalesce d4-coalesce--${size}`} style={{ '--accent': fighter.accent }}>
      <div className="d4-glow" />
      <Img src={fighter.img} alt={fighter.name} focus={FOCUS[fighter.id]} className="d4-portrait" fallback={fb} />
      <div className="d4-portrait-tint" />
    </div>
  )
}

function Roster({ onPick }) {
  return (
    <div className="d4-roster">
      <header className="d4-masthead">
        <p className="d4-eyebrow">design 4 · the moment, in pictures</p>
        <h1 className="d4-logo">GLOVES</h1>
        <p className="d4-tagline">Every defining moment, backed by a real photo.</p>
      </header>
      <div className="d4-grid">
        {roster.map((f, i) => (
          <button key={f.id} className="d4-card" style={{ '--accent': f.accent, animationDelay: `${i * 120}ms` }} onClick={() => onPick(f)}>
            <Coalesce fighter={f} size="card" />
            <div className="d4-card-copy">
              <div className="d4-card-why">WHY YOU SHOULD CARE</div>
              <div className="d4-card-hook">{f.hook}</div>
              <div className="d4-card-name">{f.name}</div>
              <div className="d4-card-rec">{f.record.w}-{f.record.l}{f.record.d ? `-${f.record.d}` : ''} · {f.record.ko} KO · {f.nick}</div>
            </div>
          </button>
        ))}
      </div>
      <footer className="d4-footer">curated showcase · {roster.length} fighters · every image verified</footer>
    </div>
  )
}

function Stat({ value, label, accent }) {
  return (
    <div className="d4-stat">
      <div className="d4-stat-value" style={{ color: accent }}>{value}</div>
      <div className="d4-stat-label">{label}</div>
    </div>
  )
}

function Moment({ fighter }) {
  const m = fighter.moment
  const badge = m.imgKind === 'actual' ? 'FIGHT PHOTO' : 'THE OPPONENT'
  const mfb = (
    <div className="d4-moment-fallback" style={{ '--accent': fighter.accent }}>
      <span>⚡</span>
    </div>
  )
  return (
    <section className="d4-momentwrap">
      <div className="d4-moment" style={{ '--accent': fighter.accent }}>
        <div className="d4-moment-media">
          <Img src={m.img} alt={m.imgCaption || m.title} className="d4-moment-img" fallback={mfb} />
          <span className="d4-moment-badge">{badge}</span>
          {m.imgCaption && <p className="d4-moment-caption">{m.imgCaption}</p>}
        </div>
        <div className="d4-moment-body">
          <div className="d4-moment-kicker">⚡ THE MOMENT</div>
          <h3 className="d4-moment-title">{m.title}</h3>
          <p className="d4-moment-text">{m.text}</p>
        </div>
      </div>
    </section>
  )
}

function Profile({ fighter, onBack }) {
  useEffect(() => {
    window.scrollTo(0, 0)
    const onKey = (e) => e.key === 'Escape' && onBack()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onBack])

  const f = fighter
  const total = f.record.w + f.record.l + f.record.d
  const koPct = Math.round((f.record.ko / Math.max(f.record.w, 1)) * 100)

  return (
    <div className="d4-profile" style={{ '--accent': f.accent }}>
      <button className="d4-back" onClick={onBack}>← showcase</button>

      <section className="d4-fold">
        <Coalesce fighter={f} size="hero" />
        <div className="d4-fold-copy">
          <div className="d4-fold-kicker" style={{ color: f.accent }}>WHY YOU SHOULD CARE</div>
          <h1 className="d4-fold-hook">{f.hook}</h1>
          <div className="d4-fold-id">
            <span className="d4-fold-name">{f.name}</span>
            <span className="d4-fold-rec">{f.country} · {f.record.w}-{f.record.l}{f.record.d ? `-${f.record.d}` : ''} · {f.record.ko} KO</span>
          </div>
        </div>
        <div className="d4-scrollcue"><span>the full story</span><span className="d4-chevron" style={{ borderColor: f.accent }} /></div>
      </section>

      <section className="d4-story"><p className="d4-story-text">{f.care}</p></section>

      <Moment fighter={f} />

      <section className="d4-stats-bar">
        <Stat value={f.record.w} label="WINS" accent={f.accent} />
        <Stat value={f.record.l} label="LOSSES" accent="#888" />
        <Stat value={f.record.ko} label="KNOCKOUTS" accent={f.accent} />
        <Stat value={`${koPct}%`} label="KO RATE" accent={f.accent} />
        <Stat value={total} label="TOTAL FIGHTS" accent="#888" />
      </section>

      <section className="d4-beef">
        <h2 className="d4-section-kicker" style={{ color: f.accent }}>THE NAMES THAT MADE HIM</h2>
        <div className="d4-beef-list">{f.beef.map((b) => (<span key={b} className="d4-beef-tag">{b}</span>))}</div>
      </section>

      <section className="d4-verdict">
        <div className="d4-verdict-kicker">THE VERDICT</div>
        <p className="d4-verdict-text">"{f.verdict}"</p>
      </section>
    </div>
  )
}

export default function Design4() {
  const [active, setActive] = useState(null)
  return (
    <div className="d4-root">
      {active ? <Profile fighter={active} onBack={() => setActive(null)} /> : <Roster onPick={setActive} />}
    </div>
  )
}

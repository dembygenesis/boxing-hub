import { useState, useEffect } from 'react'
import { fighters } from '../../data'
import './design1.css'

// Poster fallback when a real photo fails to load — initials on a gradient.
function Poster({ name, accent, className }) {
  const initials = name.split(' ').map((p) => p[0]).join('').slice(0, 2)
  return (
    <div
      className={`d1-poster ${className || ''}`}
      style={{ background: `radial-gradient(circle at 30% 20%, ${accent}55, #0a0a0f 70%)` }}
    >
      <span className="d1-poster-initials" style={{ color: accent }}>{initials}</span>
    </div>
  )
}

function Photo({ fighter, className }) {
  const [broken, setBroken] = useState(false)
  if (broken || !fighter.img) return <Poster name={fighter.name} accent={fighter.accent} className={className} />
  return (
    <img
      src={fighter.img}
      alt={fighter.name}
      className={className}
      loading="lazy"
      onError={() => setBroken(true)}
    />
  )
}

function Roster({ onPick }) {
  return (
    <div className="d1-roster">
      <header className="d1-masthead">
        <h1 className="d1-logo">GLOVES</h1>
        <p className="d1-tagline">BoxRec gives you a spreadsheet. We give you a reason to care.</p>
      </header>
      <div className="d1-grid">
        {fighters.map((f, i) => (
          <button
            key={f.id}
            className="d1-card"
            style={{ '--accent': f.accent, animationDelay: `${i * 70}ms` }}
            onClick={() => onPick(f)}
          >
            <div className="d1-card-photo-wrap">
              <Photo fighter={f} className="d1-card-photo" />
              <div className="d1-card-fade" />
            </div>
            <div className="d1-card-body">
              <div className="d1-card-record">{f.record.w}-{f.record.l}{f.record.d ? `-${f.record.d}` : ''} · {f.record.ko} KO</div>
              <div className="d1-card-name">{f.name}</div>
              <div className="d1-card-nick">{f.nick}</div>
              <div className="d1-card-hook">{f.hook}</div>
              <span className="d1-card-cta">WHY YOU SHOULD CARE →</span>
            </div>
          </button>
        ))}
      </div>
      <footer className="d1-footer">stats are boring · stories aren't · {fighters.length} fighters loaded</footer>
    </div>
  )
}

function Stat({ value, label, accent }) {
  return (
    <div className="d1-stat">
      <div className="d1-stat-value" style={{ color: accent }}>{value}</div>
      <div className="d1-stat-label">{label}</div>
    </div>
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
    <div className="d1-profile" style={{ '--accent': f.accent }}>
      <button className="d1-back" onClick={onBack}>← roster</button>

      <section className="d1-hero">
        <div className="d1-hero-photo-wrap">
          <Photo fighter={f} className="d1-hero-photo" />
          <div className="d1-hero-grad" />
        </div>
        <div className="d1-hero-copy">
          <div className="d1-hero-country">{f.country} · {f.division}</div>
          <h1 className="d1-hero-name">{f.name}</h1>
          <div className="d1-hero-nick">{f.nick}</div>
          <p className="d1-hero-hook">{f.hook}</p>
        </div>
      </section>

      <section className="d1-stats-bar">
        <Stat value={f.record.w} label="WINS" accent={f.accent} />
        <Stat value={f.record.l} label="LOSSES" accent="#888" />
        <Stat value={f.record.ko} label="KNOCKOUTS" accent={f.accent} />
        <Stat value={`${koPct}%`} label="KO RATE" accent={f.accent} />
        <Stat value={total} label="TOTAL FIGHTS" accent="#888" />
      </section>

      <section className="d1-why">
        <h2 className="d1-section-kicker" style={{ color: f.accent }}>WHY YOU SHOULD CARE</h2>
        <p className="d1-why-text">{f.care}</p>
      </section>

      <section className="d1-moment">
        <div className="d1-moment-card">
          <div className="d1-moment-kicker">⚡ THE MOMENT</div>
          <h3 className="d1-moment-title">{f.moment.title}</h3>
          <p className="d1-moment-text">{f.moment.text}</p>
        </div>
      </section>

      <section className="d1-beef">
        <h2 className="d1-section-kicker" style={{ color: f.accent }}>THE NAMES THAT MADE HIM</h2>
        <div className="d1-beef-list">
          {f.beef.map((b) => (
            <span key={b} className="d1-beef-tag">{b}</span>
          ))}
        </div>
      </section>

      <section className="d1-verdict">
        <div className="d1-verdict-kicker">THE VERDICT</div>
        <p className="d1-verdict-text">"{f.verdict}"</p>
      </section>
    </div>
  )
}

export default function Design1() {
  const [active, setActive] = useState(null)
  return (
    <div className="d1-root">
      {active
        ? <Profile fighter={active} onBack={() => setActive(null)} />
        : <Roster onPick={setActive} />}
    </div>
  )
}

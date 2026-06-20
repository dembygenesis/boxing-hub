import { useState, useEffect } from 'react'
import { fighters } from '../../data'
import './design2.css'

// Poster fallback when a real photo fails to load — initials on a gradient.
function Poster({ name, accent, className }) {
  const initials = name.split(' ').map((p) => p[0]).join('').slice(0, 2)
  return (
    <div
      className={`d2-poster ${className || ''}`}
      style={{ background: `radial-gradient(circle at 50% 25%, ${accent}55, #08080d 72%)` }}
    >
      <span className="d2-poster-initials" style={{ color: accent }}>{initials}</span>
    </div>
  )
}

function Photo({ fighter, className }) {
  const [broken, setBroken] = useState(false)
  if (broken || !fighter.img) return <Poster name={fighter.name} accent={fighter.accent} className={className} />
  return (
    <img src={fighter.img} alt={fighter.name} className={className} loading="lazy" onError={() => setBroken(true)} />
  )
}

function Roster({ onPick }) {
  return (
    <div className="d2-roster">
      <header className="d2-masthead">
        <p className="d2-eyebrow">no stats first · reasons first</p>
        <h1 className="d2-logo">GLOVES</h1>
        <p className="d2-tagline">Every fighter opens with one question: why should you care?</p>
      </header>
      <div className="d2-grid">
        {fighters.map((f, i) => (
          <button
            key={f.id}
            className="d2-card"
            style={{ '--accent': f.accent, animationDelay: `${i * 60}ms` }}
            onClick={() => onPick(f)}
          >
            <Photo fighter={f} className="d2-card-photo" />
            <div className="d2-card-scrim" />
            <div className="d2-card-body">
              <div className="d2-card-why">WHY YOU SHOULD CARE</div>
              <div className="d2-card-hook">{f.hook}</div>
              <div className="d2-card-name">{f.name} <span>{f.nick}</span></div>
            </div>
          </button>
        ))}
      </div>
      <footer className="d2-footer">stats are boring · stories aren't · {fighters.length} fighters loaded</footer>
    </div>
  )
}

function Stat({ value, label, accent }) {
  return (
    <div className="d2-stat">
      <div className="d2-stat-value" style={{ color: accent }}>{value}</div>
      <div className="d2-stat-label">{label}</div>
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
    <div className="d2-profile" style={{ '--accent': f.accent }}>
      <button className="d2-back" onClick={onBack}>← all fighters</button>

      {/* ABOVE THE FOLD: the WHY hits first. */}
      <section className="d2-fold">
        <div className="d2-fold-photo-wrap">
          <Photo fighter={f} className="d2-fold-photo" />
          <div className="d2-fold-grad" />
        </div>
        <div className="d2-fold-copy">
          <div className="d2-fold-kicker" style={{ color: f.accent }}>WHY YOU SHOULD CARE</div>
          <h1 className="d2-fold-hook">{f.hook}</h1>
          <div className="d2-fold-id">
            <span className="d2-fold-name">{f.name}</span>
            <span className="d2-fold-dot" style={{ background: f.accent }} />
            <span className="d2-fold-rec">{f.record.w}-{f.record.l}{f.record.d ? `-${f.record.d}` : ''} · {f.record.ko} KO</span>
          </div>
        </div>
        <div className="d2-scrollcue">
          <span>the full story</span>
          <span className="d2-chevron" style={{ borderColor: f.accent }} />
        </div>
      </section>

      {/* BELOW THE FOLD: the payoff for scrolling. */}
      <section className="d2-story">
        <p className="d2-story-text">{f.care}</p>
      </section>

      <section className="d2-momentwrap">
        <div className="d2-moment">
          <div className="d2-moment-kicker">⚡ THE MOMENT</div>
          <h3 className="d2-moment-title">{f.moment.title}</h3>
          <p className="d2-moment-text">{f.moment.text}</p>
        </div>
      </section>

      <section className="d2-stats-bar">
        <Stat value={f.record.w} label="WINS" accent={f.accent} />
        <Stat value={f.record.l} label="LOSSES" accent="#888" />
        <Stat value={f.record.ko} label="KNOCKOUTS" accent={f.accent} />
        <Stat value={`${koPct}%`} label="KO RATE" accent={f.accent} />
        <Stat value={total} label="TOTAL FIGHTS" accent="#888" />
      </section>

      <section className="d2-beef">
        <h2 className="d2-section-kicker" style={{ color: f.accent }}>THE NAMES THAT MADE HIM</h2>
        <div className="d2-beef-list">
          {f.beef.map((b) => (<span key={b} className="d2-beef-tag">{b}</span>))}
        </div>
      </section>

      <section className="d2-verdict">
        <div className="d2-verdict-kicker">THE VERDICT</div>
        <p className="d2-verdict-text">"{f.verdict}"</p>
      </section>
    </div>
  )
}

export default function Design2() {
  const [active, setActive] = useState(null)
  return (
    <div className="d2-root">
      {active
        ? <Profile fighter={active} onBack={() => setActive(null)} />
        : <Roster onPick={setActive} />}
    </div>
  )
}

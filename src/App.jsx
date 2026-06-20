import { useState, useEffect } from 'react'
import { fighters } from './data'

// Poster fallback when a real photo fails to load — initials on a gradient.
function Poster({ name, accent, className }) {
  const initials = name.split(' ').map((p) => p[0]).join('').slice(0, 2)
  return (
    <div
      className={`poster ${className || ''}`}
      style={{ background: `radial-gradient(circle at 30% 20%, ${accent}55, #0a0a0f 70%)` }}
    >
      <span className="poster-initials" style={{ color: accent }}>{initials}</span>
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
    <div className="roster">
      <header className="masthead">
        <h1 className="logo">GLOVES</h1>
        <p className="tagline">BoxRec gives you a spreadsheet. We give you a reason to care.</p>
      </header>
      <div className="grid">
        {fighters.map((f, i) => (
          <button
            key={f.id}
            className="card"
            style={{ '--accent': f.accent, animationDelay: `${i * 70}ms` }}
            onClick={() => onPick(f)}
          >
            <div className="card-photo-wrap">
              <Photo fighter={f} className="card-photo" />
              <div className="card-fade" />
            </div>
            <div className="card-body">
              <div className="card-record">{f.record.w}-{f.record.l}{f.record.d ? `-${f.record.d}` : ''} · {f.record.ko} KO</div>
              <div className="card-name">{f.name}</div>
              <div className="card-nick">{f.nick}</div>
              <div className="card-hook">{f.hook}</div>
              <span className="card-cta">WHY YOU SHOULD CARE →</span>
            </div>
          </button>
        ))}
      </div>
      <footer className="footer">stats are boring · stories aren't · {fighters.length} fighters loaded</footer>
    </div>
  )
}

function Stat({ value, label, accent }) {
  return (
    <div className="stat">
      <div className="stat-value" style={{ color: accent }}>{value}</div>
      <div className="stat-label">{label}</div>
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
    <div className="profile" style={{ '--accent': f.accent }}>
      <button className="back" onClick={onBack}>← roster</button>

      <section className="hero">
        <div className="hero-photo-wrap">
          <Photo fighter={f} className="hero-photo" />
          <div className="hero-grad" />
        </div>
        <div className="hero-copy">
          <div className="hero-country">{f.country} · {f.division}</div>
          <h1 className="hero-name">{f.name}</h1>
          <div className="hero-nick">{f.nick}</div>
          <p className="hero-hook">{f.hook}</p>
        </div>
      </section>

      <section className="stats-bar">
        <Stat value={f.record.w} label="WINS" accent={f.accent} />
        <Stat value={f.record.l} label="LOSSES" accent="#888" />
        <Stat value={f.record.ko} label="KNOCKOUTS" accent={f.accent} />
        <Stat value={`${koPct}%`} label="KO RATE" accent={f.accent} />
        <Stat value={total} label="TOTAL FIGHTS" accent="#888" />
      </section>

      <section className="why">
        <h2 className="section-kicker" style={{ color: f.accent }}>WHY YOU SHOULD CARE</h2>
        <p className="why-text">{f.care}</p>
      </section>

      <section className="moment">
        <div className="moment-card">
          <div className="moment-kicker">⚡ THE MOMENT</div>
          <h3 className="moment-title">{f.moment.title}</h3>
          <p className="moment-text">{f.moment.text}</p>
        </div>
      </section>

      <section className="beef">
        <h2 className="section-kicker" style={{ color: f.accent }}>THE NAMES THAT MADE HIM</h2>
        <div className="beef-list">
          {f.beef.map((b) => (
            <span key={b} className="beef-tag">{b}</span>
          ))}
        </div>
      </section>

      <section className="verdict">
        <div className="verdict-kicker">THE VERDICT</div>
        <p className="verdict-text">"{f.verdict}"</p>
      </section>
    </div>
  )
}

export default function App() {
  const [active, setActive] = useState(null)
  return active
    ? <Profile fighter={active} onBack={() => setActive(null)} />
    : <Roster onPick={setActive} />
}

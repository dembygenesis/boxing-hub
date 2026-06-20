import { useState, useEffect } from 'react'
import { fighters } from '../../data'
import './design3.css'

// Design 3 is a curated showcase — we're perfecting the coalescing
// portrait on two fighters first before rolling it out to the roster.
const FEATURED = ['broner', 'marquez', 'crawford']

// Per-fighter focal point so each face sits in the spotlight just right.
const FOCUS = {
  broner: '50% 22%',
  marquez: '50% 20%',
  crawford: '50% 18%',
}

const roster = FEATURED
  .map((id) => fighters.find((f) => f.id === id))
  .filter(Boolean)

// The "coalesce" portrait: the photo is feathered into the background on
// every edge via a mask, sitting on an accent spotlight glow, so the figure
// emerges from the dark instead of living in a hard rectangle.
function Coalesce({ fighter, size }) {
  const [broken, setBroken] = useState(false)
  const focus = FOCUS[fighter.id] || '50% 20%'
  return (
    <div className={`d3-coalesce d3-coalesce--${size}`} style={{ '--accent': fighter.accent }}>
      <div className="d3-glow" />
      {broken || !fighter.img ? (
        <div className="d3-fallback">
          <span style={{ color: fighter.accent }}>
            {fighter.name.split(' ').map((p) => p[0]).join('').slice(0, 2)}
          </span>
        </div>
      ) : (
        <img
          className="d3-portrait"
          src={fighter.img}
          alt={fighter.name}
          style={{ objectPosition: focus }}
          loading="lazy"
          onError={() => setBroken(true)}
        />
      )}
      <div className="d3-portrait-tint" />
    </div>
  )
}

function Roster({ onPick }) {
  return (
    <div className="d3-roster">
      <header className="d3-masthead">
        <p className="d3-eyebrow">design 3 · the perfect coalesce</p>
        <h1 className="d3-logo">GLOVES</h1>
        <p className="d3-tagline">Faces that emerge from the dark. Starting with two.</p>
      </header>
      <div className="d3-grid">
        {roster.map((f, i) => (
          <button
            key={f.id}
            className="d3-card"
            style={{ '--accent': f.accent, animationDelay: `${i * 120}ms` }}
            onClick={() => onPick(f)}
          >
            <Coalesce fighter={f} size="card" />
            <div className="d3-card-copy">
              <div className="d3-card-why">WHY YOU SHOULD CARE</div>
              <div className="d3-card-hook">{f.hook}</div>
              <div className="d3-card-name">{f.name}</div>
              <div className="d3-card-rec">{f.record.w}-{f.record.l}{f.record.d ? `-${f.record.d}` : ''} · {f.record.ko} KO · {f.nick}</div>
            </div>
          </button>
        ))}
      </div>
      <footer className="d3-footer">curated showcase · {roster.length} fighters · more once the look is locked</footer>
    </div>
  )
}

function Stat({ value, label, accent }) {
  return (
    <div className="d3-stat">
      <div className="d3-stat-value" style={{ color: accent }}>{value}</div>
      <div className="d3-stat-label">{label}</div>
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
    <div className="d3-profile" style={{ '--accent': f.accent }}>
      <button className="d3-back" onClick={onBack}>← showcase</button>

      <section className="d3-fold">
        <Coalesce fighter={f} size="hero" />
        <div className="d3-fold-copy">
          <div className="d3-fold-kicker" style={{ color: f.accent }}>WHY YOU SHOULD CARE</div>
          <h1 className="d3-fold-hook">{f.hook}</h1>
          <div className="d3-fold-id">
            <span className="d3-fold-name">{f.name}</span>
            <span className="d3-fold-rec">{f.country} · {f.record.w}-{f.record.l}{f.record.d ? `-${f.record.d}` : ''} · {f.record.ko} KO</span>
          </div>
        </div>
        <div className="d3-scrollcue"><span>the full story</span><span className="d3-chevron" style={{ borderColor: f.accent }} /></div>
      </section>

      <section className="d3-story">
        <p className="d3-story-text">{f.care}</p>
      </section>

      <section className="d3-momentwrap">
        <div className="d3-moment">
          <div className="d3-moment-kicker">⚡ THE MOMENT</div>
          <h3 className="d3-moment-title">{f.moment.title}</h3>
          <p className="d3-moment-text">{f.moment.text}</p>
        </div>
      </section>

      <section className="d3-stats-bar">
        <Stat value={f.record.w} label="WINS" accent={f.accent} />
        <Stat value={f.record.l} label="LOSSES" accent="#888" />
        <Stat value={f.record.ko} label="KNOCKOUTS" accent={f.accent} />
        <Stat value={`${koPct}%`} label="KO RATE" accent={f.accent} />
        <Stat value={total} label="TOTAL FIGHTS" accent="#888" />
      </section>

      <section className="d3-beef">
        <h2 className="d3-section-kicker" style={{ color: f.accent }}>THE NAMES THAT MADE HIM</h2>
        <div className="d3-beef-list">
          {f.beef.map((b) => (<span key={b} className="d3-beef-tag">{b}</span>))}
        </div>
      </section>

      <section className="d3-verdict">
        <div className="d3-verdict-kicker">THE VERDICT</div>
        <p className="d3-verdict-text">"{f.verdict}"</p>
      </section>
    </div>
  )
}

export default function Design3() {
  const [active, setActive] = useState(null)
  return (
    <div className="d3-root">
      {active
        ? <Profile fighter={active} onBack={() => setActive(null)} />
        : <Roster onPick={setActive} />}
    </div>
  )
}

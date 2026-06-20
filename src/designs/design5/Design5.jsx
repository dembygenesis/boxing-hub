import { useState, useEffect } from 'react'
import { fighters } from '../../data'
import './design5.css'

// Design 5 = Design 4's image-led MOMENT, but every image is properly
// credited and linked back to its source — the way a licensed/CC image
// is legally required to be shown. A Getty editorial embed would slot
// into the same <Credit> + media slot later.
const FEATURED = ['broner', 'marquez', 'crawford']

const FOCUS = { broner: '50% 22%', marquez: '50% 20%', crawford: '50% 18%' }

const roster = FEATURED.map((id) => fighters.find((f) => f.id === id)).filter(Boolean)

function Img({ src, alt, focus, className, fallback }) {
  const [broken, setBroken] = useState(false)
  if (broken || !src) return fallback
  return (
    <img className={className} src={src} alt={alt}
      style={focus ? { objectPosition: focus } : undefined}
      loading="lazy" onError={() => setBroken(true)} />
  )
}

// The license-compliant credit line. Links back to the source page.
function Credit({ credit, variant }) {
  if (!credit) return null
  return (
    <div className={`d5-credit d5-credit--${variant || 'inline'}`}>
      <span className="d5-credit-cam">📷</span>
      <span className="d5-credit-text">
        {credit.author}
        {' · '}
        {credit.source
          ? <a href={credit.source} target="_blank" rel="noopener noreferrer">{credit.license}</a>
          : credit.license}
      </span>
    </div>
  )
}

function Coalesce({ fighter, size }) {
  const fb = (
    <div className="d5-fallback"><span style={{ color: fighter.accent }}>
      {fighter.name.split(' ').map((p) => p[0]).join('').slice(0, 2)}
    </span></div>
  )
  return (
    <div className={`d5-coalesce d5-coalesce--${size}`} style={{ '--accent': fighter.accent }}>
      <div className="d5-glow" />
      <Img src={fighter.img} alt={fighter.name} focus={FOCUS[fighter.id]} className="d5-portrait" fallback={fb} />
      <div className="d5-portrait-tint" />
    </div>
  )
}

function Roster({ onPick }) {
  return (
    <div className="d5-roster">
      <header className="d5-masthead">
        <p className="d5-eyebrow">design 5 · credited & linked</p>
        <h1 className="d5-logo">GLOVES</h1>
        <p className="d5-tagline">Every photo sourced, credited, and linked back. No stolen pixels.</p>
      </header>
      <div className="d5-grid">
        {roster.map((f, i) => (
          <button key={f.id} className="d5-card" style={{ '--accent': f.accent, animationDelay: `${i * 120}ms` }} onClick={() => onPick(f)}>
            <Coalesce fighter={f} size="card" />
            <div className="d5-card-copy">
              <div className="d5-card-why">WHY YOU SHOULD CARE</div>
              <div className="d5-card-hook">{f.hook}</div>
              <div className="d5-card-name">{f.name}</div>
              <div className="d5-card-rec">{f.record.w}-{f.record.l}{f.record.d ? `-${f.record.d}` : ''} · {f.record.ko} KO · {f.nick}</div>
            </div>
          </button>
        ))}
      </div>
      <footer className="d5-footer">curated showcase · {roster.length} fighters · all images CC / public domain, attributed</footer>
    </div>
  )
}

function Stat({ value, label, accent }) {
  return (
    <div className="d5-stat">
      <div className="d5-stat-value" style={{ color: accent }}>{value}</div>
      <div className="d5-stat-label">{label}</div>
    </div>
  )
}

function Moment({ fighter }) {
  const m = fighter.moment
  const badge = m.imgKind === 'actual' ? 'FIGHT PHOTO' : 'THE OPPONENT'
  const mfb = (
    <div className="d5-moment-fallback" style={{ '--accent': fighter.accent }}><span>⚡</span></div>
  )
  return (
    <section className="d5-momentwrap">
      <div className="d5-moment" style={{ '--accent': fighter.accent }}>
        <div className="d5-moment-media">
          <Img src={m.img} alt={m.imgCaption || m.title} className="d5-moment-img" fallback={mfb} />
          <span className="d5-moment-badge">{badge}</span>
          <Credit credit={m.imgCredit} variant="overlay" />
        </div>
        <div className="d5-moment-body">
          <div className="d5-moment-kicker">⚡ THE MOMENT</div>
          <h3 className="d5-moment-title">{m.title}</h3>
          <p className="d5-moment-text">{m.text}</p>
          {m.imgCaption && <p className="d5-moment-cap">{m.imgCaption}</p>}
        </div>
      </div>
      <p className="d5-moment-note">
        Want the actual KO frame? It's a copyrighted press photo — drop a Getty
        editorial embed into this slot and the credit line below it stays the same.
      </p>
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
    <div className="d5-profile" style={{ '--accent': f.accent }}>
      <button className="d5-back" onClick={onBack}>← showcase</button>

      <section className="d5-fold">
        <Coalesce fighter={f} size="hero" />
        <div className="d5-fold-copy">
          <div className="d5-fold-kicker" style={{ color: f.accent }}>WHY YOU SHOULD CARE</div>
          <h1 className="d5-fold-hook">{f.hook}</h1>
          <div className="d5-fold-id">
            <span className="d5-fold-name">{f.name}</span>
            <span className="d5-fold-rec">{f.country} · {f.record.w}-{f.record.l}{f.record.d ? `-${f.record.d}` : ''} · {f.record.ko} KO</span>
          </div>
          <Credit credit={f.imgCredit} variant="hero" />
        </div>
        <div className="d5-scrollcue"><span>the full story</span><span className="d5-chevron" style={{ borderColor: f.accent }} /></div>
      </section>

      <section className="d5-story"><p className="d5-story-text">{f.care}</p></section>

      <Moment fighter={f} />

      <section className="d5-stats-bar">
        <Stat value={f.record.w} label="WINS" accent={f.accent} />
        <Stat value={f.record.l} label="LOSSES" accent="#888" />
        <Stat value={f.record.ko} label="KNOCKOUTS" accent={f.accent} />
        <Stat value={`${koPct}%`} label="KO RATE" accent={f.accent} />
        <Stat value={total} label="TOTAL FIGHTS" accent="#888" />
      </section>

      <section className="d5-beef">
        <h2 className="d5-section-kicker" style={{ color: f.accent }}>THE NAMES THAT MADE HIM</h2>
        <div className="d5-beef-list">{f.beef.map((b) => (<span key={b} className="d5-beef-tag">{b}</span>))}</div>
      </section>

      <section className="d5-verdict">
        <div className="d5-verdict-kicker">THE VERDICT</div>
        <p className="d5-verdict-text">"{f.verdict}"</p>
      </section>
    </div>
  )
}

export default function Design5() {
  const [active, setActive] = useState(null)
  return (
    <div className="d5-root">
      {active ? <Profile fighter={active} onBack={() => setActive(null)} /> : <Roster onPick={setActive} />}
    </div>
  )
}

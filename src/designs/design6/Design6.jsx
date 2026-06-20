import { useState, useEffect } from 'react'
import { fighters } from '../../data'
import './design6.css'

// Design 6 = Design 5 + a real Getty Images editorial-embed slot.
// Getty embed codes are signed by Getty (id + sig from their "Embed"
// button) and can't be fabricated — so this builds the working slot:
// paste a real embed and it renders live + credits Getty; with none,
// it falls back to the credited CC image from Design 5.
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

function Credit({ credit, variant }) {
  if (!credit) return null
  return (
    <div className={`d6-credit d6-credit--${variant || 'inline'}`}>
      <span className="d6-credit-cam">📷</span>
      <span className="d6-credit-text">
        {credit.author}
        {credit.license ? <>{' · '}{credit.source
          ? <a href={credit.source} target="_blank" rel="noopener noreferrer">{credit.license}</a>
          : credit.license}</> : null}
      </span>
    </div>
  )
}

function Coalesce({ fighter, size }) {
  const fb = (<div className="d6-fallback"><span style={{ color: fighter.accent }}>
    {fighter.name.split(' ').map((p) => p[0]).join('').slice(0, 2)}</span></div>)
  return (
    <div className={`d6-coalesce d6-coalesce--${size}`} style={{ '--accent': fighter.accent }}>
      <div className="d6-glow" />
      <Img src={fighter.img} alt={fighter.name} focus={FOCUS[fighter.id]} className="d6-portrait" fallback={fb} />
      <div className="d6-portrait-tint" />
    </div>
  )
}

function Roster({ onPick }) {
  return (
    <div className="d6-roster">
      <header className="d6-masthead">
        <p className="d6-eyebrow">design 6 · getty embed slot</p>
        <h1 className="d6-logo">GLOVES</h1>
        <p className="d6-tagline">The real moment, the legal way — Getty editorial embeds, credited.</p>
      </header>
      <div className="d6-grid">
        {roster.map((f, i) => (
          <button key={f.id} className="d6-card" style={{ '--accent': f.accent, animationDelay: `${i * 120}ms` }} onClick={() => onPick(f)}>
            <Coalesce fighter={f} size="card" />
            <div className="d6-card-copy">
              <div className="d6-card-why">WHY YOU SHOULD CARE</div>
              <div className="d6-card-hook">{f.hook}</div>
              <div className="d6-card-name">{f.name}</div>
              <div className="d6-card-rec">{f.record.w}-{f.record.l}{f.record.d ? `-${f.record.d}` : ''} · {f.record.ko} KO · {f.nick}</div>
            </div>
          </button>
        ))}
      </div>
      <footer className="d6-footer">curated showcase · paste a Getty embed on any MOMENT to see the real frame</footer>
    </div>
  )
}

function Stat({ value, label, accent }) {
  return (
    <div className="d6-stat">
      <div className="d6-stat-value" style={{ color: accent }}>{value}</div>
      <div className="d6-stat-label">{label}</div>
    </div>
  )
}

const BADGES = { poster: 'FIGHT POSTER', actual: 'FIGHT PHOTO', subject: 'THE OPPONENT' }

function Moment({ fighter }) {
  const m = fighter.moment
  // Prefer the real, sourced moment image (self-hosted in /public/moments);
  // fall back to the credited CC photo when there isn't one.
  const img = m.realImg || m.img
  const kind = m.realImg ? m.realImgKind : m.imgKind
  const caption = m.realImg ? m.realImgCaption : m.imgCaption
  const credit = m.realImg ? m.realImgCredit : m.imgCredit
  const badge = BADGES[kind] || 'THE MOMENT'

  const mfb = (<div className="d6-moment-fallback" style={{ '--accent': fighter.accent }}><span>⚡</span></div>)

  return (
    <section className="d6-momentwrap">
      <div className="d6-moment" style={{ '--accent': fighter.accent }}>
        <div className="d6-moment-media">
          <Img src={img} alt={caption || m.title} className={`d6-moment-img ${kind === 'poster' ? 'd6-moment-img--poster' : ''}`} fallback={mfb} />
          <span className="d6-moment-badge">{badge}</span>
          <Credit credit={credit} variant="overlay" />
        </div>
        <div className="d6-moment-body">
          <div className="d6-moment-kicker">⚡ THE MOMENT</div>
          <h3 className="d6-moment-title">{m.title}</h3>
          <p className="d6-moment-text">{m.text}</p>
          {caption && <p className="d6-moment-cap">{caption}</p>}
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
    <div className="d6-profile" style={{ '--accent': f.accent }}>
      <button className="d6-back" onClick={onBack}>← showcase</button>

      <section className="d6-fold">
        <Coalesce fighter={f} size="hero" />
        <div className="d6-fold-copy">
          <div className="d6-fold-kicker" style={{ color: f.accent }}>WHY YOU SHOULD CARE</div>
          <h1 className="d6-fold-hook">{f.hook}</h1>
          <div className="d6-fold-id">
            <span className="d6-fold-name">{f.name}</span>
            <span className="d6-fold-rec">{f.country} · {f.record.w}-{f.record.l}{f.record.d ? `-${f.record.d}` : ''} · {f.record.ko} KO</span>
          </div>
          <Credit credit={f.imgCredit} variant="hero" />
        </div>
        <div className="d6-scrollcue"><span>the full story</span><span className="d6-chevron" style={{ borderColor: f.accent }} /></div>
      </section>

      <section className="d6-story"><p className="d6-story-text">{f.care}</p></section>

      <Moment fighter={f} />

      <section className="d6-stats-bar">
        <Stat value={f.record.w} label="WINS" accent={f.accent} />
        <Stat value={f.record.l} label="LOSSES" accent="#888" />
        <Stat value={f.record.ko} label="KNOCKOUTS" accent={f.accent} />
        <Stat value={`${koPct}%`} label="KO RATE" accent={f.accent} />
        <Stat value={total} label="TOTAL FIGHTS" accent="#888" />
      </section>

      <section className="d6-beef">
        <h2 className="d6-section-kicker" style={{ color: f.accent }}>THE NAMES THAT MADE HIM</h2>
        <div className="d6-beef-list">{f.beef.map((b) => (<span key={b} className="d6-beef-tag">{b}</span>))}</div>
      </section>

      <section className="d6-verdict">
        <div className="d6-verdict-kicker">THE VERDICT</div>
        <p className="d6-verdict-text">"{f.verdict}"</p>
      </section>
    </div>
  )
}

export default function Design6() {
  const [active, setActive] = useState(null)
  return (
    <div className="d6-root">
      {active ? <Profile fighter={active} onBack={() => setActive(null)} /> : <Roster onPick={setActive} />}
    </div>
  )
}

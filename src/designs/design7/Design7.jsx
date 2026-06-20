import { useState, useEffect } from 'react'
import { fighters } from '../../data'
import './design7.css'

// Design 7 = the full roster, each with its real, verified, self-hosted
// MOMENT image (sourced + eyeballed by hand, stored in /public/moments).
// Where no free moment photo exists (Tank, Naseem) it falls back to the
// fighter's file portrait, honestly badged.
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
    <div className={`d7-credit d7-credit--${variant || 'inline'}`}>
      <span className="d7-credit-cam">📷</span>
      <span className="d7-credit-text">
        {credit.author}{credit.license ? <>{' · '}{credit.source
          ? <a href={credit.source} target="_blank" rel="noopener noreferrer">{credit.license}</a>
          : credit.license}</> : null}
      </span>
    </div>
  )
}

function Coalesce({ fighter, size }) {
  const fb = (<div className="d7-fallback"><span style={{ color: fighter.accent }}>
    {fighter.name.split(' ').map((p) => p[0]).join('').slice(0, 2)}</span></div>)
  return (
    <div className={`d7-coalesce d7-coalesce--${size}`} style={{ '--accent': fighter.accent }}>
      <div className="d7-glow" />
      <Img src={fighter.img} alt={fighter.name} focus={FOCUS[fighter.id]} className="d7-portrait" fallback={fb} />
      <div className="d7-portrait-tint" />
    </div>
  )
}

function Roster({ onPick }) {
  return (
    <div className="d7-roster">
      <header className="d7-masthead">
        <p className="d7-eyebrow">design 7 · full card, real moments</p>
        <h1 className="d7-logo">GLOVES</h1>
        <p className="d7-tagline">The whole roster — every defining moment, the real photo, verified by eye.</p>
      </header>
      <div className="d7-grid">
        {fighters.map((f, i) => {
          const mm = resolveMoment(f)
          return (
            <button key={f.id} className="d7-card" style={{ '--accent': f.accent, animationDelay: `${i * 60}ms` }} onClick={() => onPick(f)}>
              <Coalesce fighter={f} size="card" />
              <div className="d7-card-copy">
                <div className="d7-card-why">WHY YOU SHOULD CARE</div>
                <div className="d7-card-hook">{f.hook}</div>
                <div className="d7-card-name">{f.name}</div>
                <div className="d7-card-moment">⚡ {f.moment.title} · <span>{BADGES[mm.kind]}</span></div>
              </div>
            </button>
          )
        })}
      </div>
      <footer className="d7-footer">stats are boring · stories aren't · {fighters.length} fighters, real moments</footer>
    </div>
  )
}

function Stat({ value, label, accent }) {
  return (
    <div className="d7-stat">
      <div className="d7-stat-value" style={{ color: accent }}>{value}</div>
      <div className="d7-stat-label">{label}</div>
    </div>
  )
}

function Moment({ fighter }) {
  const m = fighter.moment
  const { img, kind, caption, credit } = resolveMoment(fighter)
  const badge = BADGES[kind] || 'THE MOMENT'
  const mfb = (<div className="d7-moment-fallback" style={{ '--accent': fighter.accent }}><span>⚡</span></div>)
  return (
    <section className="d7-momentwrap">
      <div className="d7-moment" style={{ '--accent': fighter.accent }}>
        <div className="d7-moment-media">
          <Img src={img} alt={caption || m.title} className={`d7-moment-img ${kind === 'poster' ? 'd7-moment-img--poster' : ''}`} fallback={mfb} />
          <span className="d7-moment-badge">{badge}</span>
          <Credit credit={credit} variant="overlay" />
        </div>
        <div className="d7-moment-body">
          <div className="d7-moment-kicker">⚡ THE MOMENT</div>
          <h3 className="d7-moment-title">{m.title}</h3>
          <p className="d7-moment-text">{m.text}</p>
          {caption && <p className="d7-moment-cap">{caption}</p>}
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
    <div className="d7-profile" style={{ '--accent': f.accent }}>
      <button className="d7-back" onClick={onBack}>← full card</button>

      <section className="d7-fold">
        <Coalesce fighter={f} size="hero" />
        <div className="d7-fold-copy">
          <div className="d7-fold-kicker" style={{ color: f.accent }}>WHY YOU SHOULD CARE</div>
          <h1 className="d7-fold-hook">{f.hook}</h1>
          <div className="d7-fold-id">
            <span className="d7-fold-name">{f.name}</span>
            <span className="d7-fold-rec">{f.country} · {f.record.w}-{f.record.l}{f.record.d ? `-${f.record.d}` : ''} · {f.record.ko} KO</span>
          </div>
        </div>
        <div className="d7-scrollcue"><span>the full story</span><span className="d7-chevron" style={{ borderColor: f.accent }} /></div>
      </section>

      <section className="d7-story"><p className="d7-story-text">{f.care}</p></section>

      <Moment fighter={f} />

      <section className="d7-stats-bar">
        <Stat value={f.record.w} label="WINS" accent={f.accent} />
        <Stat value={f.record.l} label="LOSSES" accent="#888" />
        <Stat value={f.record.ko} label="KNOCKOUTS" accent={f.accent} />
        <Stat value={`${koPct}%`} label="KO RATE" accent={f.accent} />
        <Stat value={total} label="TOTAL FIGHTS" accent="#888" />
      </section>

      <section className="d7-beef">
        <h2 className="d7-section-kicker" style={{ color: f.accent }}>THE NAMES THAT MADE HIM</h2>
        <div className="d7-beef-list">{f.beef.map((b) => (<span key={b} className="d7-beef-tag">{b}</span>))}</div>
      </section>

      <section className="d7-verdict">
        <div className="d7-verdict-kicker">THE VERDICT</div>
        <p className="d7-verdict-text">"{f.verdict}"</p>
      </section>
    </div>
  )
}

export default function Design7() {
  const [active, setActive] = useState(null)
  return (
    <div className="d7-root">
      {active ? <Profile fighter={active} onBack={() => setActive(null)} /> : <Roster onPick={setActive} />}
    </div>
  )
}

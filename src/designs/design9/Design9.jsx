import { useState, useEffect } from 'react'
import { fighters } from '../../data'
import './design9.css'

// Design 9 = Design 8's arc, finished. After the round-by-round war comes
// an EPILOGUE — how the story ended — with only the stats that still
// matter (the heavy stat-bar is gone). Then it rests, then it asks
// "who's next" to carry the wave into the next fighter. Márquez-focused.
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

function Img({ src, alt, focus, className, fallback }) {
  const [broken, setBroken] = useState(false)
  if (broken || !src) return fallback
  return <img className={className} src={src} alt={alt} style={focus ? { objectPosition: focus } : undefined} loading="lazy" onError={() => setBroken(true)} />
}

function Credit({ credit, variant }) {
  if (!credit) return null
  return (
    <div className={`d9-credit d9-credit--${variant || 'inline'}`}>
      <span className="d9-credit-cam">📷</span>
      <span className="d9-credit-text">
        {credit.author}{credit.license ? <>{' · '}{credit.source
          ? <a href={credit.source} target="_blank" rel="noopener noreferrer">{credit.license}</a> : credit.license}</> : null}
      </span>
    </div>
  )
}

function Coalesce({ fighter, size }) {
  const fb = (<div className="d9-fallback"><span style={{ color: fighter.accent }}>
    {fighter.name.split(' ').map((p) => p[0]).join('').slice(0, 2)}</span></div>)
  return (
    <div className={`d9-coalesce d9-coalesce--${size}`} style={{ '--accent': fighter.accent }}>
      <div className="d9-glow" />
      <Img src={fighter.img} alt={fighter.name} focus={FOCUS[fighter.id]} className="d9-portrait" fallback={fb} />
      <div className="d9-portrait-tint" />
    </div>
  )
}

function Roster({ onPick }) {
  return (
    <div className="d9-roster">
      <header className="d9-masthead">
        <p className="d9-eyebrow">design 9 · rise · peak · finality</p>
        <h1 className="d9-logo">GLOVES</h1>
        <p className="d9-tagline">Mementos of fighters — their peak, and how it ended.</p>
      </header>
      <div className="d9-grid">
        {fighters.map((f, i) => (
          <button key={f.id} className="d9-card" style={{ '--accent': f.accent, animationDelay: `${i * 60}ms` }} onClick={() => onPick(f)}>
            <Coalesce fighter={f} size="card" />
            <div className="d9-card-copy">
              <div className="d9-card-why">WHY YOU SHOULD CARE</div>
              <div className="d9-card-hook">{f.hook}</div>
              <div className="d9-card-name">{f.name}</div>
              <div className="d9-card-moment">⚡ {f.moment.title}{f.epilogue ? ' · ⌛ FULL STORY' : ''}</div>
            </div>
          </button>
        ))}
      </div>
      <footer className="d9-footer">stats are boring · stories aren't · {fighters.length} fighters</footer>
    </div>
  )
}

function Moment({ fighter }) {
  const m = fighter.moment
  const { img, kind, caption, credit } = resolveMoment(fighter)
  const badge = BADGES[kind] || 'THE MOMENT'
  const mfb = (<div className="d9-moment-fallback" style={{ '--accent': fighter.accent }}><span>⚡</span></div>)
  return (
    <section className="d9-momentwrap">
      <div className="d9-moment" style={{ '--accent': fighter.accent }}>
        <div className="d9-moment-head">
          <div className="d9-moment-kicker">⚡ THE MOMENT</div>
          <h3 className="d9-moment-title">{m.title}</h3>
          <p className="d9-moment-text">{m.text}</p>
        </div>
        <figure className="d9-moment-figure">
          <div className="d9-moment-imgwrap">
            <Img src={img} alt={caption || m.title} className="d9-moment-img" fallback={mfb} />
            <span className="d9-moment-badge">{badge}</span>
          </div>
          <figcaption className="d9-moment-cap">{caption}<Credit credit={credit} variant="cap" /></figcaption>
        </figure>
      </div>
    </section>
  )
}

function Gallery({ fighter, onOpen }) {
  const g = fighter.gallery
  if (!g?.length) return null
  return (
    <section className="d9-gallery" style={{ '--accent': fighter.accent }}>
      <h2 className="d9-gallery-kicker" style={{ color: fighter.accent }}>ROUND BY ROUND</h2>
      <p className="d9-gallery-sub">The whole war, in order. Tap any frame to browse.</p>
      <div className="d9-gallery-grid">
        {g.map((item, i) => (
          <button key={i} className="d9-gallery-card" onClick={() => onOpen(i)}>
            <div className="d9-gallery-imgwrap">
              <img className="d9-gallery-img" src={item.img} alt={item.caption} loading="lazy" />
              <span className="d9-gallery-round">{item.round}</span>
            </div>
            <p className="d9-gallery-cap">{item.caption}</p>
          </button>
        ))}
      </div>
    </section>
  )
}

// THE FINALITY — how the story ended. Minimal stats, woven in.
function Epilogue({ fighter }) {
  const e = fighter.epilogue
  if (!e) return null
  return (
    <section className="d9-epilogue" style={{ '--accent': fighter.accent }}>
      <div className="d9-epi-rule" />
      <h2 className="d9-epi-kicker">{e.kicker}</h2>
      <div className="d9-epi-chapters">
        {e.chapters.map((c, i) => (
          <div key={i} className="d9-epi-chapter">
            <span className="d9-epi-tag">{c.tag}</span>
            <p className="d9-epi-text">{c.text}</p>
          </div>
        ))}
      </div>
      <div className="d9-epi-highlights">
        {e.highlights.map((h, i) => (
          <div key={i} className="d9-epi-stat">
            <div className="d9-epi-stat-value" style={{ color: fighter.accent }}>{h.value}</div>
            <div className="d9-epi-stat-label">{h.label}</div>
          </div>
        ))}
      </div>
      <p className="d9-epi-closing">{e.closing}</p>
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
    <section className="d9-mini">
      {stats.map((s, i) => (
        <div key={i} className="d9-mini-stat">
          <span className="d9-mini-value" style={{ color: f.accent }}>{s.value}</span>
          <span className="d9-mini-label">{s.label}</span>
        </div>
      ))}
    </section>
  )
}

function WhoNext({ onBack }) {
  return (
    <section className="d9-whonext" onClick={onBack}>
      <div className="d9-whonext-line" />
      <p className="d9-whonext-sub">that one's settled.</p>
      <h2 className="d9-whonext-title">WHO'S NEXT?</h2>
      <span className="d9-whonext-cta">← back to the roster</span>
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
    <div className="d9-lb" onClick={onClose}>
      <button className="d9-lb-close" onClick={onClose}>✕</button>
      <button className="d9-lb-nav d9-lb-prev" onClick={(e) => { e.stopPropagation(); onNav(-1) }}>‹</button>
      <figure className="d9-lb-figure" onClick={(e) => e.stopPropagation()}>
        <span className="d9-lb-round">{item.round}</span>
        <img className="d9-lb-img" src={item.img} alt={item.caption} />
        <figcaption className="d9-lb-cap">{item.caption}<Credit credit={item.credit} variant="cap" /><span className="d9-lb-count">{index + 1} / {items.length}</span></figcaption>
      </figure>
      <button className="d9-lb-nav d9-lb-next" onClick={(e) => { e.stopPropagation(); onNav(1) }}>›</button>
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
  const nav = (d) => setLb((i) => (i + d + f.gallery.length) % f.gallery.length)

  return (
    <div className="d9-profile" style={{ '--accent': f.accent }}>
      <button className="d9-back" onClick={onBack}>← roster</button>

      <section className="d9-fold">
        <Coalesce fighter={f} size="hero" />
        <div className="d9-fold-copy">
          <div className="d9-fold-kicker" style={{ color: f.accent }}>WHY YOU SHOULD CARE</div>
          <h1 className="d9-fold-hook">{f.hook}</h1>
          <div className="d9-fold-id">
            <span className="d9-fold-name">{f.name}</span>
            <span className="d9-fold-rec">{f.country} · {f.division}</span>
          </div>
        </div>
        <div className="d9-scrollcue"><span>the full story</span><span className="d9-chevron" style={{ borderColor: f.accent }} /></div>
      </section>

      <section className="d9-story"><p className="d9-story-text">{f.care}</p></section>

      <Moment fighter={f} />
      <Gallery fighter={f} onOpen={setLb} />

      <section className="d9-beef">
        <h2 className="d9-section-kicker" style={{ color: f.accent }}>THE NAMES THAT MADE HIM</h2>
        <div className="d9-beef-list">{f.beef.map((b) => (<span key={b} className="d9-beef-tag">{b}</span>))}</div>
      </section>

      {f.epilogue
        ? <Epilogue fighter={f} />
        : <><MiniStats fighter={f} />
            <section className="d9-verdict"><div className="d9-verdict-kicker">THE VERDICT</div><p className="d9-verdict-text">"{f.verdict}"</p></section></>}

      <WhoNext onBack={onBack} />

      {lb !== null && f.gallery && <Lightbox items={f.gallery} index={lb} onClose={() => setLb(null)} onNav={nav} />}
    </div>
  )
}

export default function Design9() {
  const [active, setActive] = useState(null)
  return (
    <div className="d9-root">
      {active ? <Profile fighter={active} onBack={() => setActive(null)} /> : <Roster onPick={setActive} />}
    </div>
  )
}

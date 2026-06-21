import { useState } from 'react'
import { fighters } from '../../data'
import { Roster, FighterProfile } from '../shared/storyKit'

// Design 13 = Design 12's componentized story, but the fighters are now a
// CONNECTED, LOOPING feed. From any profile you swipe left/right (or use the
// arrow keys / edge buttons) to move through the whole roster, wrapping back
// to the start. Built on the same <storyKit> — just passing onPrev/onNext.
export default function Design13() {
  const [idx, setIdx] = useState(null) // null = roster
  const n = fighters.length

  return (
    <div className="sk-root">
      {idx === null
        ? <Roster onPick={(f) => setIdx(fighters.findIndex((x) => x.id === f.id))} />
        : <FighterProfile
            key={fighters[idx].id}
            fighter={fighters[idx]}
            onBack={() => setIdx(null)}
            onPrev={() => setIdx((i) => (i - 1 + n) % n)}
            onNext={() => setIdx((i) => (i + 1) % n)}
          />}
    </div>
  )
}

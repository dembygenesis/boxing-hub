import { useState } from 'react'
import { Roster, FighterProfile } from '../shared/storyKit'

// Design 12 = the whole roster gets the full Márquez treatment
// (round-by-round gallery + memento ending), now built from the
// shared <storyKit> components instead of a copy-pasted tree.
// This file is deliberately tiny — all the UI lives in the kit.
export default function Design12() {
  const [active, setActive] = useState(null)
  return (
    <div className="sk-root">
      {active
        ? <FighterProfile fighter={active} onBack={() => setActive(null)} />
        : <Roster onPick={setActive} />}
    </div>
  )
}

import Design1 from './design1/Design1.jsx'
import Design2 from './design2/Design2.jsx'
import Design3 from './design3/Design3.jsx'
import Design4 from './design4/Design4.jsx'
import Design5 from './design5/Design5.jsx'
import Design6 from './design6/Design6.jsx'
import Design7 from './design7/Design7.jsx'
import Design8 from './design8/Design8.jsx'
import Design9 from './design9/Design9.jsx'
import Design10 from './design10/Design10.jsx'
import Design11 from './design11/Design11.jsx'
import Design12 from './design12/Design12.jsx'
import Design13 from './design13/Design13.jsx'

// ============================================================
//  DESIGN REGISTRY
//  Each iteration is a frozen snapshot. We NEVER edit an old
//  design — we add a new entry so the evolution stays visible.
//
//  To add iteration N:
//    1. Copy src/designs/design1/ -> src/designs/designN/
//    2. Rename the component + prefix its CSS classes `dN-`
//    3. Add an entry below (newest first is fine — `current`
//       flag drives the default selection)
// ============================================================

export const designs = [
  {
    id: 'design1',
    label: 'Design 1',
    title: 'GLOVES — Cinematic Profiles',
    date: '2026-06-20',
    note: 'Fight-poster roster → full-bleed dramatic fighter pages.',
    current: false,
    Component: Design1,
  },
  {
    id: 'design2',
    label: 'Design 2',
    title: 'WHY-First — Hook Above the Fold',
    date: '2026-06-20',
    note: 'The reason-to-care fills the first screen. Stats are the reward for scrolling.',
    current: false,
    Component: Design2,
  },
  {
    id: 'design3',
    label: 'Design 3',
    title: 'The Perfect Coalesce',
    date: '2026-06-20',
    note: 'Portrait feathers into the dark on every edge. Curated to Broner + Márquez.',
    current: false,
    Component: Design3,
  },
  {
    id: 'design4',
    label: 'Design 4',
    title: 'The Moment, In Pictures',
    date: '2026-06-20',
    note: 'THE MOMENT becomes an image-led block. Real photos, verified, honestly badged.',
    current: false,
    Component: Design4,
  },
  {
    id: 'design5',
    label: 'Design 5',
    title: 'Credited & Linked',
    date: '2026-06-20',
    note: 'Every image carries a license-compliant credit line, linked to source.',
    current: false,
    Component: Design5,
  },
  {
    id: 'design6',
    label: 'Design 6',
    title: 'Getty Embed Slot',
    date: '2026-06-20',
    note: 'Real Getty editorial-embed slot on THE MOMENT — paste a code, it renders, credited.',
    current: false,
    Component: Design6,
  },
  {
    id: 'design7',
    label: 'Design 7',
    title: 'Full Card — Real Moments',
    date: '2026-06-20',
    note: 'Whole roster. Each MOMENT shows the real, verified, self-hosted photo (Ali KO, Tyson, posters…).',
    current: false,
    Component: Design7,
  },
  {
    id: 'design8',
    label: 'Design 8',
    title: 'Full Frame + Round-by-Round',
    date: '2026-06-21',
    note: 'Uncropped vertical MOMENT + a browseable round-by-round gallery (lightbox) for Márquez–Pacquiao IV.',
    current: false,
    Component: Design8,
  },
  {
    id: 'design9',
    label: 'Design 9',
    title: 'Rise · Peak · Finality',
    date: '2026-06-21',
    note: 'Full arc for Márquez: war → epilogue (how it ended, minimal stats) → settle → "who\'s next".',
    current: false,
    Component: Design9,
  },
  {
    id: 'design10',
    label: 'Design 10',
    title: 'The Memento Ending',
    date: '2026-06-21',
    note: 'After the war: a breath, then a story-told paragraph that ends the career — stats woven in, no boxes.',
    current: false,
    Component: Design10,
  },
  {
    id: 'design11',
    label: 'Design 11',
    title: 'The Memento, Clean',
    date: '2026-06-21',
    note: 'Dropped "names" + "who\'s next". Moment widened to gallery width. Closing line dialed back to just-above the prose.',
    current: false,
    Component: Design11,
  },
  {
    id: 'design12',
    label: 'Design 12',
    title: 'Full Roster · Componentized',
    date: '2026-06-21',
    note: 'Every fighter gets the full treatment — round-by-round gallery + memento ending. Built from shared <storyKit> components.',
    current: false,
    Component: Design12,
  },
  {
    id: 'design13',
    label: 'Design 13',
    title: 'Connected Feed · Swipe Loop',
    date: '2026-06-21',
    note: 'Fighters connected into a looping feed — swipe / arrow-keys / edge-buttons through the whole roster. Sidebar hidden on mobile.',
    current: true,
    Component: Design13,
  },
]

export const defaultDesignId =
  (designs.find((d) => d.current) || designs[designs.length - 1]).id

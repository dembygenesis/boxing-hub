import { useState } from 'react'
import { designs, defaultDesignId } from './designs/registry'

export default function App() {
  const [activeId, setActiveId] = useState(defaultDesignId)
  const [collapsed, setCollapsed] = useState(false)
  const active = designs.find((d) => d.id === activeId) || designs[0]
  const Active = active.Component

  return (
    <div className={`shell ${collapsed ? 'is-collapsed' : ''}`}>
      <aside className="sidebar">
        <div className="sidebar-head">
          <span className="sidebar-brand">🥊 ITERATIONS</span>
          <button
            className="sidebar-toggle"
            onClick={() => setCollapsed((c) => !c)}
            title={collapsed ? 'Expand' : 'Collapse'}
          >
            {collapsed ? '»' : '«'}
          </button>
        </div>

        <nav className="sidebar-nav">
          {[...designs].reverse().map((d) => (
            <button
              key={d.id}
              className={`sidebar-item ${d.id === activeId ? 'is-active' : ''}`}
              onClick={() => setActiveId(d.id)}
            >
              <span className="sidebar-item-label">{d.label}</span>
              <span className="sidebar-item-title">{d.title}</span>
              <span className="sidebar-item-meta">
                {d.date}{d.current ? ' · latest' : ''}
              </span>
              {d.note && <span className="sidebar-item-note">{d.note}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-foot">
          Same data, evolving design.<br />
          New idea = new entry, never an overwrite.
        </div>
      </aside>

      <main className="stage" key={activeId}>
        <Active />
      </main>
    </div>
  )
}

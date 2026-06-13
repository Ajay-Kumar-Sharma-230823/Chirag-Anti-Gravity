'use client'
import { Search, Bell, ChevronDown, X, Moon, Sun, Building2 } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

const DOMAINS = [
  { id: 'lending',      label: 'Lending',       dot: 'var(--accent)' },
  { id: 'hiring',       label: 'Hiring',         dot: 'var(--c-green)' },
  { id: 'insurance',    label: 'Insurance',      dot: 'var(--c-blue)' },
  { id: 'scholarships', label: 'Scholarships',   dot: 'var(--c-purple)' },
  { id: 'govbenefits',  label: 'Gov Benefits',   dot: 'var(--c-yellow)' },
  { id: 'healthcare',   label: 'Healthcare',     dot: 'var(--c-red)' },
]

const NOTIFS = [
  { text: 'Gender bias detected in lending model',     time: '2m ago',  type: 'critical' },
  { text: 'EU AI Act compliance deadline in 47 days',  time: '1h ago',  type: 'warning' },
  { text: 'Audit report generated successfully',       time: '3h ago',  type: 'success' },
]

export default function TopBar() {
  const [domain, setDomain]     = useState(DOMAINS[0])
  const [showDomain, setShowDomain]   = useState(false)
  const [showNotif, setShowNotif]     = useState(false)
  const [search, setSearch]           = useState('')
  const [isDark, setIsDark]           = useState(true)

  const domainRef = useRef<HTMLDivElement>(null)
  const notifRef  = useRef<HTMLDivElement>(null)

  /* sync theme class */
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.remove('light')
    } else {
      document.documentElement.classList.add('light')
    }
  }, [isDark])

  /* close dropdowns on outside click */
  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (domainRef.current && !domainRef.current.contains(e.target as Node)) setShowDomain(false)
      if (notifRef.current  && !notifRef.current.contains(e.target as Node))  setShowNotif(false)
    }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  const notifColor = (t: string) =>
    t === 'critical' ? 'var(--c-red)' : t === 'warning' ? 'var(--c-yellow)' : 'var(--c-green)'

  return (
    <header className="topbar">

      {/* Breadcrumb */}
      <div className="tb-breadcrumb">
        <span className="tb-bc-base">Workspace</span>
        <span className="tb-bc-sep">/</span>
        <span className="tb-bc-cur">Dashboard</span>
      </div>

      {/* Search */}
      <div className="tb-search">
        <Search size={13} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search bias, compliance, RBI…"
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', padding: 0 }}
          >
            <X size={12} />
          </button>
        )}
      </div>

      {/* Right actions */}
      <div className="tb-actions">

        {/* Domain */}
        <div ref={domainRef} style={{ position: 'relative' }}>
          <button className="tb-pill" onClick={() => setShowDomain(!showDomain)}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: domain.dot, display: 'block', flexShrink: 0 }} />
            <span>{domain.label}</span>
            <ChevronDown size={11} style={{ transition: 'transform 0.2s', transform: showDomain ? 'rotate(180deg)' : 'none' }} />
          </button>
          {showDomain && (
            <div className="dropdown" style={{ minWidth: 180 }}>
              <div className="dropdown-hd">
                <span style={{ fontSize: 9.5, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                  Active Domain
                </span>
              </div>
              {DOMAINS.map(d => (
                <div
                  key={d.id}
                  className={`dropdown-row ${domain.id === d.id ? 'active' : ''}`}
                  onClick={() => { setDomain(d); setShowDomain(false) }}
                >
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: d.dot, display: 'block', flexShrink: 0 }} />
                  {d.label}
                  {domain.id === d.id && (
                    <span style={{ marginLeft: 'auto', fontSize: 10, fontWeight: 700, color: 'var(--accent)' }}>●</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div ref={notifRef} style={{ position: 'relative' }}>
          <button className="tb-icon" onClick={() => setShowNotif(!showNotif)}>
            <Bell size={14} />
            <span className="tb-notif-dot" />
          </button>
          {showNotif && (
            <div className="dropdown" style={{ width: 310, right: 0 }}>
              <div className="dropdown-hd" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>Notifications</span>
                <span className="badge badge-danger">3 new</span>
              </div>
              {NOTIFS.map((n, i) => (
                <div
                  key={i}
                  className="dropdown-row"
                  style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4, padding: '10px 10px' }}
                >
                  <span style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.4 }}>{n.text}</span>
                  <span style={{ fontSize: 10.5, fontWeight: 600, color: notifColor(n.type) }}>{n.time}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Theme toggle */}
        <div
          className="tb-theme"
          onClick={() => setIsDark(!isDark)}
          title={isDark ? 'Switch to Light (Brown & Cream)' : 'Switch to Dark (Black & White)'}
        >
          <div className="tb-theme-knob">
            {isDark
              ? <Moon size={10} color="white" strokeWidth={2} />
              : <Sun  size={10} color="white" strokeWidth={2} />
            }
          </div>
        </div>

        {/* Avatar */}
        <div className="tb-avatar">AK</div>
      </div>
    </header>
  )
}

'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Upload, Package, Users, Zap, FlipHorizontal2,
  TrendingUp, Network, DollarSign, Sliders, BarChart3, Shield,
  FileText, Brain, GitCompare, UserCheck, AlertTriangle,
  ChevronLeft, ChevronRight, Settings
} from 'lucide-react'
import { useState } from 'react'

const NAV = [
  {
    label: 'Overview',
    items: [
      { href: '/dashboard', label: 'Executive Dashboard', icon: LayoutDashboard },
    ]
  },
  {
    label: 'Model Setup',
    items: [
      { href: '/model-ingestion', label: 'Model Ingestion',  icon: Upload },
      { href: '/domain-packs',   label: 'Domain Packs',     icon: Package },
    ]
  },
  {
    label: 'Simulation',
    items: [
      { href: '/personas',    label: 'Persona Explorer',   icon: Users },
      { href: '/crash-test',  label: 'Crash Test',         icon: Zap },
      { href: '/doppelganger',label: 'Doppelgänger Lab',   icon: FlipHorizontal2 },
      { href: '/simulation',  label: 'Simulation Engine',  icon: TrendingUp },
      { href: '/scenarios',   label: 'Scenario Simulator', icon: GitCompare },
    ]
  },
  {
    label: 'Analysis',
    items: [
      { href: '/multi-agent',      label: 'Multi-Agent AI',   icon: Network },
      { href: '/bias-dollar',      label: 'Bias → Dollar',    icon: DollarSign },
      { href: '/policy-lab',       label: 'Policy Lab',       icon: Sliders },
      { href: '/model-comparison', label: 'Model Comparison', icon: BarChart3 },
      { href: '/explainability',   label: 'Explainable AI',   icon: Brain },
      { href: '/risk-command',     label: 'Risk Command',     icon: AlertTriangle },
    ]
  },
  {
    label: 'Governance',
    items: [
      { href: '/compliance',  label: 'Compliance Hub',      icon: Shield },
      { href: '/intervention',label: 'Intervention Engine', icon: UserCheck },
      { href: '/audit-report',label: 'Audit Report',        icon: FileText },
    ]
  },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>

      {/* ── Logo ── */}
      <div className="sb-logo">
        <div className="sb-logo-mark">
          {/* Diamond / layers icon */}
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 9l10 7 10-7-10-7z" stroke="white" strokeWidth="2" strokeLinejoin="round" fill="rgba(255,255,255,0.18)"/>
            <path d="M2 14l10 8 10-8" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
          </svg>
        </div>

        <div className="sb-wordmark">
          <div className="sb-title">DecisionTwin</div>
          <div className="sb-sub">AI Governance</div>
        </div>

        <button
          className="sb-collapse"
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={11} /> : <ChevronLeft size={11} />}
        </button>
      </div>

      {/* ── Navigation ── */}
      <nav className="sb-nav">
        {NAV.map(group => (
          <div key={group.label} className="sb-section">
            <div className="sb-section-label">{group.label}</div>
            {group.items.map(item => {
              const Icon = item.icon
              const active = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`sb-link ${active ? 'active' : ''}`}
                  title={collapsed ? item.label : undefined}
                >
                  <div className="sb-icon">
                    <Icon
                      size={15}
                      strokeWidth={active ? 2.3 : 1.8}
                      style={{ color: active ? 'var(--accent)' : 'var(--text-muted)' }}
                    />
                  </div>
                  <span className="sb-label">{item.label}</span>
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* ── Footer ── */}
      <div className="sb-footer">
        {!collapsed && (
          <div style={{ padding: '2px 4px 10px', display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'flex-end' }}>
            <span style={{ fontSize: 9.5, color: 'var(--text-muted)', letterSpacing: '1px', textTransform: 'uppercase' }}>v2.0 Enterprise</span>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--c-green)', display: 'block', boxShadow: '0 0 6px var(--c-green)' }} />
          </div>
        )}
        <div className="sb-user">
          <div className="sb-avatar">AK</div>
          <div className="sb-user-text">
            <div className="sb-user-name">Ajay Kumar</div>
            <div className="sb-user-role">Admin · Enterprise</div>
          </div>
          {!collapsed && (
            <Settings size={13} style={{ color: 'var(--text-muted)', flexShrink: 0, marginLeft: 'auto' }} />
          )}
        </div>
      </div>
    </aside>
  )
}

'use client'
import AppLayout from '@/components/layout/AppLayout'
import { useState } from 'react'
import { Package, CheckCircle, Lock, ChevronRight, Download, Star } from 'lucide-react'

const DOMAIN_PACKS = [
  {
    id: 'lending',
    name: 'Lending & Credit',
    emoji: '🏦',
    desc: 'Complete fairness toolkit for credit scoring, loan approval, and financial risk models',
    color: '#06B6D4',
    metrics: 24,
    frameworks: ['RBI DL Guidelines', 'DPDP Act', 'Equal Credit Opportunity'],
    features: ['Credit Score Bias Auditor', 'Debt-to-Income Analyzer', 'Demographic Parity Scanner', 'Fair Lending Report'],
    installed: true,
    version: '2.4.0',
  },
  {
    id: 'hiring',
    name: 'Hiring & Recruitment',
    emoji: '👔',
    desc: 'HR bias detection for resume screening, interview scoring, and candidate shortlisting',
    color: '#8B5CF6',
    metrics: 18,
    frameworks: ['Equal Employment Opportunity', 'EEOC Guidelines', 'India Labour Laws'],
    features: ['Resume Bias Detector', 'Interview Score Analyzer', 'Gender Pay Gap Estimator', 'DEI Compliance Report'],
    installed: false,
    version: '1.8.2',
  },
  {
    id: 'insurance',
    name: 'Insurance Underwriting',
    emoji: '🛡️',
    desc: 'Fairness audit suite for premium calculation, claims processing, and coverage decisions',
    color: '#22C55E',
    metrics: 21,
    frameworks: ['IRDAI Regulations', 'EU Solvency II', 'Fair Insurance Practices'],
    features: ['Premium Bias Scanner', 'Claims Disparity Analyzer', 'Actuarial Fairness Report', 'Protected Group Coverage'],
    installed: true,
    version: '2.1.1',
  },
  {
    id: 'healthcare',
    name: 'Healthcare Screening',
    emoji: '🏥',
    desc: 'Medical AI governance for diagnostic models, treatment recommendations, and patient triage',
    color: '#EF4444',
    metrics: 31,
    frameworks: ['CDSCO Guidelines', 'HIPAA Fairness', 'WHO AI Health Ethics'],
    features: ['Diagnostic Bias Audit', 'Treatment Disparity Scan', 'Clinical AI Explainer', 'Patient Equity Dashboard'],
    installed: false,
    version: '1.2.0',
  },
  {
    id: 'scholarships',
    name: 'Scholarships & Education',
    emoji: '🎓',
    desc: 'Equity analysis for scholarship allocation, admissions, and academic performance prediction',
    color: '#F59E0B',
    metrics: 16,
    frameworks: ['NEP 2020 Guidelines', 'SC/ST/OBC Reservation Policy', 'UGC Equity Framework'],
    features: ['Admission Bias Detector', 'Scholarship Equity Scanner', 'First-Gen Student Analyzer', 'Reservation Compliance'],
    installed: true,
    version: '1.5.3',
  },
  {
    id: 'government',
    name: 'Government Benefits',
    emoji: '🏛️',
    desc: 'Algorithmic accountability for social welfare, subsidy allocation, and public service decisions',
    color: '#3B82F6',
    metrics: 27,
    frameworks: ['Digital India Governance', 'PM-KISAN Fairness', 'RTI Compliance', 'Social Justice Guidelines'],
    features: ['Welfare Disparity Report', 'Subsidy Eligibility Audit', 'Rural-Urban Equity Scan', 'PM Scheme Fairness'],
    installed: false,
    version: '1.0.1',
  },
]

export default function DomainPacks() {
  const [selected, setSelected] = useState<string | null>('lending')
  const [installing, setInstalling] = useState<string | null>(null)
  const [installed, setInstalled] = useState(new Set(['lending', 'insurance', 'scholarships']))

  const install = (id: string) => {
    setInstalling(id)
    setTimeout(() => {
      setInstalled(prev => new Set([...prev, id]))
      setInstalling(null)
    }, 1800)
  }

  const activePack = DOMAIN_PACKS.find(p => p.id === selected)

  return (
    <AppLayout>
      <div className="page-enter">
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>Domain Packs</h1>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Industry-specific fairness toolkits with pre-built metrics, frameworks, and compliance checks</p>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 24 }}>
          {[
            { label: 'Available Packs', value: DOMAIN_PACKS.length, color: 'var(--cyan)', accent: 'cyan' },
            { label: 'Installed', value: installed.size, color: '#22C55E', accent: 'green' },
            { label: 'Total Metrics', value: DOMAIN_PACKS.filter(p=>installed.has(p.id)).reduce((s,p)=>s+p.metrics,0), color: '#F59E0B', accent: 'yellow' },
            { label: 'Frameworks Covered', value: '14+', color: '#8B5CF6', accent: 'white' },
          ].map((k, i) => (
            <div key={i} className={`kpi-card ${k.accent}`} style={{ padding: '14px 16px' }}>
              <div className="kpi-label">{k.label}</div>
              <div className="kpi-value" style={{ fontSize: 24, color: k.color }}>{k.value}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 20 }}>
          {/* Pack grid */}
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
              {DOMAIN_PACKS.map(pack => {
                const isInstalled = installed.has(pack.id)
                const isInstalling = installing === pack.id
                return (
                  <div
                    key={pack.id}
                    className="glass-card"
                    onClick={() => setSelected(pack.id)}
                    style={{
                      padding: 20, cursor: 'pointer',
                      borderColor: selected === pack.id ? pack.color : 'var(--border)',
                      boxShadow: selected === pack.id ? `0 0 20px ${pack.color}20` : 'none',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                      <span style={{ fontSize: 26 }}>{pack.emoji}</span>
                      <div>
                        <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)' }}>{pack.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>v{pack.version} · {pack.metrics} metrics</div>
                      </div>
                      {isInstalled && (
                        <div style={{ marginLeft: 'auto' }}>
                          <CheckCircle size={16} style={{ color: '#22C55E' }} />
                        </div>
                      )}
                    </div>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: 14 }}>{pack.desc}</p>
                    <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
                      {pack.frameworks.slice(0, 2).map(f => (
                        <span key={f} className="badge badge-info" style={{ fontSize: 10 }}>{f.split(' ')[0]}</span>
                      ))}
                    </div>
                    <button
                      className={isInstalled ? 'btn-ghost' : 'btn-primary'}
                      style={{ width: '100%', fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}
                      onClick={e => { e.stopPropagation(); if (!isInstalled) install(pack.id) }}
                      disabled={isInstalling}
                    >
                      {isInstalling
                        ? <><span className="spinner" /> Installing...</>
                        : isInstalled
                          ? <><CheckCircle size={13} /> Installed</>
                          : <><Download size={13} /> Install Pack</>}
                    </button>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Detail panel */}
          {activePack && (
            <div className="glass-card" style={{ padding: 22, height: 'fit-content', position: 'sticky', top: 20, borderColor: activePack.color, boxShadow: `0 0 30px ${activePack.color}15` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18, paddingBottom: 18, borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontSize: 32 }}>{activePack.emoji}</span>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)' }}>{activePack.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>v{activePack.version}</div>
                </div>
              </div>

              <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: 18 }}>{activePack.desc}</p>

              <div style={{ marginBottom: 18 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 10, letterSpacing: '0.5px' }}>INCLUDED FEATURES</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {activePack.features.map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Star size={11} style={{ color: activePack.color, flexShrink: 0 }} />
                      <span style={{ fontSize: 12.5, color: 'var(--text-dim)' }}>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: 18 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 10, letterSpacing: '0.5px' }}>REGULATORY FRAMEWORKS</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                  {activePack.frameworks.map(f => (
                    <span key={f} className="badge" style={{ fontSize: 10.5, color: activePack.color, background: `${activePack.color}12`, border: `1px solid ${activePack.color}30` }}>{f}</span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  className="btn-primary"
                  style={{ flex: 1, fontSize: 12 }}
                  onClick={() => { if (!installed.has(activePack.id)) install(activePack.id) }}
                  disabled={installed.has(activePack.id) || installing === activePack.id}
                >
                  {installed.has(activePack.id) ? '✓ Installed' : installing === activePack.id ? 'Installing...' : 'Install Pack'}
                </button>
                <button className="btn-ghost" style={{ flex: 1, fontSize: 12 }}>View Docs</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  )
}

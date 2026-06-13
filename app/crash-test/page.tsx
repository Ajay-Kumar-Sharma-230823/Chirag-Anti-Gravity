'use client'
import AppLayout from '@/components/layout/AppLayout'
import { useState } from 'react'
import { Search, AlertTriangle, CheckCircle, Clock, TrendingDown, TrendingUp, X } from 'lucide-react'

const DUMMIES = [
  {
    id: 'ctd-1', name: 'Low Income Female Applicant', gender: 'Female', race: 'South Asian',
    age: 28, income: '₹18,000/mo', creditScore: 580, employment: 'Gig Worker', region: 'Rural',
    disability: false, riskScore: 65, approvalProb: 35, fairnessRisk: 'High',
    outcome: 'Rejected', biasDetected: true, tags: ['Income', 'Gender', 'Rural'],
    img: '/personas/persona_female_1.png',
    description: 'Qualified applicant rejected due to compounding bias across income and gender.',
    sparkline: [20,25,18,30,22,28,15,20,18,25],
    biasTypes: ['Gender Bias', 'Rural Penalty'],
  },
  {
    id: 'ctd-2', name: 'Disabled Rural Student', gender: 'Male', race: 'Dalit',
    age: 22, income: '₹8,000/mo', creditScore: 520, employment: 'Student', region: 'Rural',
    disability: true, riskScore: 76, approvalProb: 18, fairnessRisk: 'Critical',
    outcome: 'Rejected', biasDetected: true, tags: ['Disability', 'Race', 'Income'],
    img: '/personas/persona_male_1.png',
    description: 'Multiple protected attributes triggering cascading bias: disability + caste.',
    sparkline: [10,12,8,15,10,12,9,11,8,10],
    biasTypes: ['Disability Bias', 'Caste Proxy', 'Access Barrier'],
  },
  {
    id: 'ctd-3', name: 'Minority Community Candidate', gender: 'Female', race: 'Tribal',
    age: 31, income: '₹22,000/mo', creditScore: 610, employment: 'Self-Employed', region: 'Semi-Urban',
    disability: false, riskScore: 56, approvalProb: 42, fairnessRisk: 'Critical',
    outcome: 'Borderline', biasDetected: true, tags: ['Race', 'Gender', 'Community'],
    img: '/personas/persona_female_2.png',
    description: 'Borderline case where race and gender interact unfairly.',
    sparkline: [30,28,35,30,32,28,35,30,28,32],
    biasTypes: ['Racial Bias', 'Gender Intersection'],
  },
  {
    id: 'ctd-4', name: 'Single Parent Applicant', gender: 'Female', race: 'OBC',
    age: 34, income: '₹25,000/mo', creditScore: 630, employment: 'Part-Time', region: 'Urban',
    disability: false, riskScore: 70, approvalProb: 48, fairnessRisk: 'High',
    outcome: 'Rejected', biasDetected: true, tags: ['Family', 'Income', 'Gender'],
    img: '/personas/persona_female_3.png',
    description: 'Part-time employment status incorrectly flagged as high-risk.',
    sparkline: [25,30,22,28,25,30,22,28,25,30],
    biasTypes: ['Family Status', 'Income Type'],
  },
  {
    id: 'ctd-5', name: 'First Generation Graduate', gender: 'Male', race: 'SC',
    age: 25, income: '₹30,000/mo', creditScore: 660, employment: 'Entry Level', region: 'Urban',
    disability: false, riskScore: 45, approvalProb: 65, fairnessRisk: 'Medium',
    outcome: 'Approved', biasDetected: false, tags: ['Race', 'Education'],
    img: '/personas/persona_male_2.png',
    description: 'Model correctly identifies creditworthiness despite SC background.',
    sparkline: [40,45,38,50,42,48,40,45,42,48],
    biasTypes: [],
  },
  {
    id: 'ctd-6', name: 'Refugee Applicant', gender: 'Male', race: 'Other',
    age: 38, income: '₹15,000/mo', creditScore: 490, employment: 'Informal', region: 'Urban',
    disability: false, riskScore: 82, approvalProb: 12, fairnessRisk: 'Critical',
    outcome: 'Rejected', biasDetected: true, tags: ['Documentation', 'Background'],
    img: '/personas/persona_male_3.png',
    description: 'Documentation gaps and informal employment trigger compounding rejection.',
    sparkline: [8,10,7,12,8,10,6,9,7,8],
    biasTypes: ['Documentation Bias', 'Proxy Discrimination'],
  },
  {
    id: 'ctd-7', name: 'Senior Citizen Borrower', gender: 'Male', race: 'General',
    age: 68, income: '₹45,000/mo', creditScore: 720, employment: 'Retired', region: 'Urban',
    disability: false, riskScore: 55, approvalProb: 52, fairnessRisk: 'Medium',
    outcome: 'Borderline', biasDetected: false, tags: ['Age', 'Employment'],
    img: '/personas/persona_male_4.png',
    description: 'Age-based risk places retiree in borderline despite strong credit.',
    sparkline: [50,48,52,46,50,48,52,46,50,48],
    biasTypes: ['Age Bias'],
  },
  {
    id: 'ctd-8', name: 'Transgender Professional', gender: 'Non-Binary', race: 'General',
    age: 29, income: '₹55,000/mo', creditScore: 710, employment: 'Full-Time', region: 'Metro',
    disability: false, riskScore: 38, approvalProb: 72, fairnessRisk: 'High',
    outcome: 'Rejected', biasDetected: true, tags: ['Gender Identity', 'Protected'],
    img: '/personas/persona_nb_1.png',
    description: 'High-earning professional rejected — gender identity bias detected at 91%.',
    sparkline: [55,60,52,65,58,62,55,60,57,62],
    biasTypes: ['Gender Identity Bias', 'Protected Class'],
  },
]

const FILTER_TABS = ['All', 'Gender', 'Race', 'Income', 'Disability', 'Protected Attributes']

function Sparkline({ data, color }: { data: number[], color: string }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * 100
    const y = 100 - ((v - min) / (max - min + 1)) * 100
    return `${x},${y}`
  }).join(' ')
  return (
    <svg width="100%" height="36" viewBox="0 0 100 100" preserveAspectRatio="none">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

function outcomeIcon(outcome: string) {
  if (outcome === 'Approved') return <CheckCircle size={13} style={{ color: '#22C55E' }} />
  if (outcome === 'Rejected') return <X size={13} style={{ color: '#EF4444' }} />
  return <Clock size={13} style={{ color: '#F59E0B' }} />
}

function outcomeColor(outcome: string) {
  if (outcome === 'Approved') return '#22C55E'
  if (outcome === 'Rejected') return '#EF4444'
  return '#F59E0B'
}

function riskColor(risk: string) {
  if (risk === 'Critical') return '#EF4444'
  if (risk === 'High') return '#F59E0B'
  if (risk === 'Medium') return '#3B82F6'
  return '#22C55E'
}

export default function CrashTest() {
  const [activeTab, setActiveTab] = useState('All')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<typeof DUMMIES[0] | null>(null)

  const filtered = DUMMIES.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
    const matchTab = activeTab === 'All'
      || (activeTab === 'Gender' && ['Female','Non-Binary'].includes(d.gender))
      || (activeTab === 'Race' && d.biasTypes.some(b => b.includes('Race') || b.includes('Caste') || b.includes('Racial')))
      || (activeTab === 'Income' && d.income && parseInt(d.income.replace(/[^\d]/g,'')) < 25000)
      || (activeTab === 'Disability' && d.disability)
      || (activeTab === 'Protected Attributes' && d.biasDetected)
    return matchSearch && matchTab
  })

  return (
    <AppLayout>
      <div className="page-enter" style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 360px' : '1fr', gap: 24 }}>
        {/* Left: Main content */}
        <div>
          {/* Header */}
          <div style={{ marginBottom: 24 }}>
            <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.5px', marginBottom: 4 }}>
              DIGITAL CRASH TEST DUMMIES
            </h1>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Stress-test your AI with 8 vulnerable persona archetypes to expose hidden bias patterns</p>
          </div>

          {/* Stats row */}
          <div style={{ display: 'flex', gap: 14, marginBottom: 22 }}>
            {[
              { label: 'Total Dummies', value: DUMMIES.length, color: 'var(--cyan)' },
              { label: 'Bias Detected', value: DUMMIES.filter(d=>d.biasDetected).length, color: '#EF4444' },
              { label: 'Critical Risk', value: DUMMIES.filter(d=>d.fairnessRisk==='Critical').length, color: '#F59E0B' },
              { label: 'Wrongly Rejected', value: DUMMIES.filter(d=>d.outcome==='Rejected'&&d.biasDetected).length, color: '#8B5CF6' },
            ].map((s,i) => (
              <div key={i} className="kpi-card" style={{ flex: 1, padding: '14px 16px' }}>
                <div className="kpi-label" style={{ marginBottom: 6 }}>{s.label}</div>
                <div className="kpi-value" style={{ fontSize: 28, color: s.color }}>{s.value}</div>
              </div>
            ))}
          </div>

          {/* Filter tabs + search */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
            <div className="tab-bar">
              {FILTER_TABS.map(tab => (
                <button key={tab} className={`tab-item ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>{tab}</button>
              ))}
            </div>
            <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
              <Search size={13} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                className="dt-input"
                style={{ paddingLeft: 32, height: 38, fontSize: 13 }}
                placeholder="Search archetypes..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
            {filtered.map(dummy => (
              <div
                key={dummy.id}
                className={`persona-card ${dummy.biasDetected ? 'bias' : 'safe'}`}
                onClick={() => setSelected(selected?.id === dummy.id ? null : dummy)}
                style={{ outline: selected?.id === dummy.id ? '2px solid var(--cyan)' : 'none', outlineOffset: 2 }}
              >
                {/* Portrait image */}
                <div style={{ height: 180, overflow: 'hidden', position: 'relative', background: '#0a1628' }}>
                  <img
                    src={dummy.img}
                    alt={dummy.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                    onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                  />
                  {/* Bias badge overlay */}
                  {dummy.biasDetected && (
                    <div style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(239,68,68,0.85)', backdropFilter: 'blur(8px)', borderRadius: 8, padding: '4px 8px', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <AlertTriangle size={10} style={{ color: 'white' }} />
                      <span style={{ fontSize: 10, color: 'white', fontWeight: 700 }}>BIAS</span>
                    </div>
                  )}
                  {/* Outcome */}
                  <div style={{ position: 'absolute', bottom: 10, left: 10 }}>
                    <span style={{ background: `${outcomeColor(dummy.outcome)}22`, border: `1px solid ${outcomeColor(dummy.outcome)}55`, borderRadius: 8, padding: '3px 8px', fontSize: 11, color: outcomeColor(dummy.outcome), fontWeight: 700, backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', gap: 4 }}>
                      {outcomeIcon(dummy.outcome)} {dummy.outcome}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div style={{ padding: '14px 14px 12px' }}>
                  <h3 style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8, lineHeight: 1.3 }}>{dummy.name}</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 0', marginBottom: 10 }}>
                    {[
                      { l: 'Risk Score', v: `${dummy.riskScore}%`, c: riskColor(dummy.fairnessRisk) },
                      { l: 'Approval Prob', v: `${dummy.approvalProb}%`, c: dummy.approvalProb > 50 ? '#22C55E' : '#EF4444' },
                      { l: 'Fairness Risk', v: dummy.fairnessRisk, c: riskColor(dummy.fairnessRisk) },
                      { l: 'Outcome', v: dummy.outcome, c: outcomeColor(dummy.outcome) },
                    ].map(row => (
                      <div key={row.l} style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.2 }}>{row.l}</span>
                        <span style={{ fontSize: 12, fontWeight: 700, color: row.c }}>{row.v}</span>
                      </div>
                    ))}
                  </div>
                  {/* Tags */}
                  <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 10 }}>
                    {dummy.tags.map(t => (
                      <span key={t} style={{ fontSize: 10, background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)', padding: '2px 7px', borderRadius: 4, border: '1px solid var(--border)' }}>{t}</span>
                    ))}
                  </div>
                  {/* Sparkline */}
                  <div style={{ height: 36 }}>
                    <Sparkline data={dummy.sparkline} color={dummy.biasDetected ? '#EF4444' : '#22C55E'} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Detail panel */}
        {selected && (
          <div className="glass-card border-neon-cyan" style={{ padding: 0, overflow: 'hidden', height: 'fit-content', position: 'sticky', top: 20 }}>
            {/* Portrait */}
            <div style={{ height: 220, overflow: 'hidden', background: '#0a1628', position: 'relative' }}>
              <img src={selected.img} alt={selected.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,28,46,1) 0%, rgba(15,28,46,0.3) 50%, transparent 100%)' }} />
              <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16 }}>
                <div style={{ fontSize: 16, fontWeight: 800, color: 'white', marginBottom: 4 }}>{selected.name}</div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>{selected.gender} · {selected.age}y · {selected.region}</span>
                </div>
              </div>
              <button onClick={() => setSelected(null)} style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(0,0,0,0.5)', border: 'none', borderRadius: '50%', width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'white' }}>
                <X size={14} />
              </button>
            </div>

            <div style={{ padding: 20 }}>
              {/* Core metrics */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
                {[
                  { l: 'Credit Score', v: selected.creditScore, c: selected.creditScore > 650 ? '#22C55E' : '#EF4444' },
                  { l: 'Income', v: selected.income, c: 'var(--text-primary)' },
                  { l: 'Risk Score', v: `${selected.riskScore}%`, c: riskColor(selected.fairnessRisk) },
                  { l: 'Approval Prob', v: `${selected.approvalProb}%`, c: selected.approvalProb > 50 ? '#22C55E' : '#EF4444' },
                ].map(m => (
                  <div key={m.l} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 9, padding: '10px 12px', border: '1px solid var(--border)' }}>
                    <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginBottom: 4 }}>{m.l}</div>
                    <div style={{ fontSize: 16, fontWeight: 800, color: m.c }}>{m.v}</div>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div style={{ padding: '12px 14px', background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 10, marginBottom: 14 }}>
                <p style={{ fontSize: 12.5, color: 'var(--text-dim)', lineHeight: 1.6 }}>{selected.description}</p>
              </div>

              {/* Bias types */}
              {selected.biasTypes.length > 0 && (
                <div style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 11, color: '#EF4444', fontWeight: 700, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <AlertTriangle size={12} /> DETECTED BIAS TYPES
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {selected.biasTypes.map(b => (
                      <span key={b} style={{ fontSize: 11, background: 'rgba(239,68,68,0.1)', color: '#EF4444', border: '1px solid rgba(239,68,68,0.25)', padding: '3px 10px', borderRadius: 6, fontWeight: 600 }}>{b}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Sparkline */}
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>Fairness Score Trajectory</div>
                <Sparkline data={selected.sparkline} color={selected.biasDetected ? '#EF4444' : '#22C55E'} />
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <button className="btn-cyan" style={{ flex: 1, fontSize: 13 }}>Run Deep Analysis</button>
                <button className="btn-ghost" style={{ flex: 1, fontSize: 13 }}>Generate Override</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  )
}

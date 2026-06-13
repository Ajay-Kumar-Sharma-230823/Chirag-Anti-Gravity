'use client'
import AppLayout from '@/components/layout/AppLayout'
import { complianceFrameworks, getGapAnalysis } from '@/lib/compliance'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar
} from 'recharts'
import { useState } from 'react'
import { CheckCircle, XCircle, AlertCircle, ChevronRight, Download, Zap, ExternalLink } from 'lucide-react'

const HEATMAP_ROWS = ['0–5%', '5–15%', '15–30%', '30–50%', '>50%']
const HEATMAP_COLS = ['Score', 'Race', 'Gender', 'FT', 'Region', 'Poison', 'Noise', 'Status', 'Other']

// Deterministic heatmap colors
const HEAT_MATRIX = [
  ['red','yellow','green','green','blue','red','yellow','green','blue'],
  ['yellow','red','yellow','green','green','yellow','green','blue','yellow'],
  ['green','green','green','yellow','red','green','green','yellow','green'],
  ['blue','green','yellow','green','green','blue','yellow','green','blue'],
  ['green','blue','green','blue','green','yellow','green','blue','green'],
]
const HEAT_COLORS: Record<string, string> = { red:'#EF4444', yellow:'#F59E0B', green:'#22C55E', blue:'#3B82F6' }
const HEAT_PCT = [
  [38,21,76,96,13,18,38,21,76],
  [25,68,34,56,92,25,68,34,56],
  [70,45,81,32,47,70,45,81,32],
  [15,89,23,67,55,15,89,23,67],
  [50,33,74,44,62,50,33,74,44],
]

const complianceTimeline = [
  { stage: 'RBI Digital Lending', rbi: 45, niti: 30, eu: 25 },
  { stage: 'Notice', rbi: 55, niti: 42, eu: 35 },
  { stage: 'Documentation', rbi: 62, niti: 55, eu: 40 },
  { stage: 'Testable', rbi: 70, niti: 65, eu: 52 },
  { stage: 'Sectoral', rbi: 75, niti: 75, eu: 60 },
  { stage: 'Operational', rbi: 80, niti: 82, eu: 65 },
  { stage: 'Enhance', rbi: 82, niti: 88, eu: 70 },
  { stage: 'License', rbi: 82, niti: 91, eu: 65 },
]

const FEED_ITEMS = [
  { type: 'critical', text: 'EU AI Act high-risk category activated for credit scoring models', time: '2m ago' },
  { text: 'RBI Digital Lending audit window opens September 30', time: '1h ago', type: 'warning' },
  { text: 'DPDP Act data minimization gap identified and flagged', time: '3h ago', type: 'warning' },
  { text: 'ISO 42001 AI Governance Framework — PASS confirmed', time: '1d ago', type: 'success' },
]

function StatusIcon({ status }: { status: string }) {
  if (status === 'pass') return <CheckCircle size={15} style={{ color: '#22C55E', flexShrink: 0 }} />
  if (status === 'fail') return <XCircle size={15} style={{ color: '#EF4444', flexShrink: 0 }} />
  return <AlertCircle size={15} style={{ color: '#F59E0B', flexShrink: 0 }} />
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ color: string; name: string; value: number }>; label?: string }) {
  if (!active || !payload?.length) return null
  return (
    <div className="custom-tooltip">
      <p style={{ color: 'var(--text-muted)', fontSize: 11, marginBottom: 6, fontWeight: 600 }}>{label}</p>
      {payload.map((p, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: p.color }} />
          <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>{p.name}:</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: p.color }}>{p.value}</span>
        </div>
      ))}
    </div>
  )
}

export default function Compliance() {
  const [activeFramework, setActiveFramework] = useState(complianceFrameworks[0])
  const gapItems = getGapAnalysis()
  const overallScore = Math.round(complianceFrameworks.reduce((s, f) => s + f.score, 0) / complianceFrameworks.length)

  return (
    <AppLayout>
      <div className="page-enter">
        {/* Top 2-col: Summary + Heatmap */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 20, marginBottom: 20 }}>
          {/* Compliance Status Summary */}
          <div className="glass-card" style={{ padding: 24 }}>
            <div style={{ marginBottom: 20 }}>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Compliance Status Summary</h2>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              {/* Radial score */}
              <div style={{ position: 'relative', width: 120, height: 120, flexShrink: 0 }}>
                <svg width={120} height={120} viewBox="0 0 120 120">
                  <circle cx={60} cy={60} r={48} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={10} />
                  <circle cx={60} cy={60} r={48} fill="none" stroke={overallScore > 85 ? '#22C55E' : overallScore > 70 ? '#F59E0B' : '#EF4444'} strokeWidth={10}
                    strokeDasharray={`${(overallScore / 100) * 301.6} 301.6`} strokeDashoffset={75.4} strokeLinecap="round" />
                  <text x={60} y={56} textAnchor="middle" fill="var(--text-primary)" fontSize={22} fontWeight={800}>{overallScore}%</text>
                  <text x={60} y={74} textAnchor="middle" fill="var(--text-muted)" fontSize={10}>Overall</text>
                </svg>
              </div>
              <div>
                <div style={{ fontSize: 28, fontWeight: 900, color: '#F59E0B', marginBottom: 4 }}>{overallScore}%</div>
                <div style={{ fontSize: 13, color: '#F59E0B', fontWeight: 600, marginBottom: 12 }}>⚠ Needs Attention</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  {gapItems.filter(g => g.status === 'fail').length} critical gaps · {gapItems.filter(g => g.status === 'warning').length} warnings<br />
                  Next deadline: <span style={{ color: '#EF4444', fontWeight: 600 }}>Jul 15, 2025</span>
                </div>
              </div>
            </div>
          </div>

          {/* Regulatory Risk Heatmap */}
          <div className="glass-card" style={{ padding: 24 }}>
            <div className="section-header">
              <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>Regulatory Risk Heatmap</h3>
              <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />
            </div>
            {/* Column headers */}
            <div style={{ display: 'flex', gap: 4, paddingLeft: 48, marginBottom: 4 }}>
              {HEATMAP_COLS.map(c => (
                <div key={c} style={{ flex: 1, fontSize: 9, color: 'var(--text-muted)', textAlign: 'center', fontWeight: 600 }}>{c}</div>
              ))}
            </div>
            {HEATMAP_ROWS.map((row, ri) => (
              <div key={row} style={{ display: 'flex', gap: 4, alignItems: 'center', marginBottom: 4 }}>
                <div style={{ width: 42, fontSize: 10, color: 'var(--text-muted)', textAlign: 'right', paddingRight: 6, flexShrink: 0 }}>{row}</div>
                {HEATMAP_COLS.map((col, ci) => (
                  <div key={ci} className="heatmap-cell" style={{ flex: 1, height: 30, background: HEAT_COLORS[HEAT_MATRIX[ri][ci]], opacity: 0.7, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: 9, color: 'white', fontWeight: 700 }}>{HEAT_PCT[ri][ci]}%</span>
                  </div>
                ))}
              </div>
            ))}
            {/* Legend */}
            <div style={{ display: 'flex', gap: 14, marginTop: 10 }}>
              {[{ c:'#EF4444',l:'Critical'},{ c:'#F59E0B',l:'High'},{ c:'#22C55E',l:'Low'},{ c:'#3B82F6',l:'Informational'}].map(l=>(
                <div key={l.l} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 3, background: l.c, opacity: 0.7 }} />
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{l.l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Middle 3-col: Frameworks + Gap Analysis + Feed */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr 1fr', gap: 20, marginBottom: 20 }}>
          {/* Compliance Frameworks */}
          <div className="glass-card" style={{ padding: 22 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 16 }}>Compliance Frameworks</h3>
            {complianceFrameworks.map(f => (
              <div key={f.id} onClick={() => setActiveFramework(f)} style={{ marginBottom: 14, cursor: 'pointer', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: f.color, boxShadow: `0 0 8px ${f.color}88`, flexShrink: 0 }} />
                  <span style={{ fontSize: 13, fontWeight: 600, color: activeFramework?.id === f.id ? 'var(--cyan)' : 'var(--text-dim)' }}>{f.name}</span>
                  <span style={{ marginLeft: 'auto', fontSize: 13, fontWeight: 800, color: f.color }}>{f.score}%</span>
                  <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${f.color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: f.status === 'compliant' ? '#22C55E' : f.status === 'partial' ? '#F59E0B' : '#EF4444' }} />
                  </div>
                </div>
                <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2 }}>
                  <div style={{ height: '100%', width: `${f.score}%`, background: f.color, borderRadius: 2, transition: 'width 1s ease' }} />
                </div>
              </div>
            ))}
            <button className="btn-cyan" style={{ width: '100%', marginTop: 8, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <Download size={14} /> Generate Audit Log
            </button>
          </div>

          {/* Gap Analysis */}
          <div className="glass-card" style={{ padding: 22 }}>
            <div className="section-header">
              <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>Gap Analysis & Remediation</h3>
              <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
              {gapItems.slice(0, 5).map((gap, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '10px 12px', background: 'rgba(255,255,255,0.02)', borderRadius: 10, border: `1px solid ${gap.risk === 'Critical' ? 'rgba(239,68,68,0.2)' : gap.risk === 'High' ? 'rgba(245,158,11,0.15)' : 'var(--border)'}` }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: gap.risk === 'Critical' ? '#EF4444' : gap.risk === 'High' ? '#F59E0B' : '#3B82F6', marginTop: 4, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-dim)', marginBottom: 2 }}>{gap.framework}: {gap.requirement}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)', lineHeight: 1.4 }}>{gap.description}</div>
                  </div>
                  <button className="btn-primary" style={{ padding: '5px 12px', fontSize: 11, flexShrink: 0 }}>Fix Now</button>
                </div>
              ))}
            </div>
            <div style={{ padding: '12px 14px', background: 'rgba(6,182,212,0.06)', borderRadius: 10, border: '1px solid rgba(6,182,212,0.15)' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--cyan)', marginBottom: 6 }}>Upcoming Regulatory Deadlines</div>
              {complianceFrameworks.map(f => (
                <div key={f.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: 12, color: 'var(--text-muted)' }}>
                  <span>{f.name}</span>
                  <span style={{ color: '#F59E0B', fontWeight: 600 }}>{f.nextDeadline}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Real-time Feed + Gemini */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="glass-card" style={{ padding: 18 }}>
              <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 12 }}>Real-time Compliance Feed</h3>
              {FEED_ITEMS.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 10, paddingBottom: 10, borderBottom: i < FEED_ITEMS.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: item.type === 'critical' ? '#EF4444' : item.type === 'warning' ? '#F59E0B' : '#22C55E', marginTop: 4, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--text-dim)', lineHeight: 1.4 }}>{item.text}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 3 }}>{item.time}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="glass-card" style={{ padding: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <Zap size={14} style={{ color: 'var(--cyan)' }} />
                <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--cyan)' }}>Gemini Compliance Copilot</h3>
              </div>
              {['Explain EU AI Act impact', 'Generate compliance report', 'Simulate policy change'].map(s => (
                <button key={s} className="copilot-chip" style={{ marginBottom: 7, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <ExternalLink size={11} style={{ color: 'var(--text-muted)', flexShrink: 0 }} /> {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom: Full-width timeline chart */}
        <div className="glass-card" style={{ padding: 24 }}>
          <div className="section-header">
            <div>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>Regulatory Compliance Over Time</h3>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Score progression across compliance stages</div>
            </div>
            <div style={{ display: 'flex', gap: 14 }}>
              {[{ n:'RBI Digital Lending',c:'#3B82F6'},{ n:'NITI Aayog AI',c:'#22C55E'},{ n:'EU AI Act',c:'#EF4444'}].map(l=>(
                <div key={l.n} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 20, height: 3, background: l.c, borderRadius: 2 }} />
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{l.n}</span>
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={complianceTimeline} margin={{ left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="stage" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0,100]} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="rbi" name="RBI Digital Lending" stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 5, fill: '#3B82F6', strokeWidth: 0 }} activeDot={{ r: 7 }} />
              <Line type="monotone" dataKey="niti" name="NITI Aayog AI" stroke="#22C55E" strokeWidth={2.5} dot={{ r: 5, fill: '#22C55E', strokeWidth: 0 }} activeDot={{ r: 7 }} />
              <Line type="monotone" dataKey="eu" name="EU AI Act" stroke="#EF4444" strokeWidth={2.5} dot={{ r: 5, fill: '#EF4444', strokeWidth: 0 }} activeDot={{ r: 7 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </AppLayout>
  )
}

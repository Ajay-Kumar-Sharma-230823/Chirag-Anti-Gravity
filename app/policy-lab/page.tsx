'use client'
import AppLayout from '@/components/layout/AppLayout'
import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, LineChart, Line
} from 'recharts'
import { Sliders, ChevronRight, Play, RotateCcw, TrendingUp, TrendingDown } from 'lucide-react'

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ color: string; name: string; value: number }>; label?: string | number }) {
  if (!active || !payload?.length) return null
  return (
    <div className="custom-tooltip">
      <p style={{ color: 'var(--text-muted)', fontSize: 11, marginBottom: 5 }}>{label}</p>
      {payload.map((p, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 3 }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: p.color }} />
          <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>{p.name}: <strong style={{ color: p.color }}>{p.value}</strong></span>
        </div>
      ))}
    </div>
  )
}

const POLICIES = [
  { id: 'pp1', name: 'Proportional Parity', desc: 'Approval rates proportional across demographic groups', fairness: 82, accuracy: 88, cost: 12, selected: true },
  { id: 'pp2', name: 'Equal Opportunity', desc: 'Equalize true positive rates across protected groups', fairness: 90, accuracy: 84, cost: 8, selected: false },
  { id: 'pp3', name: 'Equalized Odds', desc: 'Both TPR and FPR equalized across groups', fairness: 85, accuracy: 82, cost: 15, selected: false },
  { id: 'pp4', name: 'Calibrated Fairness', desc: 'Calibrated probability scores for each group', fairness: 78, accuracy: 91, cost: 5, selected: false },
  { id: 'pp5', name: 'Individual Fairness', desc: 'Similar individuals receive similar predictions', fairness: 75, accuracy: 93, cost: 3, selected: false },
]

const GROUP_IMPACT = [
  { group: 'General', current: 72, projected: 72, color: '#22C55E' },
  { group: 'OBC', current: 58, projected: 71, color: '#06B6D4' },
  { group: 'SC', current: 41, projected: 62, color: '#F59E0B' },
  { group: 'ST', current: 35, projected: 58, color: '#EF4444' },
  { group: 'Minority', current: 38, projected: 60, color: '#8B5CF6' },
]

const RADAR_DATA = [
  { metric: 'Fairness', current: 54, proposed: 82 },
  { metric: 'Accuracy', current: 87, proposed: 84 },
  { metric: 'Compliance', current: 74, proposed: 92 },
  { metric: 'Revenue', current: 100, proposed: 92 },
  { metric: 'Coverage', current: 68, proposed: 80 },
]

const TREND = Array.from({ length: 10 }, (_, i) => ({
  year: 2025 + i,
  current: Math.round(41 + i * 1.2),
  proposed: Math.round(62 + i * 2.8),
}))

export default function PolicyLab() {
  const [selected, setSelected] = useState('pp1')
  const [running, setRunning] = useState(false)
  const [simulated, setSimulated] = useState(false)

  const activePolicy = POLICIES.find(p => p.id === selected) || POLICIES[0]

  const simulate = () => {
    setRunning(true)
    setTimeout(() => { setRunning(false); setSimulated(true) }, 1500)
  }

  return (
    <AppLayout>
      <div className="page-enter">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>Policy Lab</h1>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Design, simulate, and compare fairness policies before deploying to your AI system</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn-ghost" style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 7 }} onClick={() => setSimulated(false)}>
              <RotateCcw size={14} /> Reset
            </button>
            <button className="btn-primary" style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 7 }} onClick={simulate} disabled={running}>
              {running ? <span className="spinner" /> : <><Play size={14} /> Simulate Policy</>}
            </button>
          </div>
        </div>

        {/* KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 22 }}>
          {[
            { label: 'Fairness Score', value: `${activePolicy.fairness}%`, color: '#22C55E', accent: 'green', icon: <TrendingUp size={16} style={{ color: '#22C55E' }} /> },
            { label: 'Model Accuracy', value: `${activePolicy.accuracy}%`, color: 'var(--cyan)', accent: 'cyan', icon: <TrendingUp size={16} style={{ color: 'var(--cyan)' }} /> },
            { label: 'Implementation Cost', value: `${activePolicy.cost}%`, color: '#F59E0B', accent: 'yellow', icon: <TrendingDown size={16} style={{ color: '#F59E0B' }} /> },
            { label: 'Active Policy', value: activePolicy.name.split(' ')[0], color: 'var(--text-primary)', accent: 'white' },
          ].map((k, i) => (
            <div key={i} className={`kpi-card ${k.accent}`} style={{ padding: '16px 18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <div className="kpi-label">{k.label}</div>
                {k.icon}
              </div>
              <div className="kpi-value" style={{ fontSize: 22, color: k.color }}>{k.value}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 20, marginBottom: 20 }}>
          {/* Policy list */}
          <div className="glass-card" style={{ padding: 20 }}>
            <div className="section-header" style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Sliders size={15} style={{ color: 'var(--cyan)' }} />
                <div className="section-title">Fairness Policies</div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {POLICIES.map(p => (
                <div key={p.id} onClick={() => { setSelected(p.id); setSimulated(false) }} style={{
                  padding: '12px 14px', borderRadius: 10, cursor: 'pointer',
                  background: selected === p.id ? 'rgba(6,182,212,0.1)' : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${selected === p.id ? 'rgba(6,182,212,0.3)' : 'var(--border)'}`,
                  borderLeft: `3px solid ${selected === p.id ? 'var(--cyan)' : 'transparent'}`,
                  transition: 'all 0.18s ease',
                }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: selected === p.id ? 'var(--cyan)' : 'var(--text-primary)', marginBottom: 4 }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.4, marginBottom: 8 }}>{p.desc}</div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span style={{ fontSize: 10, color: '#22C55E', fontWeight: 600 }}>F:{p.fairness}%</span>
                    <span style={{ fontSize: 10, color: 'var(--cyan)', fontWeight: 600 }}>A:{p.accuracy}%</span>
                    <span style={{ fontSize: 10, color: '#F59E0B', fontWeight: 600 }}>C:{p.cost}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Charts */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Group impact */}
            <div className="glass-card" style={{ padding: 22 }}>
              <div className="section-header" style={{ marginBottom: 14 }}>
                <div className="section-title">Group-Level Approval Rate Impact</div>
                <div style={{ display: 'flex', gap: 12 }}>
                  {[{ c:'#374151', n:'Current'}, { c:'#06B6D4', n:'Projected'}].map(l => (
                    <div key={l.n} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <div style={{ width: 12, height: 4, background: l.c, borderRadius: 2 }} />
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{l.n}</span>
                    </div>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={GROUP_IMPACT} margin={{ left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="group" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0,100]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="current" name="Current Rate %" fill="#374151" opacity={0.7} radius={[4,4,0,0]} />
                  <Bar dataKey="projected" name="Projected %" fill="#06B6D4" opacity={0.9} radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Radar + Timeline */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="glass-card" style={{ padding: 18 }}>
                <div className="section-title" style={{ marginBottom: 10 }}>Policy Trade-off Radar</div>
                <ResponsiveContainer width="100%" height={180}>
                  <RadarChart data={RADAR_DATA}>
                    <PolarGrid stroke="rgba(255,255,255,0.06)" />
                    <PolarAngleAxis dataKey="metric" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} />
                    <Radar dataKey="current" name="Current" stroke="#374151" fill="#374151" fillOpacity={0.12} strokeWidth={1.5} />
                    <Radar dataKey="proposed" name="Proposed" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.12} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="glass-card" style={{ padding: 18 }}>
                <div className="section-title" style={{ marginBottom: 10 }}>10-Year SC/ST Approval Trend</div>
                <ResponsiveContainer width="100%" height={180}>
                  <LineChart data={TREND} margin={{ left: -25 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line type="monotone" dataKey="current" name="Current Policy" stroke="#374151" strokeWidth={2} strokeDasharray="5 3" dot={false} />
                    <Line type="monotone" dataKey="proposed" name="Proposed Policy" stroke="#22C55E" strokeWidth={2.5} dot={{ r: 3, fill: '#22C55E' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {simulated && (
          <div className="glass-card border-neon-green" style={{ padding: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#22C55E', marginBottom: 10 }}>✓ Simulation Complete: {activePolicy.name}</div>
            <p style={{ fontSize: 13, color: 'var(--text-dim)', lineHeight: 1.65 }}>
              Applying <strong style={{ color: 'var(--cyan)' }}>{activePolicy.name}</strong> is projected to improve fairness score from 54% to <strong style={{ color: '#22C55E' }}>{activePolicy.fairness}%</strong> (+{activePolicy.fairness - 54}pts). SC/ST approval rates increase by 21–27 percentage points over 10 years. Accuracy trade-off: -{100 - activePolicy.accuracy}% ({activePolicy.accuracy}% vs 100% baseline). Implementation cost: {activePolicy.cost}% of model retraining budget.
            </p>
          </div>
        )}
      </div>
    </AppLayout>
  )
}

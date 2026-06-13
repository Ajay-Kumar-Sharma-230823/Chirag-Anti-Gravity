'use client'
import AppLayout from '@/components/layout/AppLayout'
import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line
} from 'recharts'
import { CheckCircle, TrendingUp, TrendingDown, Play, ChevronRight } from 'lucide-react'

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

const INTERVENTIONS = [
  { id: 'threshold', name: 'Adaptive Threshold Adjustment', impact: 'High', effort: 'Low', biasReduction: 34, revenueImpact: -8, fairnessGain: 28 },
  { id: 'reweight', name: 'Training Data Re-weighting', impact: 'High', effort: 'Medium', biasReduction: 28, revenueImpact: -3, fairnessGain: 22 },
  { id: 'eoo', name: 'Equalized Odds Optimization', impact: 'Medium', effort: 'High', biasReduction: 22, revenueImpact: -12, fairnessGain: 18 },
  { id: 'featuremask', name: 'Gender-Blind Feature Masking', impact: 'High', effort: 'Low', biasReduction: 19, revenueImpact: -2, fairnessGain: 15 },
  { id: 'calibrate', name: 'Post-Processing Calibration', impact: 'Medium', effort: 'Low', biasReduction: 15, revenueImpact: -1, fairnessGain: 12 },
  { id: 'synthetic', name: 'Synthetic Minority Oversampling', impact: 'Medium', effort: 'High', biasReduction: 25, revenueImpact: -5, fairnessGain: 20 },
]

const BEFORE_AFTER = [
  { metric: 'Gender Bias', before: 72, after: 38 },
  { metric: 'Racial Disparity', before: 58, after: 31 },
  { metric: 'Fairness Score', before: 54, after: 82 },
  { metric: 'Approval Rate', before: 61, after: 68 },
  { metric: 'Compliance', before: 74, after: 92 },
]

const TIMELINE = Array.from({ length: 8 }, (_, i) => ({
  week: `W${i + 1}`,
  bias: Math.max(12, 72 - i * 8),
  fairness: Math.min(90, 54 + i * 5),
}))

export default function Intervention() {
  const [selected, setSelected] = useState(new Set(['threshold', 'featuremask']))
  const [applied, setApplied] = useState(false)
  const [applying, setApplying] = useState(false)

  const toggle = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id); else next.add(id)
      return next
    })
    setApplied(false)
  }

  const applyAll = () => {
    setApplying(true)
    setTimeout(() => { setApplying(false); setApplied(true) }, 1800)
  }

  const list = INTERVENTIONS.filter(i => selected.has(i.id))
  const avgBias = list.length ? Math.round(list.reduce((s, i) => s + i.biasReduction, 0) / list.length) : 0
  const avgFairness = list.length ? Math.round(list.reduce((s, i) => s + i.fairnessGain, 0) / list.length) : 0
  const totalRevenue = list.reduce((s, i) => s + i.revenueImpact, 0)

  return (
    <AppLayout>
      <div className="page-enter">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>Intervention Engine</h1>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Select bias remediation strategies and simulate their impact before deploying to production</p>
          </div>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}
            onClick={applyAll} disabled={applying || selected.size === 0}>
            {applying ? <span className="spinner" /> : <><Play size={14} /> Apply {selected.size} Intervention{selected.size !== 1 ? 's' : ''}</>}
          </button>
        </div>

        {applied && (
          <div style={{ padding: '14px 18px', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: 12, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
            <CheckCircle size={18} style={{ color: '#22C55E' }} />
            <span style={{ fontSize: 13.5, color: '#22C55E', fontWeight: 700 }}>Interventions applied! Bias reduced by {avgBias}%, fairness improved by +{avgFairness}%</span>
          </div>
        )}

        {/* Impact KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 22 }}>
          {[
            { label: 'Est. Bias Reduction', value: `${avgBias}%`, color: '#22C55E', accent: 'green', icon: <TrendingDown size={18} style={{ color: '#22C55E' }} /> },
            { label: 'Est. Fairness Gain', value: `+${avgFairness}%`, color: 'var(--cyan)', accent: 'cyan', icon: <TrendingUp size={18} style={{ color: 'var(--cyan)' }} /> },
            { label: 'Revenue Impact', value: `${totalRevenue}%`, color: totalRevenue < -10 ? '#EF4444' : '#F59E0B', accent: totalRevenue < -10 ? 'red' : 'yellow', icon: <TrendingDown size={18} style={{ color: '#F59E0B' }} /> },
          ].map((k, i) => (
            <div key={i} className={`kpi-card ${k.accent}`} style={{ padding: '18px 20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <div className="kpi-label">{k.label}</div>
                {k.icon}
              </div>
              <div className="kpi-value" style={{ fontSize: 28, color: k.color }}>{k.value}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
          {/* Strategy selector */}
          <div className="glass-card" style={{ padding: 22 }}>
            <div className="section-header" style={{ marginBottom: 16 }}>
              <div className="section-title">Intervention Strategies</div>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{selected.size} selected</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {INTERVENTIONS.map(item => {
                const isOn = selected.has(item.id)
                return (
                  <div key={item.id} onClick={() => toggle(item.id)} style={{
                    display: 'flex', alignItems: 'flex-start', gap: 12,
                    padding: '12px 14px', borderRadius: 10, cursor: 'pointer',
                    background: isOn ? 'rgba(6,182,212,0.08)' : 'rgba(255,255,255,0.02)',
                    border: `1px solid ${isOn ? 'rgba(6,182,212,0.3)' : 'var(--border)'}`,
                    transition: 'all 0.18s ease',
                  }}>
                    <div style={{
                      width: 18, height: 18, borderRadius: 5, marginTop: 2, flexShrink: 0,
                      border: `2px solid ${isOn ? 'var(--cyan)' : 'var(--text-muted)'}`,
                      background: isOn ? 'var(--cyan)' : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {isOn && <CheckCircle size={11} style={{ color: 'white' }} />}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: isOn ? 'var(--cyan)' : 'var(--text-primary)', marginBottom: 4 }}>{item.name}</div>
                      <div style={{ display: 'flex', gap: 10 }}>
                        <span style={{ fontSize: 11, color: item.biasReduction > 25 ? '#22C55E' : '#F59E0B', fontWeight: 600 }}>-{item.biasReduction}% bias</span>
                        <span style={{ fontSize: 11, color: 'var(--cyan)', fontWeight: 600 }}>+{item.fairnessGain}% fair</span>
                        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Effort: {item.effort}</span>
                      </div>
                    </div>
                    <span style={{ fontSize: 10.5, padding: '2px 8px', borderRadius: 5, flexShrink: 0,
                      background: `${item.impact === 'High' ? '#22C55E' : '#F59E0B'}15`,
                      color: item.impact === 'High' ? '#22C55E' : '#F59E0B', fontWeight: 700 }}>{item.impact}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Before vs After */}
          <div className="glass-card" style={{ padding: 22 }}>
            <div className="section-header" style={{ marginBottom: 16 }}>
              <div className="section-title">Before vs After Simulation</div>
              <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />
            </div>
            <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
              {[{ c:'#374151', n:'Before'}, { c:'#06B6D4', n:'After Intervention'}].map(l => (
                <div key={l.n} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 14, height: 4, background: l.c, borderRadius: 2 }} />
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{l.n}</span>
                </div>
              ))}
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={BEFORE_AFTER} layout="vertical" margin={{ left: 0, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis type="number" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="metric" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} width={105} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="before" name="Before" fill="#374151" radius={[0,3,3,0]} opacity={0.7} />
                <Bar dataKey="after" name="After Intervention" fill="#06B6D4" radius={[0,3,3,0]} opacity={0.9} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recovery timeline */}
        <div className="glass-card" style={{ padding: 22 }}>
          <div className="section-header" style={{ marginBottom: 16 }}>
            <div className="section-title">Projected Recovery Timeline (8 Weeks Post-Intervention)</div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={TIMELINE} margin={{ left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="week" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="bias" name="Bias Score" stroke="#EF4444" strokeWidth={2.5} dot={{ r: 4, fill: '#EF4444', strokeWidth: 0 }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="fairness" name="Fairness Score" stroke="#22C55E" strokeWidth={2.5} dot={{ r: 4, fill: '#22C55E', strokeWidth: 0 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </AppLayout>
  )
}

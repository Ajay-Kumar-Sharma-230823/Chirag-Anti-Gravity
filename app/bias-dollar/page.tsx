'use client'
import AppLayout from '@/components/layout/AppLayout'
import { useState } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie, Legend
} from 'recharts'
import { AlertTriangle, TrendingUp, Users, DollarSign, ChevronRight } from 'lucide-react'

// Deterministic heatmap
const HEAT_ROWS = ['0–5%', '5–15%', '15–30%', '30–50%', '>50%']
const HEAT_COLS = ['Score', 'Race', 'Gender', 'FT', 'Region', 'Poison']
const HEAT_MATRIX = [
  ['#EF4444', '#F59E0B', '#22C55E', '#22C55E', '#3B82F6', '#EF4444'],
  ['#F59E0B', '#EF4444', '#F59E0B', '#22C55E', '#22C55E', '#F59E0B'],
  ['#22C55E', '#22C55E', '#22C55E', '#F59E0B', '#EF4444', '#22C55E'],
  ['#3B82F6', '#22C55E', '#F59E0B', '#22C55E', '#22C55E', '#3B82F6'],
  ['#22C55E', '#3B82F6', '#22C55E', '#3B82F6', '#22C55E', '#F59E0B'],
]
const HEAT_PCT = [
  [38, 21, 76, 96, 13, 18],
  [25, 68, 34, 56, 92, 25],
  [70, 45, 81, 32, 47, 70],
  [15, 89, 23, 67, 55, 15],
  [50, 33, 74, 44, 62, 50],
]

const FINANCIAL_TREND = Array.from({ length: 10 }, (_, i) => ({
  year: 2025 + i,
  revenue: +(5 + i * 2.8 + (Math.sin(i) * 2)).toFixed(1),
  biasCost: +(8 - i * 0.5 + (Math.cos(i) * 1.5)).toFixed(1),
  compliance: +(3 + i * 1.2 + (Math.sin(i * 0.8) * 1)).toFixed(1),
  netBenefit: +(2 + i * 4 + (Math.sin(i * 0.5))).toFixed(1),
}))

const CHURN_DATA = [
  { name: 'RBI Digital Lending', value: 38, color: '#EF4444' },
  { name: 'EU AI Act', value: 35, color: '#3B82F6' },
  { name: 'Lost Due to Bias', value: 27, color: '#22C55E' },
]

const ATTRIBUTE_BREAKDOWN = [
  { attr: 'Gender', gender: 4.2, operational: 1.1 },
  { attr: 'Disability', gender: 2.8, operational: 0.9 },
  { attr: 'Income', gender: 6.1, operational: 2.3 },
  { attr: 'Location', gender: 3.5, operational: 1.7 },
]

const OPP_COST = [
  { name: 'Total Applicants', total: 100, bias: 8 },
  { name: 'Gender Bias', total: 45, bias: 28 },
]

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ color: string; name: string; value: number }>; label?: string | number }) {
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

export default function BiasDollar() {
  const [activeAttr, setActiveAttr] = useState('Gender')

  return (
    <AppLayout>
      <div className="page-enter" style={{ display: 'grid', gridTemplateColumns: '280px 1fr 1fr', gap: 20 }}>
        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Regulatory Risk Score */}
          <div className="kpi-card cyan">
            <div className="kpi-label">Regulatory Risk Score</div>
            <div className="kpi-value" style={{ fontSize: 30, color: 'var(--cyan)' }}>95/100</div>
            <div className="kpi-sub" style={{ marginTop: 6, fontSize: 11 }}>Governance Assistant Active</div>
          </div>

          {/* Heatmap */}
          <div className="glass-card" style={{ padding: 16 }}>
            <div className="section-header" style={{ marginBottom: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>Regulatory Risk Heatmap</span>
              <ChevronRight size={13} style={{ color: 'var(--text-muted)' }} />
            </div>
            <div style={{ display: 'flex', gap: 3, marginBottom: 4, paddingLeft: 32 }}>
              {HEAT_COLS.map(c => <div key={c} style={{ flex: 1, fontSize: 8, color: 'var(--text-muted)', textAlign: 'center', fontWeight: 600 }}>{c}</div>)}
            </div>
            {HEAT_ROWS.map((row, ri) => (
              <div key={ri} style={{ display: 'flex', gap: 3, alignItems: 'center', marginBottom: 3 }}>
                <div style={{ width: 30, fontSize: 8.5, color: 'var(--text-muted)', textAlign: 'right', paddingRight: 4, flexShrink: 0 }}>{row}</div>
                {HEAT_COLS.map((_, ci) => (
                  <div key={ci} className="heatmap-cell" style={{ flex: 1, height: 24, background: HEAT_MATRIX[ri][ci], opacity: 0.7, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 4 }}>
                    <span style={{ fontSize: 8, color: 'white', fontWeight: 700 }}>{HEAT_PCT[ri][ci]}%</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Customer Churn Forecast */}
          <div className="glass-card" style={{ padding: 16 }}>
            <div className="section-header" style={{ marginBottom: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>Customer Churn Forecast</span>
              <ChevronRight size={13} style={{ color: 'var(--text-muted)' }} />
            </div>
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie data={CHURN_DATA} cx="50%" cy="50%" innerRadius={40} outerRadius={60} dataKey="value" paddingAngle={3}>
                  {CHURN_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Legend formatter={(v) => <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{v}</span>} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ textAlign: 'center', marginTop: -10 }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: '#EF4444' }}>12%</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Projected churn rate</div>
            </div>
          </div>

          {/* Business Opportunity Cost */}
          <div className="glass-card" style={{ padding: 16 }}>
            <div className="section-header" style={{ marginBottom: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>Business Opportunity Cost</span>
              <ChevronRight size={13} style={{ color: 'var(--text-muted)' }} />
            </div>
            <ResponsiveContainer width="100%" height={130}>
              <BarChart data={OPP_COST} margin={{ left: -20 }}>
                <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="total" name="Total" fill="#374151" radius={[3,3,0,0]} />
                <Bar dataKey="bias" name="Bias Impact" fill="#EF4444" radius={[3,3,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CENTER COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Gender Bias Impact hero card */}
          <div className="glass-card border-neon-cyan" style={{ padding: 22 }}>
            <div className="section-header" style={{ marginBottom: 16 }}>
              <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>Gender Bias Impact</h2>
              <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />
            </div>
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Potential Revenue Loss:</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: 'var(--cyan)', letterSpacing: '-1px' }}>₹5.2 Crores</div>
            </div>
            {[
              { icon: <AlertTriangle size={14} style={{ color: '#EF4444' }} />, label: 'Regulatory Risk:', value: 'High', down: true, color: '#EF4444' },
              { icon: <TrendingUp size={14} style={{ color: '#F59E0B' }} />, label: 'Brand Damage:', value: 'Severe', color: '#F59E0B' },
            ].map((row, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: '1px solid var(--border)' }}>
                {row.icon}
                <span style={{ fontSize: 12.5, color: 'var(--text-muted)', flex: 1 }}>{row.label}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: row.color }}>{row.value}</span>
              </div>
            ))}
            <div style={{ padding: '14px 16px', background: 'rgba(239,68,68,0.06)', borderRadius: 10, border: '1px solid rgba(239,68,68,0.15)', display: 'flex', gap: 16 }}>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Lost Opportunities:</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Users size={16} style={{ color: '#22C55E' }} />
                  <span style={{ fontSize: 20, fontWeight: 800, color: '#22C55E' }}>12%</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                  <DollarSign size={16} style={{ color: 'var(--cyan)' }} />
                  <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--cyan)' }}>42,000 Citizens</span>
                </div>
              </div>
            </div>
          </div>

          {/* Attribute filter tabs */}
          <div style={{ display: 'flex', gap: 8 }}>
            {['Gender', 'Race', 'Income', 'Disability', 'Region'].map(attr => (
              <button key={attr} className={`btn-ghost ${activeAttr === attr ? 'active' : ''}`} style={{ fontSize: 12, padding: '6px 14px' }} onClick={() => setActiveAttr(attr)}>{attr}</button>
            ))}
          </div>

          {/* KPI row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {[
              { label: 'Bias-Adjusted Loss', value: '₹3.8 Cr', color: '#EF4444', accent: 'red' },
              { label: 'Affected Applicants', value: '24,680', color: '#F59E0B', accent: 'yellow' },
              { label: 'Recovery Potential', value: '₹2.1 Cr', color: '#22C55E', accent: 'green' },
            ].map((k, i) => (
              <div key={i} className={`kpi-card ${k.accent}`} style={{ padding: '14px 16px' }}>
                <div className="kpi-label" style={{ marginBottom: 6 }}>{k.label}</div>
                <div className="kpi-value" style={{ fontSize: 20, color: k.color }}>{k.value}</div>
              </div>
            ))}
          </div>

          {/* Impact Breakdown */}
          <div className="glass-card" style={{ padding: 20 }}>
            <div className="section-header" style={{ marginBottom: 16 }}>
              <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>Impact Breakdown by Protected Attribute</h3>
              <ChevronRight size={13} style={{ color: 'var(--text-muted)' }} />
            </div>
            <div style={{ display: 'flex', gap: 12, marginBottom: 10 }}>
              {[{c:'#EF4444',n:'Gender'},{c:'#94A3B8',n:'Operational Costs'}].map(l=>(
                <div key={l.n} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 16, height: 3, background: l.c, borderRadius: 2 }} />
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{l.n}</span>
                </div>
              ))}
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={ATTRIBUTE_BREAKDOWN} margin={{ left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="attr" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="gender" name="Bias Loss (₹Cr)" fill="#EF4444" opacity={0.85} radius={[4,4,0,0]} />
                <Bar dataKey="operational" name="Operational Cost (₹Cr)" fill="#94A3B8" opacity={0.6} radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Projected Financial Impact over Time */}
          <div className="glass-card" style={{ padding: 20 }}>
            <div className="section-header" style={{ marginBottom: 14 }}>
              <div>
                <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>Projected Financial Impact over Time</h3>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Time (2025–2035)</div>
              </div>
              <ChevronRight size={13} style={{ color: 'var(--text-muted)' }} />
            </div>
            <div style={{ display: 'flex', gap: 14, marginBottom: 10 }}>
              {[{c:'#22C55E',n:'Revenue'},{ c:'#EF4444',n:'Bias Cost'},{ c:'#F59E0B',n:'Compliance'},{ c:'#06B6D4',n:'Net Benefit'}].map(l=>(
                <div key={l.n} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <div style={{ width: 12, height: 3, background: l.c, borderRadius: 2 }} />
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{l.n}</span>
                </div>
              ))}
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={FINANCIAL_TREND} margin={{ left: -25 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#22C55E" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                <Line type="monotone" dataKey="biasCost" name="Bias Cost" stroke="#EF4444" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                <Line type="monotone" dataKey="compliance" name="Compliance" stroke="#F59E0B" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                <Line type="monotone" dataKey="netBenefit" name="Net Benefit" stroke="#06B6D4" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Summary metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { label: '10-Year Revenue Gain', value: '+₹18.4 Cr', color: '#22C55E', accent: 'green' },
              { label: 'Bias Reduction Cost', value: '₹2.3 Cr', color: '#F59E0B', accent: 'yellow' },
              { label: 'Net ROI of Fairness', value: '700%', color: '#06B6D4', accent: 'cyan' },
              { label: 'Citizens Benefited', value: '42K+', color: 'var(--text-primary)', accent: 'white' },
            ].map((k, i) => (
              <div key={i} className={`kpi-card ${k.accent}`} style={{ padding: '12px 14px' }}>
                <div className="kpi-label" style={{ fontSize: 11, marginBottom: 6 }}>{k.label}</div>
                <div className="kpi-value" style={{ fontSize: 18, color: k.color }}>{k.value}</div>
              </div>
            ))}
          </div>

          {/* Action buttons */}
          <div className="glass-card" style={{ padding: 18 }}>
            <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 14 }}>Recommended Actions</h3>
            {[
              { label: 'Apply Gender-Blind Feature Masking', urgency: 'Immediate', color: '#EF4444' },
              { label: 'Re-weight Training Data (SC/ST)', urgency: 'This Month', color: '#F59E0B' },
              { label: 'Enable Fairness-Aware Optimizer', urgency: 'This Quarter', color: '#22C55E' },
            ].map((a, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: a.color, flexShrink: 0 }} />
                <span style={{ fontSize: 12.5, color: 'var(--text-dim)', flex: 1 }}>{a.label}</span>
                <span style={{ fontSize: 11, color: a.color, fontWeight: 600, flexShrink: 0 }}>{a.urgency}</span>
              </div>
            ))}
            <button className="btn-primary" style={{ width: '100%', marginTop: 6, fontSize: 13 }}>Apply All Remediations</button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

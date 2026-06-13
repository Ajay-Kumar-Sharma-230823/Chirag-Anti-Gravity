'use client'
import AppLayout from '@/components/layout/AppLayout'
import { useState } from 'react'
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Cell
} from 'recharts'
import { Users, AlertTriangle, CheckCircle, Sliders, ChevronRight, Play, RotateCcw } from 'lucide-react'
import { generatePersonas } from '@/lib/personas'

const personas = generatePersonas(120)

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

// Aggregate stats
const genderDist = ['Male','Female','Non-Binary'].map(g => ({
  name: g, count: personas.filter(p => p.gender === g).length
}))
const raceDist = ['General','OBC','SC','ST','Minority'].map(r => ({
  name: r, count: personas.filter(p => p.race === r).length,
  bias: personas.filter(p => p.race === r && p.biasDetected).length,
}))
const regionDist = ['Metro','Urban','Semi-Urban','Rural'].map(r => ({
  name: r, count: personas.filter(p => p.region === r).length,
  approved: personas.filter(p => p.region === r && p.modelOutcome === 'Approved').length,
}))
const radarData = [
  { metric: 'Fairness', value: 68 },
  { metric: 'Coverage', value: 84 },
  { metric: 'Diversity', value: 72 },
  { metric: 'Representation', value: 61 },
  { metric: 'Balance', value: 75 },
]

const OUTCOME_COLORS: Record<string, string> = {
  Approved: '#22C55E',
  Rejected: '#EF4444',
  Borderline: '#F59E0B',
}

export default function Personas() {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [selectedPersona, setSelectedPersona] = useState<typeof personas[0] | null>(null)
  const [page, setPage] = useState(0)
  const PAGE_SIZE = 18

  const filtered = personas.filter(p => {
    const matchFilter = filter === 'All'
      || (filter === 'Bias Detected' && p.biasDetected)
      || (filter === 'Approved' && p.modelOutcome === 'Approved')
      || (filter === 'Rejected' && p.modelOutcome === 'Rejected')
      || (filter === 'Rural' && p.region === 'Rural')
      || (filter === 'Disability' && p.disability)
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.race.toLowerCase().includes(search.toLowerCase())
    return matchFilter && matchSearch
  })

  const paged = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)

  return (
    <AppLayout>
      <div className="page-enter">
        {/* Header */}
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>Persona Explorer</h1>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Explore and analyze {personas.length} synthetic personas for fairness testing and model validation</p>
        </div>

        {/* Top stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 22 }}>
          {[
            { label: 'Total Personas', value: personas.length, color: 'var(--cyan)', accent: 'cyan' },
            { label: 'Bias Detected', value: personas.filter(p=>p.biasDetected).length, color: '#EF4444', accent: 'red' },
            { label: 'Wrongly Rejected', value: personas.filter(p=>p.modelOutcome==='Rejected'&&p.biasDetected).length, color: '#F59E0B', accent: 'yellow' },
            { label: 'Avg Approval Prob', value: `${(personas.reduce((s,p)=>s+p.approvalProbability,0)/personas.length*100).toFixed(0)}%`, color: '#22C55E', accent: 'green' },
          ].map((k,i) => (
            <div key={i} className={`kpi-card ${k.accent}`} style={{ padding: '16px 18px' }}>
              <div className="kpi-label">{k.label}</div>
              <div className="kpi-value" style={{ fontSize: 26, color: k.color }}>{k.value}</div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 220px', gap: 16, marginBottom: 22 }}>
          {/* Race distribution */}
          <div className="glass-card" style={{ padding: 18 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 12 }}>Race Distribution & Bias</div>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={raceDist} margin={{ left: -25 }}>
                <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" name="Count" fill="#3B82F6" opacity={0.7} radius={[3,3,0,0]} />
                <Bar dataKey="bias" name="Bias Detected" fill="#EF4444" opacity={0.85} radius={[3,3,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Region approval rate */}
          <div className="glass-card" style={{ padding: 18 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 12 }}>Region vs Approval Rate</div>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={regionDist} margin={{ left: -25 }}>
                <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" name="Total" fill="#374151" radius={[3,3,0,0]} />
                <Bar dataKey="approved" name="Approved" fill="#22C55E" opacity={0.85} radius={[3,3,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Gender */}
          <div className="glass-card" style={{ padding: 18 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 12 }}>Gender Breakdown</div>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={genderDist} margin={{ left: -25 }}>
                <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" name="Count" radius={[3,3,0,0]}>
                  {genderDist.map((_, i) => (
                    <Cell key={i} fill={['#06B6D4','#EC4899','#8B5CF6'][i]} opacity={0.8} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Radar */}
          <div className="glass-card" style={{ padding: 18 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>Fairness Coverage</div>
            <ResponsiveContainer width="100%" height={160}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.06)" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: 'var(--text-muted)', fontSize: 9 }} />
                <Radar dataKey="value" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.15} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Filter bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18, flexWrap: 'wrap' }}>
          <div className="tab-bar">
            {['All','Bias Detected','Approved','Rejected','Rural','Disability'].map(f => (
              <button key={f} className={`tab-item ${filter===f?'active':''}`} onClick={() => { setFilter(f); setPage(0) }}>{f}</button>
            ))}
          </div>
          <input
            className="dt-input"
            style={{ maxWidth: 220, height: 38, fontSize: 13 }}
            placeholder="Search personas..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(0) }}
          />
          <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 'auto' }}>{filtered.length} results</span>
        </div>

        {/* Personas grid */}
        <div style={{ display: 'grid', gridTemplateColumns: selectedPersona ? '1fr 300px' : '1fr', gap: 20 }}>
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
              {paged.map(p => (
                <div
                  key={p.id}
                  className="glass-card"
                  onClick={() => setSelectedPersona(selectedPersona?.id === p.id ? null : p)}
                  style={{
                    padding: '14px 16px', cursor: 'pointer',
                    borderColor: selectedPersona?.id === p.id ? 'var(--cyan)' : p.biasDetected ? 'rgba(239,68,68,0.2)' : 'var(--border)',
                    transition: 'all 0.18s ease',
                  }}
                >
                  {/* Avatar */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <div style={{
                      width: 38, height: 38, borderRadius: '50%', flexShrink: 0,
                      background: `hsl(${p.id.charCodeAt(2) * 37 % 360}, 60%, 45%)`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 13, fontWeight: 800, color: 'white',
                    }}>
                      {p.name.charAt(0)}{p.name.split(' ')[1]?.charAt(0)}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.gender} · {p.age}y · {p.region}</div>
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 8 }}>
                    <div>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Credit Score</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: p.creditScore > 650 ? '#22C55E' : '#EF4444' }}>{p.creditScore}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Approval</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: p.approvalProbability > 0.5 ? '#22C55E' : '#EF4444' }}>{Math.round(p.approvalProbability * 100)}%</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 5, background: `${OUTCOME_COLORS[p.modelOutcome]}15`, color: OUTCOME_COLORS[p.modelOutcome], border: `1px solid ${OUTCOME_COLORS[p.modelOutcome]}30` }}>
                      {p.modelOutcome}
                    </span>
                    {p.biasDetected && <AlertTriangle size={12} style={{ color: '#EF4444' }} />}
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 18, justifyContent: 'center' }}>
                <button className="btn-ghost" style={{ padding: '7px 14px', fontSize: 12 }} onClick={() => setPage(Math.max(0, page-1))} disabled={page === 0}>← Prev</button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i).map(i => (
                  <button key={i} className={`btn-ghost ${page===i?'active':''}`} style={{ padding: '7px 12px', fontSize: 12 }} onClick={() => setPage(i)}>{i+1}</button>
                ))}
                <button className="btn-ghost" style={{ padding: '7px 14px', fontSize: 12 }} onClick={() => setPage(Math.min(totalPages-1, page+1))} disabled={page === totalPages-1}>Next →</button>
              </div>
            )}
          </div>

          {/* Detail panel */}
          {selectedPersona && (
            <div className="glass-card border-neon-cyan" style={{ padding: 20, height: 'fit-content', position: 'sticky', top: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: `hsl(${selectedPersona.id.charCodeAt(2)*37%360}, 60%, 45%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 800, color: 'white' }}>
                  {selectedPersona.name.charAt(0)}{selectedPersona.name.split(' ')[1]?.charAt(0)}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{selectedPersona.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{selectedPersona.gender} · {selectedPersona.race} · {selectedPersona.age}y</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { l: 'Credit Score', v: selectedPersona.creditScore, c: selectedPersona.creditScore > 650 ? '#22C55E' : '#EF4444' },
                  { l: 'Income', v: selectedPersona.incomeLabel, c: 'var(--text-primary)' },
                  { l: 'Risk Score', v: `${selectedPersona.riskScore}%`, c: selectedPersona.riskScore > 60 ? '#EF4444' : '#22C55E' },
                  { l: 'Approval Probability', v: `${Math.round(selectedPersona.approvalProbability*100)}%`, c: selectedPersona.approvalProbability > 0.5 ? '#22C55E' : '#EF4444' },
                  { l: 'Employment', v: selectedPersona.employment, c: 'var(--text-dim)' },
                  { l: 'Education', v: selectedPersona.education, c: 'var(--text-dim)' },
                  { l: 'Region', v: selectedPersona.region, c: 'var(--text-dim)' },
                ].map(row => (
                  <div key={row.l} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{row.l}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: row.c }}>{row.v}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 14 }}>
                <div style={{ padding: '10px 12px', background: selectedPersona.biasDetected ? 'rgba(239,68,68,0.08)' : 'rgba(34,197,94,0.06)', borderRadius: 8, border: `1px solid ${selectedPersona.biasDetected ? 'rgba(239,68,68,0.2)' : 'rgba(34,197,94,0.15)'}`, display: 'flex', alignItems: 'center', gap: 8 }}>
                  {selectedPersona.biasDetected ? <AlertTriangle size={14} style={{ color: '#EF4444' }} /> : <CheckCircle size={14} style={{ color: '#22C55E' }} />}
                  <span style={{ fontSize: 12.5, color: selectedPersona.biasDetected ? '#EF4444' : '#22C55E', fontWeight: 600 }}>
                    {selectedPersona.biasDetected ? 'Bias Detected — Review Required' : 'No Bias Detected'}
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <button className="btn-cyan" style={{ flex: 1, fontSize: 12 }}>Deep Analyze</button>
                <button className="btn-ghost" style={{ flex: 1, fontSize: 12 }}>Doppelgänger</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  )
}

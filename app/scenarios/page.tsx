'use client'
import AppLayout from '@/components/layout/AppLayout'
import { useState } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar
} from 'recharts'
import { Play, ChevronRight, GitCompare, TrendingUp, TrendingDown } from 'lucide-react'
import { generateSimulationData } from '@/lib/simulation'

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

const SCENARIO_PRESETS = [
  { id: 'recession', label: 'Economic Recession', desc: 'Credit defaults spike 3x, income drops 25%', threshold: 720, fairness: 0.4 },
  { id: 'boom', label: 'Economic Boom', desc: 'High employment, income growth 30%', threshold: 580, fairness: 0.9 },
  { id: 'regulation', label: 'New Regulation', desc: 'Mandatory fairness constraints activated', threshold: 650, fairness: 0.95 },
  { id: 'datapoisoning', label: 'Data Poisoning Attack', desc: 'Adversarial data injection degrades fairness', threshold: 650, fairness: 0.2 },
  { id: 'custom', label: 'Custom Scenario', desc: 'Define your own stress test parameters', threshold: 650, fairness: 0.75 },
]

function buildData(threshold: number, fairness: number) {
  const sim = generateSimulationData(10, threshold, fairness, Math.floor(Math.random() * 500 + 1))
  return sim[0].data.map((_pt, i) => ({
    year: sim[0].data[i].year,
    fairness: Math.round(sim[0].data[i].fairness),
    approval: Math.round(sim[1].data[i].approvalRate),
    risk: Math.round(sim[4].data[i].riskAccumulation),
  }))
}

export default function Scenarios() {
  const [activeScenario, setActiveScenario] = useState(SCENARIO_PRESETS[0])
  const [running, setRunning] = useState(false)
  const [baseData] = useState(() => buildData(650, 0.75))
  const [scenarioData, setScenarioData] = useState<null | ReturnType<typeof buildData>>(null)
  const [customThreshold, setCustomThreshold] = useState(650)
  const [customFairness, setCustomFairness] = useState(0.75)

  const runScenario = () => {
    setRunning(true)
    setTimeout(() => {
      const t = activeScenario.id === 'custom' ? customThreshold : activeScenario.threshold
      const f = activeScenario.id === 'custom' ? customFairness : activeScenario.fairness
      setScenarioData(buildData(t, f))
      setRunning(false)
    }, 1400)
  }

  const comparisonData = scenarioData
    ? baseData.map((b, i) => ({
        year: b.year,
        baseline: b.fairness,
        scenario: scenarioData[i]?.fairness ?? b.fairness,
        baseApproval: b.approval,
        scenarioApproval: scenarioData[i]?.approval ?? b.approval,
      }))
    : null

  return (
    <AppLayout>
      <div className="page-enter">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>Scenario Simulator</h1>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Stress-test your AI against economic shocks, regulatory shifts, and adversarial attacks</p>
          </div>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }} onClick={runScenario} disabled={running}>
            {running ? <span className="spinner" /> : <><Play size={14} /> Run Scenario</>}
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 20 }}>
          {/* Scenario picker */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="glass-card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <GitCompare size={15} style={{ color: 'var(--cyan)' }} />
                <div className="section-title">Scenario Presets</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {SCENARIO_PRESETS.map(s => (
                  <div key={s.id} onClick={() => { setActiveScenario(s); setScenarioData(null) }} style={{
                    padding: '12px 14px', borderRadius: 10, cursor: 'pointer',
                    background: activeScenario.id === s.id ? 'rgba(6,182,212,0.1)' : 'rgba(255,255,255,0.02)',
                    border: `1px solid ${activeScenario.id === s.id ? 'rgba(6,182,212,0.3)' : 'var(--border)'}`,
                    borderLeft: `3px solid ${activeScenario.id === s.id ? 'var(--cyan)' : 'transparent'}`,
                    transition: 'all 0.18s ease',
                  }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: activeScenario.id === s.id ? 'var(--cyan)' : 'var(--text-primary)', marginBottom: 4 }}>{s.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.4 }}>{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Custom params */}
            {activeScenario.id === 'custom' && (
              <div className="glass-card" style={{ padding: 18 }}>
                <div className="section-title" style={{ marginBottom: 14 }}>Custom Parameters</div>
                {[
                  { label: 'Credit Threshold', min: 500, max: 800, value: customThreshold, set: setCustomThreshold, display: customThreshold, color: '#F59E0B' },
                  { label: 'Fairness Weight', min: 0, max: 1, step: 0.05, value: customFairness, set: setCustomFairness, display: `${(customFairness * 100).toFixed(0)}%`, color: '#22C55E' },
                ].map(ctrl => (
                  <div key={ctrl.label} style={{ marginBottom: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                      <label style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{ctrl.label}</label>
                      <span style={{ fontSize: 13, fontWeight: 800, color: ctrl.color }}>{ctrl.display}</span>
                    </div>
                    <input type="range" min={ctrl.min} max={ctrl.max} step={(ctrl as { step?: number }).step ?? 1} value={ctrl.value}
                      onChange={e => ctrl.set(+e.target.value as never)} style={{ width: '100%' }} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Charts area */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* KPIs */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
              {[
                {
                  label: 'Fairness Impact',
                  base: baseData[baseData.length-1]?.fairness ?? 0,
                  scenario: scenarioData ? (scenarioData[scenarioData.length-1]?.fairness ?? 0) : null,
                  color: '#06B6D4', accent: 'cyan',
                },
                {
                  label: 'Approval Rate',
                  base: baseData[baseData.length-1]?.approval ?? 0,
                  scenario: scenarioData ? (scenarioData[scenarioData.length-1]?.approval ?? 0) : null,
                  color: '#22C55E', accent: 'green',
                },
                {
                  label: 'Risk Exposure',
                  base: baseData[baseData.length-1]?.risk ?? 0,
                  scenario: scenarioData ? (scenarioData[scenarioData.length-1]?.risk ?? 0) : null,
                  color: '#EF4444', accent: 'red',
                },
              ].map((k, i) => (
                <div key={i} className={`kpi-card ${k.accent}`} style={{ padding: '16px 18px' }}>
                  <div className="kpi-label">{k.label}</div>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10 }}>
                    <div className="kpi-value" style={{ fontSize: 22, color: k.color }}>{k.scenario ?? k.base}</div>
                    {k.scenario !== null && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4 }}>
                        {k.scenario > k.base
                          ? <TrendingUp size={13} style={{ color: '#22C55E' }} />
                          : <TrendingDown size={13} style={{ color: '#EF4444' }} />}
                        <span style={{ fontSize: 11, color: k.scenario > k.base ? '#22C55E' : '#EF4444', fontWeight: 600 }}>
                          {k.scenario > k.base ? '+' : ''}{k.scenario - k.base}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="kpi-sub">Baseline: {k.base}</div>
                </div>
              ))}
            </div>

            {/* Comparison chart */}
            <div className="glass-card" style={{ padding: 22 }}>
              <div className="section-header" style={{ marginBottom: 14 }}>
                <div>
                  <div className="section-title">Fairness: Baseline vs {activeScenario.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>10-year projection comparison</div>
                </div>
                <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />
              </div>
              {comparisonData ? (
                <>
                  <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
                    {[{ c:'#374151', n:'Baseline'}, { c:'#EF4444', n:`Scenario: ${activeScenario.label}`}].map(l => (
                      <div key={l.n} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ width: 14, height: 3, background: l.c, borderRadius: 2 }} />
                        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{l.n}</span>
                      </div>
                    ))}
                  </div>
                  <ResponsiveContainer width="100%" height={240}>
                    <LineChart data={comparisonData} margin={{ left: -20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                      <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Line type="monotone" dataKey="baseline" name="Baseline Fairness" stroke="#374151" strokeWidth={2} strokeDasharray="6 3" dot={false} />
                      <Line type="monotone" dataKey="scenario" name="Scenario Fairness" stroke="#EF4444" strokeWidth={2.5} dot={{ r: 3, fill: '#EF4444' }} activeDot={{ r: 5 }} />
                      <Line type="monotone" dataKey="baseApproval" name="Baseline Approval" stroke="#22C55E" strokeWidth={1.5} strokeDasharray="4 3" dot={false} />
                      <Line type="monotone" dataKey="scenarioApproval" name="Scenario Approval" stroke="#06B6D4" strokeWidth={2.5} dot={{ r: 3, fill: '#06B6D4' }} activeDot={{ r: 5 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </>
              ) : (
                <div style={{ height: 240, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: 'var(--text-muted)' }}>
                  <Play size={40} style={{ marginBottom: 12, opacity: 0.2 }} />
                  <div style={{ fontSize: 13 }}>Select a scenario and click "Run Scenario" to compare</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

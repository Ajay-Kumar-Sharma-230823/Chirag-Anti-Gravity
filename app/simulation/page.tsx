'use client'
import AppLayout from '@/components/layout/AppLayout'
import { useState, useCallback } from 'react'
import { generateSimulationData } from '@/lib/simulation'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area, ReferenceLine
} from 'recharts'
import { Play, RotateCcw, ChevronRight, Settings2 } from 'lucide-react'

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

function buildChartData(years: number, threshold: number, fairnessWeight: number, newSeed: number) {
  const sim = generateSimulationData(years, threshold, fairnessWeight, newSeed)
  return sim[0].data.map((_pt, i) => ({
    year: sim[0].data[i].year,
    fairness: Math.round(sim[0].data[i].fairness),
    approval: Math.round(sim[1].data[i].approvalRate),
    disparity: Math.round(sim[2].data[i].disparity),
    population: Math.round(sim[3].data[i].populationImpact),
    risk: Math.round(sim[4].data[i].riskAccumulation),
  }))
}

export default function SimulationEngine() {
  const [years, setYears] = useState(10)
  const [threshold, setThreshold] = useState(650)
  const [fairnessWeight, setFairnessWeight] = useState(0.75)
  const [domain, setDomain] = useState('Lending')
  const [running, setRunning] = useState(false)
  const [seed, setSeed] = useState(42)
  const [chartData, setChartData] = useState(() => buildChartData(10, 650, 0.75, 42))

  const runSim = useCallback(() => {
    setRunning(true)
    setTimeout(() => {
      const newSeed = Math.floor(Math.random() * 1000)
      setSeed(newSeed)
      setChartData(buildChartData(years, threshold, fairnessWeight, newSeed))
      setRunning(false)
    }, 1500)
  }, [years, threshold, fairnessWeight])

  const lastPt = chartData[chartData.length - 1]

  return (
    <AppLayout>
      <div className="page-enter">
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>Simulation Engine</h1>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>10-Year Longitudinal AI Impact Simulator — configure parameters and run forward projection</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 20, marginBottom: 20 }}>
          {/* Control Panel */}
          <div className="glass-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Settings2 size={16} style={{ color: 'var(--cyan)' }} />
              <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>Simulation Parameters</span>
            </div>

            <div>
              <label style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8, display: 'block', fontWeight: 600 }}>DOMAIN</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {['Lending','Hiring','Insurance','Healthcare','Scholarships'].map(d => (
                  <button key={d} className={`btn-ghost ${domain===d?'active':''}`} style={{ fontSize: 12, padding: '5px 12px' }} onClick={() => setDomain(d)}>{d}</button>
                ))}
              </div>
            </div>

            {[
              { label: 'SIMULATION YEARS', min: 3, max: 20, step: 1, value: years, set: setYears, display: `${years} yrs`, color: 'var(--cyan)', lo: '3y', hi: '20y' },
              { label: 'CREDIT THRESHOLD', min: 500, max: 800, step: 10, value: threshold, set: setThreshold, display: `${threshold}`, color: threshold > 700 ? '#EF4444' : threshold < 600 ? '#22C55E' : '#F59E0B', lo: '500 (Inclusive)', hi: '800 (Strict)' },
              { label: 'FAIRNESS WEIGHT', min: 0, max: 1, step: 0.05, value: fairnessWeight, set: setFairnessWeight, display: `${(fairnessWeight*100).toFixed(0)}%`, color: 'var(--green)', lo: '0% Profit', hi: '100% Fair' },
            ].map(ctrl => (
              <div key={ctrl.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <label style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{ctrl.label}</label>
                  <span style={{ fontSize: 14, fontWeight: 800, color: ctrl.color }}>{ctrl.display}</span>
                </div>
                <input type="range" min={ctrl.min} max={ctrl.max} step={ctrl.step} value={ctrl.value} onChange={e => ctrl.set(+e.target.value as never)} style={{ width: '100%' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{ctrl.lo}</span>
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{ctrl.hi}</span>
                </div>
              </div>
            ))}

            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn-cyan" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }} onClick={runSim} disabled={running}>
                {running ? <span className="spinner" /> : <><Play size={14} /> Run Simulation</>}
              </button>
              <button className="btn-ghost" style={{ padding: '10px 14px' }} onClick={() => { setThreshold(650); setFairnessWeight(0.75); setYears(10) }}>
                <RotateCcw size={14} />
              </button>
            </div>

            <div style={{ padding: '10px 14px', background: 'rgba(255,255,255,0.02)', borderRadius: 8, border: '1px solid var(--border)' }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Random Seed</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'monospace' }}>{seed}</div>
            </div>
          </div>

          {/* Charts */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="glass-card" style={{ padding: 24 }}>
              <div className="section-header" style={{ marginBottom: 16 }}>
                <div>
                  <div className="section-title">{years}-Year Impact Simulation — {domain}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Seed: {seed} · Threshold: {threshold} · Fairness: {(fairnessWeight*100).toFixed(0)}%</div>
                </div>
                <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={chartData} margin={{ left: -20, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <ReferenceLine y={50} stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                  <Line type="monotone" dataKey="fairness" name="Fairness" stroke="#06B6D4" strokeWidth={2.5} dot={{ r: 4, fill: '#06B6D4', strokeWidth: 0 }} activeDot={{ r: 6, stroke: '#06B6D4', strokeWidth: 2 }} />
                  <Line type="monotone" dataKey="approval" name="Approval Rate" stroke="#22C55E" strokeWidth={2.5} dot={{ r: 4, fill: '#22C55E', strokeWidth: 0 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="disparity" name="Disparity" stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 4, fill: '#3B82F6', strokeWidth: 0 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="population" name="Pop. Impact" stroke="#F59E0B" strokeWidth={2.5} dot={{ r: 4, fill: '#F59E0B', strokeWidth: 0 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="risk" name="Risk" stroke="#EF4444" strokeWidth={2.5} dot={{ r: 4, fill: '#EF4444', strokeWidth: 0 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', gap: 20, marginTop: 14, flexWrap: 'wrap' }}>
                {[
                  { name: 'Fairness Trajectory', color: '#06B6D4' },
                  { name: 'Approval Rate', color: '#22C55E' },
                  { name: 'Disparity Evolution', color: '#3B82F6' },
                  { name: 'Population Impact', color: '#F59E0B' },
                  { name: 'Risk Accumulation', color: '#EF4444' },
                ].map(l => (
                  <div key={l.name} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 20, height: 3, background: l.color, borderRadius: 2 }} />
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{l.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* End-state KPIs */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 12 }}>
              {[
                { label: 'Final Fairness', value: lastPt?.fairness ?? 0, color: '#06B6D4' },
                { label: 'Approval Rate', value: `${lastPt?.approval ?? 0}%`, color: '#22C55E' },
                { label: 'Disparity', value: lastPt?.disparity ?? 0, color: '#3B82F6' },
                { label: 'Pop. Impact', value: lastPt?.population ?? 0, color: '#F59E0B' },
                { label: 'Risk Level', value: lastPt?.risk ?? 0, color: (lastPt?.risk ?? 0) > 50 ? '#EF4444' : '#22C55E' },
              ].map((k, i) => (
                <div key={i} className="glass-card" style={{ padding: '12px 14px', textAlign: 'center' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>{k.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: k.color }}>{k.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Area charts */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="glass-card" style={{ padding: 22 }}>
            <div className="section-header" style={{ marginBottom: 14 }}>
              <div className="section-title">Fairness Score Trajectory</div>
              <span style={{ fontSize: 11, color: (lastPt?.fairness ?? 0) > 50 ? '#22C55E' : '#EF4444', fontWeight: 600 }}>{(lastPt?.fairness ?? 0) > 50 ? '↑ Improving' : '↓ Declining'}</span>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={chartData} margin={{ left: -20 }}>
                <defs>
                  <linearGradient id="gradFairSim" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="fairness" name="Fairness" stroke="#06B6D4" strokeWidth={2.5} fill="url(#gradFairSim)" dot={{ r: 3, fill: '#06B6D4', strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-card" style={{ padding: 22 }}>
            <div className="section-header" style={{ marginBottom: 14 }}>
              <div className="section-title">Risk Accumulation Over Time</div>
              <span style={{ fontSize: 11, color: (lastPt?.risk ?? 0) < 30 ? '#22C55E' : '#EF4444', fontWeight: 600 }}>{(lastPt?.risk ?? 0) < 30 ? '✓ Low Risk' : '⚠ Elevated'}</span>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={chartData} margin={{ left: -20 }}>
                <defs>
                  <linearGradient id="gradRiskSim" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="risk" name="Risk" stroke="#EF4444" strokeWidth={2.5} fill="url(#gradRiskSim)" dot={{ r: 3, fill: '#EF4444', strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

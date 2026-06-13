'use client'
import AppLayout from '@/components/layout/AppLayout'
import { useState, useEffect, useRef } from 'react'
import { generateSimulationData } from '@/lib/simulation'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area, BarChart, Bar,
  RadarChart, PolarGrid, PolarAngleAxis, Radar
} from 'recharts'
import {
  TrendingUp, TrendingDown, Shield, DollarSign, AlertTriangle,
  Send, Sparkles, ChevronRight, Activity, ArrowUpRight,
  ArrowDownRight, FileCheck, BarChart2
} from 'lucide-react'

/* ─── Simulation data ─── */
const simData = generateSimulationData(10, 650, 0.75, 42)
const chartData = simData[0].data.map((pt, i) => ({
  year: String(pt.year),
  fairness:   Math.round(simData[0].data[i].fairness),
  approval:   Math.round(simData[1].data[i].approvalRate),
  disparity:  Math.round(simData[2].data[i].disparity),
  population: Math.round(simData[3].data[i].populationImpact),
  risk:       Math.round(simData[4].data[i].riskAccumulation),
}))

const barData = chartData.slice(0, 8).map((d, i) => ({
  year: d.year,
  approved: 60 + Math.round(Math.sin(i) * 18 + 38),
  rejected:  22 + Math.round(Math.cos(i) * 8  + 12),
}))

const radarData = [
  { m: 'Fairness',    v: 74 },
  { m: 'Compliance',  v: 92 },
  { m: 'Accuracy',    v: 87 },
  { m: 'Risk Mgmt',   v: 81 },
  { m: 'Data Quality',v: 91 },
  { m: 'Governance',  v: 95 },
]

const CHIPS = [
  { emoji: '📈', label: 'Why is rural disparity rising?' },
  { emoji: '⚖️', label: 'Which policy reduces bias most?' },
  { emoji: '🔍', label: 'Show RBI compliance gaps' },
  { emoji: '📋', label: 'Generate audit report now' },
  { emoji: '🔮', label: 'Predict 2035 outcomes' },
]

const BOT: Record<string, string> = {
  'Why is rural disparity rising?':
    'Rural disparity is driven by 3 compounding factors: (1) Credit scoring models weight postal codes as a proxy for rural location; (2) Gig economy income is 40% less consistently reported; (3) The model was trained on 78% urban data. Recommend applying geographic fairness constraints.',
  'Which policy reduces bias most?':
    'Simulation shows Threshold-at-650 with Fairness Weighting reduces bias by 34% while preserving 87% of revenue. Calibrated Equalized Odds reduces gender gap by 28% but costs 12% in approval rate.',
  'Show RBI compliance gaps':
    'Found 3 gaps: ① Fair Lending — WARNING: protected attribute in top-5 features; ② Audit Trail — WARNING: logs older than 90 days purged; ③ Data Localization — PASS. Deadline: Sep 30, 2025.',
  'Generate audit report now':
    '✓ Executive Summary ready  ✓ Bias Analysis complete  ✓ Compliance Matrix done  ✓ Recommendations drafted. Download available in the Audit Report module.',
  'Predict 2035 outcomes':
    'At current trajectory by 2035: Fairness score 78/100 (+34%), approval rate 71%, revenue impact +₹23Cr from bias reduction, regulatory fine exposure: ₹0 — fully compliant.',
}

interface Msg { role: 'user'|'bot'; text: string; time: string }

/* ─── Custom chart tooltip ─── */
function Tip({ active, payload, label }: { active?: boolean; payload?: Array<{color:string;name:string;value:number}>; label?: string }) {
  if (!active || !payload?.length) return null
  return (
    <div className="custom-tooltip">
      <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.8px', textTransform: 'uppercase', marginBottom: 8 }}>
        {label}
      </div>
      {payload.map((p, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: p.color, flexShrink: 0 }} />
          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{p.name}</span>
          <span style={{ fontSize: 12.5, fontWeight: 700, color: p.color, marginLeft: 'auto', paddingLeft: 12 }}>{p.value}</span>
        </div>
      ))}
    </div>
  )
}

/* ─── KPI card ─── */
function KPI({ label, value, sub, trend, up, Icon }: {
  label: string; value: string; sub: string;
  trend: string; up: boolean; Icon: React.ElementType;
}) {
  return (
    <div className="kpi-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
        <div className="kpi-icon">
          <Icon size={17} style={{ color: 'var(--accent)' }} />
        </div>
        <span className={`kpi-trend ${up ? 'up' : 'down'}`}>
          {up ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
          {trend}
        </span>
      </div>
      <div className="kpi-label">{label}</div>
      <div className={`kpi-value ${value.length > 6 ? 'sm' : ''}`}>{value}</div>
      <div className="kpi-sub">{sub}</div>
    </div>
  )
}

/* ─── Chart legend pill ─── */
function LegendPill({ color, label }: { color: string; label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{ width: 18, height: 3, background: color, borderRadius: 2, opacity: 0.9 }} />
      <span style={{ fontSize: 11.5, color: 'var(--text-muted)', fontWeight: 500 }}>{label}</span>
    </div>
  )
}

/* ══════════════ DASHBOARD PAGE ══════════════ */
export default function Dashboard() {
  const [msgs, setMsgs] = useState<Msg[]>([{
    role: 'bot',
    text: 'Hello. I am your Gemini AI Governance Assistant. Ask me about bias patterns, compliance gaps, or generate audit reports.',
    time: 'Now',
  }])
  const [input,  setInput]  = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs])

  const send = (text: string) => {
    if (!text.trim()) return
    const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    setMsgs(p => [...p, { role: 'user', text, time: now }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      const resp = BOT[text] || `Analyzing "${text}"… Based on DecisionTwin simulation data, I recommend reviewing fairness metrics and running a scenario test for detailed projections.`
      setMsgs(p => [...p, { role: 'bot', text: resp, time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) }])
      setTyping(false)
    }, 1300)
  }

  /* colours that adapt to CSS vars */
  const ac      = 'var(--accent)'
  const green   = 'var(--c-green)'
  const blue    = 'var(--c-blue)'
  const yellow  = 'var(--c-yellow)'
  const red     = 'var(--c-red)'
  const border  = 'var(--border)'
  const textMut = 'var(--text-muted)'

  return (
    <AppLayout>
      <div className="page-enter">

        {/* ── Page title ── */}
        <div style={{ marginBottom: 28 }}>
          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 26, fontWeight: 700,
            color: 'var(--text-primary)', letterSpacing: '-0.5px',
          }}>
            Executive Dashboard
          </h1>
          <p style={{ fontSize: 13, color: textMut, marginTop: 5, fontWeight: 400 }}>
            AI governance health, fairness metrics &amp; 10-year impact simulation
          </p>
        </div>

        {/* ── KPI Row ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 }}>
          <KPI label="Governance Score"     value="95 / 100" sub="Enterprise benchmark exceeded"         trend="+3 pts"    up Icon={Shield} />
          <KPI label="Compliance Readiness" value="98%"      sub="All regulatory frameworks active"      trend="+1.2%"     up Icon={FileCheck} />
          <KPI label="Revenue Impact"       value="₹5.4 Cr"  sub="Bias reduction benefit projected"      trend="+₹1.1 Cr" up Icon={DollarSign} />
          <KPI label="Fine Risk Exposure"   value="₹ 0"      sub="Zero exposure — fully compliant"       trend="Safe ✓"    up Icon={AlertTriangle} />
        </div>

        {/* ── Main: Chart + Copilot ── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 330px', gap: 20, marginBottom: 20 }}>

          {/* 10-Year Simulation Line Chart */}
          <div className="glass-card" style={{ padding: 24 }}>
            <div className="section-header">
              <div>
                <div className="section-title">10-Year AI Impact Simulation</div>
                <div className="section-subtitle">Fairness · Approval · Disparity · Risk — 2025 to 2035</div>
              </div>
              <button className="btn-ghost" style={{ fontSize: 12, padding: '6px 12px', gap: 5 }}>
                <Activity size={12} /> Run Simulation
              </button>
            </div>

            {/* Legend */}
            <div style={{ display: 'flex', gap: 18, marginBottom: 16, flexWrap: 'wrap' }}>
              <LegendPill color={ac}     label="Fairness" />
              <LegendPill color={green}  label="Approval Rate" />
              <LegendPill color={blue}   label="Disparity" />
              <LegendPill color={yellow} label="Population Impact" />
              <LegendPill color={red}    label="Risk Accumulation" />
            </div>

            <ResponsiveContainer width="100%" height={270}>
              <LineChart data={chartData} margin={{ top: 4, right: 6, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="2 5" stroke={border} />
                <XAxis dataKey="year" tick={{ fill: textMut, fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: textMut, fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<Tip />} />
                <Line type="monotone" dataKey="fairness"   name="Fairness"    stroke={ac}     strokeWidth={2.5} dot={{ r: 3.5, fill: ac,     strokeWidth: 0 }} activeDot={{ r: 6, stroke: 'var(--bg-card)', strokeWidth: 2 }} />
                <Line type="monotone" dataKey="approval"   name="Approval"    stroke={green}  strokeWidth={2.5} dot={{ r: 3.5, fill: green,  strokeWidth: 0 }} activeDot={{ r: 6, stroke: 'var(--bg-card)', strokeWidth: 2 }} />
                <Line type="monotone" dataKey="disparity"  name="Disparity"   stroke={blue}   strokeWidth={2.5} dot={{ r: 3.5, fill: blue,   strokeWidth: 0 }} activeDot={{ r: 6, stroke: 'var(--bg-card)', strokeWidth: 2 }} />
                <Line type="monotone" dataKey="population" name="Population"  stroke={yellow} strokeWidth={2}   dot={{ r: 3,   fill: yellow, strokeWidth: 0 }} strokeDasharray="5 3" />
                <Line type="monotone" dataKey="risk"       name="Risk"        stroke={red}    strokeWidth={2}   dot={{ r: 3,   fill: red,    strokeWidth: 0 }} strokeDasharray="5 3" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* AI Copilot Panel */}
          <div className="glass-card" style={{ padding: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

            {/* Header */}
            <div style={{ padding: '15px 18px', borderBottom: `1px solid ${border}`, display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--accent-muted)', border: '1px solid var(--accent-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Sparkles size={14} style={{ color: ac }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>Gemini AI Copilot</div>
                <div style={{ fontSize: 10.5, color: textMut, display: 'flex', alignItems: 'center', gap: 5, marginTop: 1 }}>
                  <span className="status-dot green" />
                  Governance Assistant · Active
                </div>
              </div>
            </div>

            {/* Quick prompts */}
            <div style={{ padding: '10px 14px', borderBottom: `1px solid ${border}`, display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '1.5px', color: textMut, textTransform: 'uppercase', marginBottom: 3 }}>
                Quick Prompts
              </div>
              {CHIPS.map(c => (
                <button key={c.label} className="copilot-chip" onClick={() => send(c.label)}>
                  <span style={{ fontSize: 13 }}>{c.emoji}</span>
                  <span style={{ fontSize: 12 }}>{c.label}</span>
                </button>
              ))}
            </div>

            {/* Chat messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 10, minHeight: 0 }}>
              {msgs.map((m, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: m.role === 'user' ? 'flex-end' : 'flex-start', gap: 4 }}>
                  {m.role === 'bot' && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 1 }}>
                      <div style={{ width: 16, height: 16, borderRadius: '50%', background: ac, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, fontWeight: 800, color: 'white' }}>G</div>
                      <span style={{ fontSize: 10, color: ac, fontWeight: 600 }}>Gemini</span>
                    </div>
                  )}
                  <div className={m.role === 'bot' ? 'bubble-bot' : 'bubble-user'}>{m.text}</div>
                  <span style={{ fontSize: 10, color: textMut, padding: '0 2px' }}>{m.time}</span>
                </div>
              ))}
              {typing && (
                <div style={{ display: 'flex', gap: 4, alignItems: 'center', padding: '6px 2px' }}>
                  {[0,1,2].map(d => (
                    <div key={d} style={{ width: 5, height: 5, borderRadius: '50%', background: ac, animation: `pulse-glow 1.2s ease-in-out ${d*0.2}s infinite` }} />
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Input row */}
            <div style={{ padding: '10px 14px', borderTop: `1px solid ${border}`, display: 'flex', gap: 8 }}>
              <input
                className="dt-input"
                style={{ flex: 1, height: 36 }}
                placeholder="Ask about bias, risk, compliance…"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && send(input)}
              />
              <button
                onClick={() => send(input)}
                style={{ width: 36, height: 36, background: ac, border: 'none', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0, transition: 'opacity 0.18s' }}
                onMouseOver={e => (e.currentTarget.style.opacity = '0.8')}
                onMouseOut={e  => (e.currentTarget.style.opacity = '1')}
              >
                <Send size={13} color="white" />
              </button>
            </div>
          </div>
        </div>

        {/* ── Bottom row: Bar + Radar + System Health ── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 230px 1fr', gap: 20 }}>

          {/* Bar chart — Application Volume */}
          <div className="glass-card" style={{ padding: 24 }}>
            <div className="section-header" style={{ marginBottom: 14 }}>
              <div>
                <div className="section-title">Application Volume</div>
                <div className="section-subtitle">Approved vs Rejected by year</div>
              </div>
              <button className="btn-ghost" style={{ padding: '5px 10px', fontSize: 11.5 }}>
                <ChevronRight size={12} />
              </button>
            </div>
            <ResponsiveContainer width="100%" height={210}>
              <BarChart data={barData} margin={{ left: -22, top: 4 }} barGap={3} barCategoryGap="32%">
                <CartesianGrid strokeDasharray="2 5" stroke={border} vertical={false} />
                <XAxis dataKey="year" tick={{ fill: textMut, fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: textMut, fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<Tip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
                <Bar dataKey="approved" name="Approved" fill={ac}    radius={[5,5,0,0]} />
                <Bar dataKey="rejected" name="Rejected" fill="var(--bg-elevated)" radius={[5,5,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Radar — Health */}
          <div className="glass-card" style={{ padding: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Health Radar</div>
            <div style={{ fontSize: 11.5, color: textMut, marginBottom: 10 }}>6-axis governance score</div>
            <ResponsiveContainer width="100%" height={185}>
              <RadarChart data={radarData} outerRadius="75%">
                <PolarGrid stroke={border} />
                <PolarAngleAxis dataKey="m" tick={{ fill: textMut, fontSize: 9.5 }} />
                <Radar dataKey="v" name="Score" stroke={ac} fill={ac} fillOpacity={0.14} strokeWidth={2} />
                <Tooltip content={<Tip />} />
              </RadarChart>
            </ResponsiveContainer>
            <div style={{ textAlign: 'center', fontSize: 13, color: textMut, marginTop: 6 }}>
              Avg: <span style={{ color: ac, fontWeight: 700, fontSize: 15 }}>86.7</span>
            </div>
          </div>

          {/* System Health progress bars */}
          <div className="glass-card" style={{ padding: 24 }}>
            <div className="section-header" style={{ marginBottom: 18 }}>
              <div>
                <div className="section-title">System Health</div>
                <div className="section-subtitle">Real-time model performance</div>
              </div>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: green, fontWeight: 600 }}>
                <span className="status-dot green" /> Operational
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
              {[
                { label: 'Model Accuracy',   value: 87.3, color: green  },
                { label: 'Fairness Score',   value: 74,   color: ac     },
                { label: 'Compliance Index', value: 82,   color: blue   },
                { label: 'Risk Exposure',    value: 28,   color: red    },
                { label: 'Data Quality',     value: 91,   color: yellow },
              ].map(s => (
                <div key={s.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7 }}>
                    <span style={{ fontSize: 12.5, color: 'var(--text-secondary)', fontWeight: 500 }}>{s.label}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: s.color, fontVariantNumeric: 'tabular-nums' }}>{s.value}%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${s.value}%`, background: s.color, opacity: 0.85 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </AppLayout>
  )
}

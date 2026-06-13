'use client'
import AppLayout from '@/components/layout/AppLayout'
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts'
import { useState } from 'react'
import { TrendingUp, TrendingDown, Check, Minus, ChevronRight, Zap, Star } from 'lucide-react'

const MODELS = [
  { id:'lr',  name:'Logistic Regression', icon:'○', color:'#06B6D4', accuracy:93, compliance:75,  explainability:96, risk:26, govScore:88, fairness:82, riskLevel:'Low' },
  { id:'rf',  name:'Random Forest',       icon:'△', color:'#22C55E', accuracy:93, compliance:85,  explainability:86, risk:17, govScore:88, fairness:79, riskLevel:'Low' },
  { id:'rn',  name:'Random Network',      icon:'□', color:'#3B82F6', accuracy:83, compliance:81,  explainability:71, risk:24, govScore:83, fairness:74, riskLevel:'Low' },
  { id:'xgb', name:'XGBoost',             icon:'◇', color:'#FF8A26', accuracy:82, compliance:81,  explainability:74, risk:26, govScore:96, fairness:80, riskLevel:'Low' },
  { id:'nn',  name:'Neural Network',      icon:'◉', color:'#EF4444', accuracy:78, compliance:63,  explainability:45, risk:36, govScore:65, fairness:58, riskLevel:'High' },
  { id:'dm',  name:'Deural Mbsolt',       icon:'⬡', color:'#8B5CF6', accuracy:83, compliance:26,  explainability:79, risk:26, govScore:15, fairness:72, riskLevel:'High' },
  { id:'cm',  name:'Custom Models',       icon:'⬢', color:'#F59E0B', accuracy:83, compliance:26,  explainability:73, risk:40, govScore:15, fairness:68, riskLevel:'High' },
]

const COPILOT_CHIPS = [
  'Compare models for testing fairness',
  'Why try partial testing for key attributes, please learn the reports',
  'Generate audit report',
]

function TrendIcon({ value, threshold = 80 }: { value: number, threshold?: number }) {
  if (value >= threshold) return <TrendingUp size={11} style={{ color: '#22C55E' }} />
  if (value >= 60) return <Minus size={11} style={{ color: '#F59E0B' }} />
  return <TrendingDown size={11} style={{ color: '#EF4444' }} />
}

export default function ModelComparison() {
  const [selected, setSelected] = useState<string>('rf')
  const sel = MODELS.find(m => m.id === selected) || MODELS[1]

  const perfData = [
    { metric: 'Accuracy', value: sel.accuracy },
    { metric: 'Compliance', value: sel.compliance },
    { metric: 'Fairness', value: sel.fairness },
    { metric: 'Explainability', value: sel.explainability },
    { metric: 'Governance', value: sel.govScore },
  ]
  const riskData = [
    { metric: 'Legal Risk', value: 100 - sel.risk },
    { metric: 'Data Quality', value: 78 },
    { metric: 'Audit Trail', value: sel.govScore },
    { metric: 'Oversight', value: 82 },
  ]

  return (
    <AppLayout>
      <div className="page-enter" style={{ display: 'grid', gridTemplateColumns: '180px 1fr 200px', gap: 20 }}>
        {/* LEFT: Governance score + model list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="kpi-card cyan" style={{ padding: '18px 16px' }}>
            <div className="kpi-label">Governance Score</div>
            <div className="kpi-value" style={{ fontSize: 28, color: 'var(--cyan)' }}>95/100</div>
            <div className="kpi-sub"><TrendingUp size={13} style={{ color: '#22C55E' }} /> +2 this week</div>
          </div>

          <div className="glass-card" style={{ padding: '10px 6px', flex: 1 }}>
            {MODELS.map(m => (
              <button
                key={m.id}
                onClick={() => setSelected(m.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 9, width: '100%',
                  padding: '9px 10px', borderRadius: 9, marginBottom: 3,
                  background: selected === m.id ? `${m.color}12` : 'transparent',
                  border: selected === m.id ? `1px solid ${m.color}33` : '1px solid transparent',
                  cursor: 'pointer', textAlign: 'left',
                  borderLeft: selected === m.id ? `2px solid ${m.color}` : '2px solid transparent',
                  transition: 'all 0.18s ease',
                }}
              >
                <span style={{ fontSize: 13, color: m.color }}>{m.icon}</span>
                <span style={{ fontSize: 12.5, color: selected === m.id ? m.color : 'var(--text-muted)', fontWeight: selected === m.id ? 600 : 400, lineHeight: 1.2 }}>{m.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* CENTER: Comparison table + radar charts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Table header */}
          <div className="glass-card" style={{ padding: 22 }}>
            <div className="section-header" style={{ marginBottom: 16 }}>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>Multi Model Comparison Lab</h2>
              <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />
            </div>

            {/* Column headers */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr repeat(5,1fr) 1.2fr', gap: 4, marginBottom: 4 }}>
              {['Model','Accuracy','Compliance','Explainability','Risk','Risk Score','Gov Score'].map(h => (
                <div key={h} style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, padding: '0 6px' }}>{h}</div>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr repeat(5,1fr) 1.2fr', gap: 4, marginBottom: 10 }}>
              {['','Accuracy','Compliance','Risk Score','','Gov Score',''].map((h,i) => (
                <div key={i} style={{ fontSize: 10, color: 'var(--text-muted)', opacity: 0.6, padding: '0 6px' }}>{h}</div>
              ))}
            </div>

            {/* Rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {MODELS.map(m => (
                <div
                  key={m.id}
                  onClick={() => setSelected(m.id)}
                  style={{
                    display: 'grid', gridTemplateColumns: '1.5fr repeat(5,1fr) 1.2fr',
                    gap: 4, padding: '10px 6px', borderRadius: 9, cursor: 'pointer',
                    background: selected === m.id ? `${m.color}08` : 'transparent',
                    border: `1px solid ${selected === m.id ? `${m.color}22` : 'transparent'}`,
                    transition: 'all 0.15s ease',
                  }}
                >
                  <div style={{ fontSize: 13, fontWeight: selected === m.id ? 700 : 400, color: selected === m.id ? m.color : 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: 7 }}>
                    <span style={{ color: m.color }}>{m.icon}</span>{m.name}
                  </div>
                  <div style={{ fontSize: 13, color: m.accuracy > 85 ? '#22C55E' : 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    {m.accuracy}% <TrendIcon value={m.accuracy} />
                  </div>
                  <div style={{ fontSize: 13, color: m.compliance > 75 ? '#22C55E' : m.compliance > 50 ? '#F59E0B' : '#EF4444', display: 'flex', alignItems: 'center', gap: 4 }}>
                    {m.compliance} {m.compliance > 75 ? <TrendingUp size={11} style={{ color: '#22C55E' }} /> : <TrendingDown size={11} style={{ color: '#EF4444' }} />}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-dim)' }}>{m.explainability}%</div>
                  <div style={{ fontSize: 13, color: m.risk < 25 ? '#22C55E' : '#EF4444', display: 'flex', alignItems: 'center', gap: 4 }}>
                    {m.risk} {m.risk < 25 && <Check size={11} style={{ color: '#22C55E' }} />}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{m.risk}%</div>
                  <div style={{ fontSize: 13, color: m.govScore > 70 ? '#94A3B8' : '#EF4444' }}>{m.govScore}% {m.riskLevel}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Radar charts */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="glass-card" style={{ padding: 20 }}>
              <div className="section-header" style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>Performance Metrics</div>
                <ChevronRight size={13} style={{ color: 'var(--text-muted)' }} />
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <RadarChart data={perfData}>
                  <PolarGrid stroke="rgba(255,255,255,0.07)" />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                  <Radar dataKey="value" stroke={sel.color} fill={sel.color} fillOpacity={0.12} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="glass-card" style={{ padding: 20 }}>
              <div className="section-header" style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>Risk & Governance Profile</div>
                <ChevronRight size={13} style={{ color: 'var(--text-muted)' }} />
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <RadarChart data={riskData}>
                  <PolarGrid stroke="rgba(255,255,255,0.07)" />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                  <Radar dataKey="value" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.12} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recommendation */}
          <div className="glass-card border-neon-orange" style={{ padding: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <Star size={15} style={{ color: '#FF8A26' }} />
              <span style={{ fontSize: 13, fontWeight: 700, color: '#FF8A26' }}>Recommended Model: XGBoost</span>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-dim)', lineHeight: 1.65 }}>
              XGBoost delivers the best balance of accuracy (82%), fairness (80%), and compliance (81%). Highest governance score at 96/100. Recommended for production deployment with fairness-aware optimization constraints applied.
            </p>
          </div>
        </div>

        {/* RIGHT: Projected fine + Gemini */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="kpi-card green" style={{ padding: '18px 16px' }}>
            <div className="kpi-label">Projected Regulatory Fine</div>
            <div className="kpi-value" style={{ fontSize: 28, color: 'var(--green)' }}>₹0</div>
            <div className="kpi-sub"><Check size={13} style={{ color: '#22C55E' }} /> Zero exposure</div>
          </div>

          <div className="glass-card" style={{ padding: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 14 }}>
              <div className="gemini-logo" style={{ width: 22, height: 22 }}>
                <div className="gemini-logo-inner" style={{ width: 17, height: 17 }}>
                  <span style={{ fontSize: 8, color: 'var(--cyan)', fontWeight: 900 }}>G</span>
                </div>
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--cyan)' }}>Gemini Governance</div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Governance Assistant</div>
              </div>
            </div>
            {COPILOT_CHIPS.map(chip => (
              <button key={chip} className="copilot-chip" style={{ marginBottom: 7, fontSize: 12 }}>{chip}</button>
            ))}
          </div>

          {/* Selected model detail */}
          <div className="glass-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 10, letterSpacing: '0.5px' }}>SELECTED MODEL</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <span style={{ fontSize: 18, color: sel.color }}>{sel.icon}</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: sel.color }}>{sel.name}</span>
            </div>
            {[
              { l:'Accuracy', v:`${sel.accuracy}%`, c:'var(--text-primary)' },
              { l:'Fairness', v:`${sel.fairness}%`, c: sel.fairness>75?'#22C55E':'#F59E0B' },
              { l:'Risk', v:`${sel.risk}%`, c: sel.risk<25?'#22C55E':'#EF4444' },
              { l:'Gov Score', v:`${sel.govScore}%`, c: sel.govScore>80?'#22C55E':'#F59E0B' },
            ].map(row => (
              <div key={row.l} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{row.l}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: row.c }}>{row.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

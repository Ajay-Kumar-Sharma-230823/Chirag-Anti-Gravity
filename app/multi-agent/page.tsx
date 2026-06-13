'use client'
import AppLayout from '@/components/layout/AppLayout'
import { useState } from 'react'
import { Play, RefreshCw, CheckCircle, AlertTriangle, Clock, Zap, Network } from 'lucide-react'

const AGENTS = [
  { id: 'bias',       name: 'Bias Detector',         role: 'Scans protected attribute correlations in SHAP values',    color: 'var(--c-red)',    emoji: '🔍', status: 'active'     },
  { id: 'compliance', name: 'Compliance Auditor',     role: 'Validates against RBI, EU AI Act & DPDP frameworks',       color: 'var(--c-blue)',   emoji: '📋', status: 'active'     },
  { id: 'fairness',   name: 'Fairness Optimizer',     role: 'Applies fairness constraints to model decision outputs',   color: 'var(--c-green)',  emoji: '⚖️', status: 'idle'       },
  { id: 'explainer',  name: 'Explainability Engine',  role: 'Generates SHAP and LIME decision explanations',            color: 'var(--c-purple)', emoji: '💡', status: 'active'     },
  { id: 'monitor',    name: 'Live Monitor',           role: 'Tracks model drift and performance decay signals',          color: 'var(--c-yellow)', emoji: '📡', status: 'processing' },
  { id: 'gemini',     name: 'Gemini Coordinator',     role: 'Orchestrates all agents and synthesizes findings',         color: 'var(--accent)',   emoji: '🤖', status: 'active'     },
]

const ALL_LOGS = [
  { agent: 'Bias Detector',         msg: 'Gender feature SHAP value: 0.142 — threshold exceeded (0.10)', type: 'critical', time: '00:02' },
  { agent: 'Compliance Auditor',    msg: 'RBI Fair Lending: WARNING — protected attribute in top-5 features', type: 'warning', time: '00:04' },
  { agent: 'Gemini Coordinator',    msg: 'Orchestrating remediation workflow across 3 specialized agents', type: 'info', time: '00:06' },
  { agent: 'Fairness Optimizer',    msg: 'Applying Calibrated Equalized Odds constraint to output layer…', type: 'info', time: '00:09' },
  { agent: 'Explainability Engine', msg: 'SHAP waterfall diagrams generated for 1,240 borderline cases', type: 'success', time: '00:12' },
  { agent: 'Live Monitor',          msg: 'Approval rate delta: -2.3% from 30-day baseline — drift detected', type: 'warning', time: '00:15' },
  { agent: 'Gemini Coordinator',    msg: '✓ Multi-agent consensus reached: Deploy with fairness patch v2.1', type: 'success', time: '00:18' },
]

const STATUS_STYLE: Record<string, { color: string; bg: string }> = {
  active:     { color: 'var(--c-green)',  bg: 'var(--c-green-bg)'  },
  idle:       { color: 'var(--text-muted)', bg: 'var(--bg-elevated)' },
  processing: { color: 'var(--c-yellow)', bg: 'var(--c-yellow-bg)' },
  error:      { color: 'var(--c-red)',    bg: 'var(--c-red-bg)'    },
}

const LOG_STYLE: Record<string, { bg: string; border: string }> = {
  critical: { bg: 'var(--c-red-bg)',    border: 'rgba(224,107,107,0.25)' },
  warning:  { bg: 'var(--c-yellow-bg)', border: 'rgba(212,160,23,0.2)'   },
  success:  { bg: 'var(--c-green-bg)',  border: 'rgba(92,184,122,0.2)'   },
  info:     { bg: 'var(--bg-elevated)', border: 'var(--border-soft)'      },
}

const LOG_ICON: Record<string, React.ReactNode> = {
  critical: <AlertTriangle size={12} style={{ color: 'var(--c-red)'    }} />,
  warning:  <Clock         size={12} style={{ color: 'var(--c-yellow)' }} />,
  success:  <CheckCircle   size={12} style={{ color: 'var(--c-green)'  }} />,
  info:     <Zap           size={12} style={{ color: 'var(--c-blue)'   }} />,
}

export default function MultiAgent() {
  const [running, setRunning]       = useState(false)
  const [visibleLogs, setVisibleLogs] = useState(ALL_LOGS.slice(0, 2))

  const runPipeline = () => {
    setRunning(true)
    setVisibleLogs([])
    let i = 0
    const id = setInterval(() => {
      if (i < ALL_LOGS.length) {
        setVisibleLogs(prev => [...prev, ALL_LOGS[i++]])
      } else {
        setRunning(false)
        clearInterval(id)
      }
    }, 750)
  }

  const activeCount  = AGENTS.filter(a => a.status === 'active').length
  const issueCount   = visibleLogs.filter(l => l.type === 'critical' || l.type === 'warning').length
  const consensus    = visibleLogs.some(l => l.msg.includes('consensus'))

  return (
    <AppLayout>
      <div className="page-enter">

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 26 }}>
          <div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 5, letterSpacing: '-0.3px' }}>
              Multi-Agent AI Architecture
            </h1>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 400 }}>
              Specialized AI agents working in concert — bias, compliance, fairness, monitoring &amp; Gemini coordination
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexShrink: 0 }}>
            <button className="btn-ghost" onClick={() => setVisibleLogs(ALL_LOGS)}>
              <RefreshCw size={13} /> Load Demo
            </button>
            <button className="btn-primary" onClick={runPipeline} disabled={running}>
              {running ? <span className="spinner" /> : <><Play size={13} /> Run Pipeline</>}
            </button>
          </div>
        </div>

        {/* KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 24 }}>
          {[
            { label: 'Active Agents',    value: String(activeCount),                   color: 'var(--c-green)'  },
            { label: 'Pipeline Status',  value: running ? 'Running…' : 'Standby',     color: running ? 'var(--c-yellow)' : 'var(--c-green)' },
            { label: 'Issues Detected',  value: String(issueCount),                   color: issueCount > 0 ? 'var(--c-red)' : 'var(--c-green)' },
            { label: 'Consensus',        value: consensus ? 'Reached ✓' : 'Pending',  color: consensus ? 'var(--c-green)' : 'var(--text-muted)' },
          ].map((k, i) => (
            <div key={i} className="kpi-card" style={{ padding: '16px 18px' }}>
              <div className="kpi-label">{k.label}</div>
              <div className="kpi-value sm" style={{ color: k.color }}>{k.value}</div>
            </div>
          ))}
        </div>

        {/* Main */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 20 }}>

          {/* Agent topology */}
          <div className="glass-card" style={{ padding: 24 }}>
            <div className="section-header">
              <div className="section-title">Agent Network Topology</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span className="status-dot green" style={{ animation: 'pulse-glow 1.5s ease infinite' }} />
                <span style={{ fontSize: 11, color: 'var(--c-green)', fontWeight: 600 }}>Live</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 20 }}>
              {AGENTS.map(a => {
                const st = STATUS_STYLE[a.status] ?? STATUS_STYLE.idle
                const isLive = a.status === 'active' || a.status === 'processing'
                return (
                  <div
                    key={a.id}
                    className="agent-node"
                    style={{
                      borderColor: isLive ? a.color : 'var(--border)',
                      boxShadow:   isLive ? `0 0 16px ${st.bg}` : 'none',
                    }}
                  >
                    <div style={{ fontSize: 28, marginBottom: 8 }}>{a.emoji}</div>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 5 }}>{a.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.45, marginBottom: 12 }}>{a.role}</div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '2px 9px', borderRadius: 100, background: st.bg, border: `1px solid ${st.color}22` }}>
                      <span style={{ width: 5, height: 5, borderRadius: '50%', background: st.color, display: 'block', animation: isLive ? 'pulse-glow 1.5s ease infinite' : 'none' }} />
                      <span style={{ fontSize: 9.5, color: st.color, fontWeight: 700, letterSpacing: '0.8px', textTransform: 'uppercase' }}>{a.status}</span>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Data flows */}
            <div style={{ padding: '14px 16px', background: 'var(--bg-card-alt)', borderRadius: 10, border: '1px solid var(--border)' }}>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 10, letterSpacing: '1.2px', textTransform: 'uppercase' }}>
                Agent Data Flows
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {[
                  { from: 'Bias Detector',   to: 'Gemini',       label: 'Bias Report'         },
                  { from: 'Compliance',      to: 'Gemini',       label: 'Audit Status'        },
                  { from: 'Fairness',        to: 'Bias',         label: 'Constraint Feedback' },
                  { from: 'Explainer',       to: 'Compliance',   label: 'SHAP Reports'        },
                  { from: 'Monitor',         to: 'Gemini',       label: 'Drift Alerts'        },
                ].map((c, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 10px', background: 'var(--bg-elevated)', borderRadius: 6, border: '1px solid var(--border-soft)' }}>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.from} → {c.to}</span>
                    <span style={{ fontSize: 10, color: 'var(--accent)', fontWeight: 600 }}>{c.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Log panel */}
          <div className="glass-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', maxHeight: 600 }}>
            <div className="section-header" style={{ marginBottom: 14 }}>
              <div className="section-title">Pipeline Log</div>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{visibleLogs.length}/{ALL_LOGS.length} events</span>
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, overflowY: 'auto' }}>
              {visibleLogs.map((log, i) => {
                const s = LOG_STYLE[log.type] ?? LOG_STYLE.info
                return (
                  <div
                    key={i}
                    style={{ padding: '11px 13px', borderRadius: 9, background: s.bg, border: `1px solid ${s.border}`, animation: 'fadeInUp 0.25s ease' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 5 }}>
                      {LOG_ICON[log.type]}
                      <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)' }}>{log.agent}</span>
                      <span style={{ fontSize: 10, color: 'var(--text-muted)', marginLeft: 'auto', fontFamily: 'monospace' }}>{log.time}</span>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5 }}>{log.msg}</div>
                  </div>
                )
              })}
              {running && (
                <div style={{ display: 'flex', gap: 4, alignItems: 'center', padding: '10px 13px' }}>
                  {[0,1,2].map(d => (
                    <div key={d} style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--accent)', animation: `pulse-glow 1.2s ease-in-out ${d*0.2}s infinite` }} />
                  ))}
                  <span style={{ fontSize: 12, color: 'var(--accent)', marginLeft: 5 }}>Processing…</span>
                </div>
              )}
              {!running && visibleLogs.length === 0 && (
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 40, color: 'var(--text-muted)', textAlign: 'center' }}>
                  <Play size={30} style={{ marginBottom: 12, opacity: 0.25 }} />
                  <div style={{ fontSize: 13 }}>Click "Run Pipeline" to start multi-agent analysis</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

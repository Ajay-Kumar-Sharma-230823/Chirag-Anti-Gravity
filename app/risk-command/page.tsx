'use client'
import AppLayout from '@/components/layout/AppLayout'
import { useState, useEffect } from 'react'
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area
} from 'recharts'
import { AlertTriangle, Shield, Activity, TrendingUp, Bell, CheckCircle, Clock, Zap } from 'lucide-react'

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

const RISK_TIMELINE = Array.from({ length: 12 }, (_, i) => ({
  month: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i],
  bias: Math.round(30 + Math.sin(i * 0.5) * 15 + Math.random() * 10),
  compliance: Math.round(70 + Math.cos(i * 0.4) * 10 + Math.random() * 8),
  model: Math.round(50 + Math.sin(i * 0.7) * 12 + Math.random() * 8),
}))

const RADAR_DATA = [
  { metric: 'Bias Risk', value: 72 },
  { metric: 'Compliance', value: 85 },
  { metric: 'Model Drift', value: 45 },
  { metric: 'Data Quality', value: 88 },
  { metric: 'Explainability', value: 63 },
  { metric: 'Fairness', value: 70 },
]

const ACTIVE_ALERTS = [
  { id: 1, type: 'critical', title: 'Gender Bias Spike Detected', desc: 'SHAP attribution for gender jumped to 14.2% (threshold: 10%)', time: '2m ago', status: 'active' },
  { id: 2, type: 'warning', title: 'EU AI Act Deadline: 47 Days', desc: 'Explainability documentation incomplete for high-risk category', time: '1h ago', status: 'active' },
  { id: 3, type: 'warning', title: 'Model Drift Detected', desc: 'Approval rate shifted 8.3% from baseline over 30 days', time: '3h ago', status: 'reviewing' },
  { id: 4, type: 'info', title: 'New Training Data Available', desc: '2.3M new anonymized lending records ready for re-training', time: '1d ago', status: 'pending' },
  { id: 5, type: 'success', title: 'RBI Audit Completed', desc: 'Digital Lending Guidelines audit passed with score 82/100', time: '2d ago', status: 'resolved' },
]

const RISK_CATEGORIES = [
  { name: 'Algorithmic Bias', score: 72, trend: '+3', color: '#EF4444', impact: 'Critical' },
  { name: 'Regulatory Compliance', score: 85, trend: '-1', color: '#22C55E', impact: 'Low' },
  { name: 'Model Drift', score: 45, trend: '+8', color: '#F59E0B', impact: 'Medium' },
  { name: 'Data Quality', score: 88, trend: '+2', color: '#22C55E', impact: 'Low' },
  { name: 'Explainability Gap', score: 63, trend: '+5', color: '#F59E0B', impact: 'Medium' },
  { name: 'Operational Risk', score: 31, trend: '-2', color: '#22C55E', impact: 'Low' },
]

type AlertType = { id: number; type: string; title: string; desc: string; time: string; status: string }

function alertIcon(type: string) {
  if (type === 'critical') return <AlertTriangle size={14} style={{ color: '#EF4444' }} />
  if (type === 'warning') return <Clock size={14} style={{ color: '#F59E0B' }} />
  if (type === 'success') return <CheckCircle size={14} style={{ color: '#22C55E' }} />
  return <Bell size={14} style={{ color: '#3B82F6' }} />
}

export default function RiskCommand() {
  const [alerts, setAlerts] = useState<AlertType[]>(ACTIVE_ALERTS)
  const [overallRisk, setOverallRisk] = useState(58)

  // Simulate live risk updates
  useEffect(() => {
    const interval = setInterval(() => {
      setOverallRisk(prev => Math.max(40, Math.min(80, prev + (Math.random() - 0.5) * 3)))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const dismissAlert = (id: number) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'dismissed' } : a))
  }

  return (
    <AppLayout>
      <div className="page-enter">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>Risk Command Center</h1>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Live risk monitoring, alert management, and threat intelligence dashboard</p>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.25)', borderRadius: 9 }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#22C55E', animation: 'pulse-glow 2s ease infinite' }} />
              <span style={{ fontSize: 12, color: '#22C55E', fontWeight: 600 }}>Live Monitoring Active</span>
            </div>
            <button className="btn-primary" style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 7 }}>
              <Zap size={14} /> Run Risk Scan
            </button>
          </div>
        </div>

        {/* KPI row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 22 }}>
          {[
            { label: 'Overall Risk Score', value: `${Math.round(overallRisk)}/100`, color: overallRisk > 60 ? '#EF4444' : '#F59E0B', accent: overallRisk > 60 ? 'red' : 'yellow', icon: <AlertTriangle size={20} style={{ color: '#EF4444' }} /> },
            { label: 'Active Alerts', value: alerts.filter(a=>a.status==='active').length, color: '#F59E0B', accent: 'yellow', icon: <Bell size={20} style={{ color: '#F59E0B' }} /> },
            { label: 'Compliance Score', value: '85%', color: '#22C55E', accent: 'green', icon: <Shield size={20} style={{ color: '#22C55E' }} /> },
            { label: 'Model Drift Level', value: '45%', color: '#3B82F6', accent: 'cyan', icon: <Activity size={20} style={{ color: '#3B82F6' }} /> },
          ].map((k, i) => (
            <div key={i} className={`kpi-card ${k.accent}`} style={{ padding: '18px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
                <div className="kpi-label" style={{ marginBottom: 0 }}>{k.label}</div>
                {k.icon}
              </div>
              <div className="kpi-value" style={{ fontSize: 26, color: k.color }}>{k.value}</div>
            </div>
          ))}
        </div>

        {/* Main grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 300px', gap: 18, marginBottom: 18 }}>
          {/* Risk timeline */}
          <div className="glass-card" style={{ padding: 22 }}>
            <div className="section-header" style={{ marginBottom: 14 }}>
              <div className="section-title">Risk Trend (12 Months)</div>
              <span style={{ fontSize: 11, color: '#EF4444', fontWeight: 600 }}>Bias ↑ Trending</span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={RISK_TIMELINE} margin={{ left: -25 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="bias" name="Bias Risk" stroke="#EF4444" strokeWidth={2.5} dot={{ r: 3, fill: '#EF4444', strokeWidth: 0 }} activeDot={{ r: 5 }} />
                <Line type="monotone" dataKey="compliance" name="Compliance" stroke="#22C55E" strokeWidth={2.5} dot={{ r: 3, fill: '#22C55E', strokeWidth: 0 }} activeDot={{ r: 5 }} />
                <Line type="monotone" dataKey="model" name="Model Drift" stroke="#F59E0B" strokeWidth={2.5} dot={{ r: 3, fill: '#F59E0B', strokeWidth: 0 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Risk categories */}
          <div className="glass-card" style={{ padding: 22 }}>
            <div className="section-title" style={{ marginBottom: 14 }}>Risk Category Breakdown</div>
            {RISK_CATEGORIES.map((cat, i) => (
              <div key={i} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
                  <span style={{ fontSize: 12.5, color: 'var(--text-dim)' }}>{cat.name}</span>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span style={{ fontSize: 11, color: cat.trend.startsWith('+') ? '#EF4444' : '#22C55E', fontWeight: 600 }}>{cat.trend}</span>
                    <span style={{ fontSize: 12, fontWeight: 800, color: cat.color }}>{cat.score}</span>
                    <span className="badge" style={{ fontSize: 10, padding: '2px 7px', background: `${cat.color}15`, color: cat.color, border: `1px solid ${cat.color}30` }}>{cat.impact}</span>
                  </div>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${cat.score}%`, background: cat.color }} />
                </div>
              </div>
            ))}
          </div>

          {/* Radar */}
          <div className="glass-card" style={{ padding: 18 }}>
            <div className="section-title" style={{ marginBottom: 10 }}>Risk Profile Radar</div>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={RADAR_DATA}>
                <PolarGrid stroke="rgba(255,255,255,0.06)" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} />
                <Radar dataKey="value" stroke="#EF4444" fill="#EF4444" fillOpacity={0.1} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
            <div style={{ textAlign: 'center', marginTop: 8 }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: '#F59E0B' }}>{Math.round(overallRisk)}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Overall Risk Score</div>
            </div>
          </div>
        </div>

        {/* Alerts panel */}
        <div className="glass-card" style={{ padding: 22 }}>
          <div className="section-header" style={{ marginBottom: 16 }}>
            <div>
              <div className="section-title">Active Alerts & Incidents</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{alerts.filter(a=>a.status==='active').length} active · {alerts.filter(a=>a.status==='resolved').length} resolved</div>
            </div>
            <button className="btn-ghost" style={{ fontSize: 12 }}>Mark All Read</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {alerts.filter(a => a.status !== 'dismissed').map(alert => (
              <div key={alert.id} style={{
                display: 'flex', alignItems: 'flex-start', gap: 12,
                padding: '14px 16px', borderRadius: 10,
                background: alert.type === 'critical' ? 'rgba(239,68,68,0.06)' : alert.type === 'warning' ? 'rgba(245,158,11,0.06)' : alert.type === 'success' ? 'rgba(34,197,94,0.06)' : 'rgba(59,130,246,0.06)',
                border: `1px solid ${alert.type === 'critical' ? 'rgba(239,68,68,0.2)' : alert.type === 'warning' ? 'rgba(245,158,11,0.15)' : alert.type === 'success' ? 'rgba(34,197,94,0.15)' : 'rgba(59,130,246,0.15)'}`,
                transition: 'all 0.18s ease',
                opacity: alert.status === 'resolved' ? 0.6 : 1,
              }}>
                <div style={{ marginTop: 2, flexShrink: 0 }}>{alertIcon(alert.type)}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 3 }}>
                    <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)' }}>{alert.title}</span>
                    <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{alert.time}</span>
                    <span style={{ marginLeft: 'auto', fontSize: 10, padding: '2px 8px', borderRadius: 6, background: `${alert.status==='active'?'#EF4444':alert.status==='resolved'?'#22C55E':'#F59E0B'}15`, color: alert.status==='active'?'#EF4444':alert.status==='resolved'?'#22C55E':'#F59E0B', fontWeight: 600 }}>
                      {alert.status.toUpperCase()}
                    </span>
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.5 }}>{alert.desc}</div>
                </div>
                <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                  {alert.status === 'active' && (
                    <>
                      <button className="btn-primary" style={{ padding: '5px 12px', fontSize: 11 }}>Resolve</button>
                      <button className="btn-ghost" style={{ padding: '5px 12px', fontSize: 11 }} onClick={() => dismissAlert(alert.id)}>Dismiss</button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

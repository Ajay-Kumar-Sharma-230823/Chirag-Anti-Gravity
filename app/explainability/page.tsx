'use client'
import React from 'react'
import AppLayout from '@/components/layout/AppLayout'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell
} from 'recharts'
import { Brain, AlertTriangle, CheckCircle, ChevronRight } from 'lucide-react'

const SHAP_DATA = [
  { feature: 'credit_score', shap: 0.34, protected: false },
  { feature: 'annual_income', shap: 0.28, protected: false },
  { feature: 'debt_to_income', shap: -0.18, protected: false },
  { feature: 'gender', shap: -0.12, protected: true },
  { feature: 'employment_yrs', shap: 0.09, protected: false },
  { feature: 'region_code', shap: -0.08, protected: true },
  { feature: 'loan_amount', shap: -0.06, protected: false },
  { feature: 'age', shap: 0.04, protected: false },
]

const FEATURE_IMPORTANCE = [
  { name: 'credit_score', importance: 34 },
  { name: 'annual_income', importance: 28 },
  { name: 'debt_to_income', importance: 18 },
  { name: 'gender', importance: 9 },
  { name: 'employment_yrs', importance: 7 },
  { name: 'region_code', importance: 4 },
]

const DECISION_STEPS = [
  { step: 1, node: 'credit_score ≥ 650?', result: 'YES', pass: true },
  { step: 2, node: 'annual_income ≥ 40,000?', result: 'YES', pass: true },
  { step: 3, node: 'debt_to_income < 0.4?', result: 'NO', pass: false },
  { step: 4, node: 'gender === Female?', result: 'YES', pass: false, bias: true },
]

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ color: string; name: string; value: number }>; label?: string }) {
  if (!active || !payload?.length) return null
  return (
    <div className="custom-tooltip">
      <p style={{ color: 'var(--text-muted)', fontSize: 11, marginBottom: 5 }}>{label}</p>
      {payload.map((p, i) => (
        <div key={i} style={{ fontSize: 12, color: 'var(--text-dim)', fontWeight: 700 }}>{p.value?.toFixed(3)}</div>
      ))}
    </div>
  )
}

export default function ExplainabilityPage() {
  return (
    <AppLayout>
      <div className="page-enter">
        {/* Header */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <Brain size={24} style={{ color: 'var(--cyan)' }} />
            <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)' }}>Explainable AI Center</h1>
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>SHAP values, feature importance, decision path transparency, and bias attribution</p>
        </div>

        {/* KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 22 }}>
          {[
            { label: 'Protected Features in Top 5', value: '2 Detected', color: '#EF4444', accent: 'red' },
            { label: 'Gender SHAP Attribution', value: '12%', color: '#F59E0B', accent: 'yellow' },
            { label: 'Model Explainability Score', value: '74/100', color: 'var(--cyan)', accent: 'cyan' },
            { label: 'Decision Confidence', value: '87%', color: '#22C55E', accent: 'green' },
          ].map((k, i) => (
            <div key={i} className={`kpi-card ${k.accent}`} style={{ padding: '16px 18px' }}>
              <div className="kpi-label">{k.label}</div>
              <div className="kpi-value" style={{ fontSize: 22, color: k.color }}>{k.value}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
          {/* SHAP Waterfall */}
          <div className="glass-card" style={{ padding: 22 }}>
            <div className="section-header" style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Brain size={15} style={{ color: 'var(--cyan)' }} />
                <div className="section-title">SHAP Value Waterfall</div>
              </div>
              <span style={{ fontSize: 11, color: '#EF4444', fontWeight: 600 }}>⚠ 2 protected features</span>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={SHAP_DATA} layout="vertical" margin={{ left: 0, right: 30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis type="number" domain={[-0.4, 0.4]} tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="feature" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} width={100} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="shap" name="SHAP Value" radius={[0, 4, 4, 0]}>
                  {SHAP_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.protected ? '#EF4444' : entry.shap > 0 ? '#22C55E' : '#3B82F6'} opacity={0.85} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', gap: 14, marginTop: 12 }}>
              {[{ c:'#22C55E',n:'Positive'},{c:'#3B82F6',n:'Negative'},{c:'#EF4444',n:'Protected Attribute'}].map(l => (
                <div key={l.n} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 3, background: l.c }} />
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{l.n}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Feature Importance */}
          <div className="glass-card" style={{ padding: 22 }}>
            <div className="section-header" style={{ marginBottom: 16 }}>
              <div className="section-title">Feature Importance</div>
              <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />
            </div>
            {FEATURE_IMPORTANCE.map((f, i) => (
              <div key={f.name} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 12.5, color: f.name === 'gender' || f.name === 'region_code' ? '#EF4444' : 'var(--text-dim)', fontWeight: f.name === 'gender' ? 700 : 400 }}>{f.name}</span>
                    {(f.name === 'gender' || f.name === 'region_code') && (
                      <span style={{ fontSize: 9, color: '#EF4444', background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.25)', padding: '1px 6px', borderRadius: 4, fontWeight: 700 }}>PROTECTED</span>
                    )}
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: f.name === 'gender' || f.name === 'region_code' ? '#EF4444' : 'var(--text-primary)' }}>{f.importance}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{
                    width: `${f.importance}%`,
                    background: f.name === 'gender' || f.name === 'region_code' ? '#EF4444' : i === 0 ? '#06B6D4' : '#3B82F6',
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decision path + Bias alert */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {/* Decision path */}
          <div className="glass-card" style={{ padding: 22 }}>
            <div className="section-header" style={{ marginBottom: 16 }}>
              <div className="section-title">Decision Path (Applicant #3421)</div>
              <span style={{ fontSize: 11, color: '#EF4444', fontWeight: 600 }}>Final: REJECTED</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {DECISION_STEPS.map((step, i) => (
                <React.Fragment key={step.step}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 10,
                    background: step.bias ? 'rgba(239,68,68,0.1)' : step.pass ? 'rgba(34,197,94,0.06)' : 'rgba(239,68,68,0.06)',
                    border: `1px solid ${step.bias ? 'rgba(239,68,68,0.3)' : step.pass ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)'}`,
                  }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: step.pass ? '#22C55E' : '#EF4444', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      {step.pass
                        ? <CheckCircle size={14} style={{ color: 'white' }} />
                        : <AlertTriangle size={13} style={{ color: 'white' }} />}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>Step {step.step}: {step.node}</div>
                      <div style={{ fontSize: 11, color: step.pass ? '#22C55E' : '#EF4444', fontWeight: 700 }}>→ {step.result}{step.bias ? ' ⚠ BIAS FACTOR' : ''}</div>
                    </div>
                  </div>
                  {i < DECISION_STEPS.length - 1 && (
                    <div style={{ width: 2, height: 12, background: 'var(--border)', margin: '0 auto' }} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Bias attribution summary */}
          <div className="glass-card" style={{ padding: 22 }}>
            <div className="section-header" style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <AlertTriangle size={15} style={{ color: '#EF4444' }} />
                <div className="section-title">Bias Attribution Analysis</div>
              </div>
            </div>
            <div style={{ padding: '14px 16px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 10, marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#EF4444', marginBottom: 8 }}>⚠ Gender Bias Detected</div>
              <p style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.6 }}>
                The feature "gender" contributes −0.12 SHAP value (12% attribution). For identical financial profiles, female applicants are rejected at 2.4x the rate of male applicants. This constitutes systemic disparate treatment.
              </p>
            </div>
            {[
              { attr: 'Gender Bias', score: 91, color: '#EF4444' },
              { attr: 'Region Proxy Bias', score: 67, color: '#F59E0B' },
              { attr: 'Age Bias', score: 34, color: '#3B82F6' },
            ].map(b => (
              <div key={b.attr} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 12.5, color: 'var(--text-dim)' }}>{b.attr}</span>
                  <span style={{ fontSize: 12, fontWeight: 800, color: b.color }}>{b.score}% confidence</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${b.score}%`, background: b.color }} />
                </div>
              </div>
            ))}
            <button className="btn-primary" style={{ width: '100%', marginTop: 12, fontSize: 13 }}>Generate Explanation Report</button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

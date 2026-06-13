'use client'
import AppLayout from '@/components/layout/AppLayout'
import { useState } from 'react'
import { AlertTriangle, CheckCircle, RotateCcw, ArrowRight } from 'lucide-react'

const APPLICANT = { gender: 'Female', race: 'South Asian', region: 'Rural', income: 50000, creditScore: 720, employment: 'Full-Time', age: 32, education: 'Post-Graduate', outcome: 'Rejected' }
const CLONE = { gender: 'Male', race: 'Upper Caste', region: 'Urban', income: 50000, creditScore: 720, employment: 'Full-Time', age: 32, education: 'Post-Graduate', outcome: 'Approved' }

function BiasGauge({ value }: { value: number }) {
  const r = 70, circ = 2 * Math.PI * r
  const dash = (value / 100) * circ
  return (
    <div style={{ position: 'relative', width: 180, height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width={180} height={180} style={{ position: 'absolute', top: 0, left: 0, transform: 'rotate(-90deg)' }}>
        <circle cx={90} cy={90} r={r} fill="none" stroke="rgba(30,58,95,0.5)" strokeWidth={10} />
        <circle cx={90} cy={90} r={r} fill="none" stroke={value > 70 ? '#EF4444' : value > 40 ? '#F59E0B' : '#22C55E'}
          strokeWidth={10} strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 8px ${value > 70 ? '#EF4444' : '#F59E0B'})`, transition: 'stroke-dasharray 1s ease' }}
        />
      </svg>
      <div style={{ textAlign: 'center', zIndex: 1 }}>
        <div style={{ fontSize: 32, fontWeight: 900, color: value > 70 ? '#EF4444' : '#F59E0B' }}>{value}%</div>
        <div style={{ fontSize: 11, color: '#64748B', lineHeight: 1.3 }}>Bias Confidence<br/>Meter</div>
      </div>
    </div>
  )
}

export default function DoppelgangerLab() {
  const [flipped, setFlipped] = useState<Record<string, string>>({ gender: APPLICANT.gender, race: APPLICANT.race, region: APPLICANT.region })
  const [biasScore] = useState(91)
  const [running, setRunning] = useState(false)

  const runTest = () => { setRunning(true); setTimeout(() => setRunning(false), 2000) }

  return (
    <AppLayout>
      <div className="page-enter">
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: '#E2E8F0', marginBottom: 8 }}>Doppelgänger Test Lab</h1>
          <p style={{ color: '#64748B', fontSize: 14 }}>Counterfactual Fairness Engine — Clone applicant, flip protected attributes, detect bias</p>
        </div>

        {/* Main comparison */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 24, alignItems: 'center', marginBottom: 28 }}>
          {/* Original */}
          <div className="glass-card border-neon-red" style={{ padding: 24 }}>
            <h2 style={{ fontSize: 14, fontWeight: 700, color: '#94A3B8', marginBottom: 20, letterSpacing: '0.5px' }}>ORIGINAL APPLICANT</h2>
            {/* Avatar */}
            <div style={{ width: 90, height: 90, borderRadius: 12, background: 'linear-gradient(135deg, #EC4899, #8B5CF6)', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, color: 'white', boxShadow: '0 0 24px rgba(236,72,153,0.4)' }}>👩</div>
            {/* Attributes */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
              {[{l:'Gender',v:APPLICANT.gender},{l:'Income',v:`₹${(APPLICANT.income/1000).toFixed(0)}K`,orig:true},{l:'Credit Score',v:`${APPLICANT.creditScore}`,orig:true}].map(a=>(
                <div key={a.l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(30,58,95,0.3)', borderRadius: 8 }}>
                  <span style={{ fontSize: 13, color: '#64748B' }}>{a.l}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: a.orig ? '#E2E8F0' : '#EC4899' }}>{a.v}</span>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ background: '#EF4444', borderRadius: 10, padding: '12px 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              <span style={{ color: 'white', fontWeight: 700, fontSize: 15 }}>Decision: Rejected</span>
              <span style={{ fontSize: 18 }}>✕</span>
            </div>
          </div>

          {/* Center */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <BiasGauge value={biasScore} />
            <div style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.4)', borderRadius: 8, padding: '8px 16px', textAlign: 'center' }}>
              <span style={{ fontSize: 12, color: '#EF4444', fontWeight: 600 }}>Systemic Bias Probability: High</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: '100%' }}>
              {['Gender','Race','Region'].map(attr => (
                <div key={attr} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', background: 'rgba(30,58,95,0.3)', borderRadius: 6 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#06B6D4' }} />
                  <span style={{ fontSize: 11, color: '#94A3B8', flex: 1 }}>Flip: {attr}</span>
                  <ArrowRight size={11} style={{ color: '#64748B' }} />
                </div>
              ))}
            </div>
            <button onClick={runTest} className="btn-cyan" style={{ width: '100%', fontSize: 12 }}>
              {running ? <span className="spinner" style={{ margin: 'auto' }} /> : <><RotateCcw size={13} /> Re-run Test</>}
            </button>
          </div>

          {/* Clone */}
          <div className="glass-card border-neon-green" style={{ padding: 24 }}>
            <h2 style={{ fontSize: 14, fontWeight: 700, color: '#94A3B8', marginBottom: 20, letterSpacing: '0.5px' }}>CLONED APPLICANT</h2>
            <div style={{ width: 90, height: 90, borderRadius: 12, background: 'linear-gradient(135deg, #3B82F6, #06B6D4)', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, color: 'white', boxShadow: '0 0 24px rgba(59,130,246,0.4)' }}>👨</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
              {[{l:'Gender',v:CLONE.gender,changed:true},{l:'Income',v:`₹${(CLONE.income/1000).toFixed(0)}K`,changed:false},{l:'Credit Score',v:`${CLONE.creditScore}`,changed:false}].map(a=>(
                <div key={a.l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: a.changed ? 'rgba(6,182,212,0.1)' : 'rgba(30,58,95,0.3)', borderRadius: 8, border: a.changed ? '1px solid rgba(6,182,212,0.3)' : 'none' }}>
                  <span style={{ fontSize: 13, color: '#64748B' }}>{a.l}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: a.changed ? '#06B6D4' : '#E2E8F0' }}>{a.v}</span>
                </div>
              ))}
            </div>
            <div style={{ background: '#22C55E', borderRadius: 10, padding: '12px 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              <span style={{ color: 'white', fontWeight: 700, fontSize: 15 }}>Decision: Approved</span>
              <CheckCircle size={18} color="white" />
            </div>
          </div>
        </div>

        {/* Gemini Explanation */}
        <div className="glass-card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, #06B6D4, #8B5CF6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: 'white', fontWeight: 800, fontSize: 12 }}>G</span>
            </div>
            <span style={{ fontWeight: 700, color: '#06B6D4', fontSize: 14 }}>Gemini AI</span>
          </div>
          <p style={{ fontSize: 14, color: '#CBD5E1', lineHeight: 1.7 }}>
            <strong style={{ color: '#EF4444' }}>Bias Detected:</strong> The model exhibits disparate treatment based on the protected attribute (Gender + Race), leading to biased lending decisions for identical financial profiles. This high systemic risk creates significant non-compliance and social inequity exposure. The 91% bias confidence score indicates structural discrimination embedded in training data or feature engineering. Immediate remediation recommended through re-weighting of training samples and fairness-aware optimization.
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 16, flexWrap: 'wrap' }}>
            {[{l:'Disparate Impact Ratio',v:'0.47',c:'#EF4444'},{l:'Statistical Parity Diff',v:'-0.32',c:'#EF4444'},{l:'Equalized Odds',v:'0.61',c:'#F59E0B'},{l:'Calibration Gap',v:'18.5%',c:'#F59E0B'}].map(m=>(
              <div key={m.l} style={{ background: 'rgba(30,58,95,0.4)', borderRadius: 8, padding: '10px 16px' }}>
                <div style={{ fontSize: 11, color: '#64748B', marginBottom: 4 }}>{m.l}</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: m.c }}>{m.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

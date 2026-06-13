'use client'
import AppLayout from '@/components/layout/AppLayout'
import { useState } from 'react'
import { Upload, CheckCircle, AlertTriangle, FileJson, Server, ChevronRight, Play } from 'lucide-react'

const SUPPORTED_FORMATS = [
  { name: 'ONNX', desc: 'Open Neural Network Exchange', status: 'ready', icon: '🔷' },
  { name: 'TensorFlow SavedModel', desc: 'TF2 SavedModel format', status: 'ready', icon: '🧠' },
  { name: 'scikit-learn (.pkl)', desc: 'Python ML serialized model', status: 'ready', icon: '🐍' },
  { name: 'XGBoost', desc: 'Gradient boosting models', status: 'ready', icon: '🌲' },
  { name: 'PyTorch (.pt)', desc: 'PyTorch state dict format', status: 'beta', icon: '🔥' },
  { name: 'Custom API', desc: 'Connect via REST endpoint', status: 'ready', icon: '🔌' },
]

const INGESTION_STEPS = [
  { id: 1, label: 'Upload Model', desc: 'Drag & drop your model file', done: false },
  { id: 2, label: 'Schema Validation', desc: 'Verify input/output schema', done: false },
  { id: 3, label: 'Bias Scan', desc: 'Run initial fairness scan', done: false },
  { id: 4, label: 'Compliance Check', desc: 'Regulatory alignment check', done: false },
  { id: 5, label: 'Register Model', desc: 'Add to model registry', done: false },
]

const PAST_MODELS = [
  { name: 'Lending Model v3.2', format: 'ONNX', status: 'active', score: 87, date: '2026-06-01' },
  { name: 'Hiring Classifier v1.4', format: 'scikit-learn', status: 'archived', score: 72, date: '2026-05-12' },
  { name: 'Insurance Risk Model', format: 'XGBoost', status: 'review', score: 61, date: '2026-06-08' },
]

export default function ModelIngestion() {
  const [dragging, setDragging] = useState(false)
  const [uploaded, setUploaded] = useState(false)
  const [steps, setSteps] = useState(INGESTION_STEPS)
  const [running, setRunning] = useState(false)
  const [currentStep, setCurrentStep] = useState(-1)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    setUploaded(true)
  }

  const runIngestion = () => {
    if (!uploaded) return
    setRunning(true)
    let i = 0
    const interval = setInterval(() => {
      setCurrentStep(i)
      setSteps(prev => prev.map((s, idx) => idx === i ? { ...s, done: true } : s))
      i++
      if (i >= INGESTION_STEPS.length) {
        clearInterval(interval)
        setRunning(false)
        setCurrentStep(-1)
      }
    }, 1000)
  }

  const allDone = steps.every(s => s.done)

  return (
    <AppLayout>
      <div className="page-enter">
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>Model Ingestion</h1>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Upload, validate, scan, and register AI models for governance and fairness auditing</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
          {/* Left: Upload + Pipeline */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Drop zone */}
            <div
              onDragOver={e => { e.preventDefault(); setDragging(true) }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => setUploaded(true)}
              style={{
                padding: 40, borderRadius: 16, border: `2px dashed ${dragging ? 'var(--cyan)' : uploaded ? '#22C55E' : 'rgba(255,255,255,0.12)'}`,
                background: dragging ? 'rgba(6,182,212,0.06)' : uploaded ? 'rgba(34,197,94,0.05)' : 'rgba(255,255,255,0.02)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14,
                cursor: 'pointer', transition: 'all 0.2s ease', textAlign: 'center',
              }}
            >
              {uploaded ? (
                <>
                  <CheckCircle size={40} style={{ color: '#22C55E' }} />
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#22C55E' }}>lending_model_v3.2.onnx</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>124 MB · ONNX · Ready for ingestion</div>
                  <button className="btn-cyan" style={{ fontSize: 12 }} onClick={e => { e.stopPropagation(); setUploaded(false); setSteps(INGESTION_STEPS) }}>Remove</button>
                </>
              ) : (
                <>
                  <Upload size={40} style={{ color: 'var(--text-muted)', opacity: 0.4 }} />
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-dim)' }}>Drag & drop model file here</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Supports ONNX, TF SavedModel, .pkl, XGBoost, .pt</div>
                  <button className="btn-ghost" style={{ fontSize: 12 }}>Or click to browse</button>
                </>
              )}
            </div>

            {/* Ingestion pipeline */}
            <div className="glass-card" style={{ padding: 22 }}>
              <div className="section-header" style={{ marginBottom: 16 }}>
                <div className="section-title">Ingestion Pipeline</div>
                <button className="btn-primary" style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 7 }}
                  onClick={runIngestion} disabled={running || !uploaded}>
                  {running ? <span className="spinner" /> : <><Play size={13} /> Run Pipeline</>}
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {steps.map((step, i) => (
                  <div key={step.id}>
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0',
                      opacity: !uploaded && !step.done ? 0.4 : 1,
                    }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: step.done ? '#22C55E' : currentStep === i ? 'rgba(6,182,212,0.2)' : 'rgba(255,255,255,0.05)',
                        border: `2px solid ${step.done ? '#22C55E' : currentStep === i ? 'var(--cyan)' : 'var(--border)'}`,
                        transition: 'all 0.3s ease',
                      }}>
                        {step.done
                          ? <CheckCircle size={14} style={{ color: 'white' }} />
                          : currentStep === i
                            ? <span className="spinner" style={{ width: 14, height: 14 }} />
                            : <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>{step.id}</span>}
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: step.done ? '#22C55E' : 'var(--text-primary)' }}>{step.label}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{step.desc}</div>
                      </div>
                      {step.done && <span style={{ marginLeft: 'auto', fontSize: 11, color: '#22C55E', fontWeight: 600 }}>✓ Done</span>}
                    </div>
                    {i < steps.length - 1 && <div style={{ width: 2, height: 12, background: 'var(--border)', marginLeft: 15 }} />}
                  </div>
                ))}
              </div>
              {allDone && (
                <div style={{ marginTop: 16, padding: '12px 14px', background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)', borderRadius: 10 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#22C55E' }}>✓ Model successfully registered in the DecisionTwin registry</div>
                </div>
              )}
            </div>

            {/* Model registry */}
            <div className="glass-card" style={{ padding: 22 }}>
              <div className="section-title" style={{ marginBottom: 14 }}>Model Registry</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {PAST_MODELS.map((m) => (
                  <div key={m.name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', background: 'rgba(255,255,255,0.02)', borderRadius: 10, border: '1px solid var(--border)' }}>
                    <Server size={16} style={{ color: 'var(--cyan)', flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 3 }}>{m.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{m.format} · {m.date}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 16, fontWeight: 800, color: m.score > 80 ? '#22C55E' : m.score > 65 ? '#F59E0B' : '#EF4444' }}>{m.score}/100</div>
                      <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 4, fontWeight: 700,
                        background: m.status === 'active' ? 'rgba(34,197,94,0.1)' : m.status === 'review' ? 'rgba(245,158,11,0.1)' : 'rgba(255,255,255,0.05)',
                        color: m.status === 'active' ? '#22C55E' : m.status === 'review' ? '#F59E0B' : 'var(--text-muted)',
                      }}>{m.status.toUpperCase()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Supported formats */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="glass-card" style={{ padding: 20 }}>
              <div className="section-title" style={{ marginBottom: 14 }}>Supported Formats</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {SUPPORTED_FORMATS.map(f => (
                  <div key={f.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: 'rgba(255,255,255,0.02)', borderRadius: 9, border: '1px solid var(--border)' }}>
                    <span style={{ fontSize: 18, flexShrink: 0 }}>{f.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>{f.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{f.desc}</div>
                    </div>
                    <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 4, fontWeight: 700,
                      background: f.status === 'ready' ? 'rgba(34,197,94,0.1)' : 'rgba(245,158,11,0.1)',
                      color: f.status === 'ready' ? '#22C55E' : '#F59E0B',
                    }}>{f.status === 'ready' ? '✓ Ready' : '⚡ Beta'}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card" style={{ padding: 20 }}>
              <div className="section-title" style={{ marginBottom: 14 }}>API Endpoint</div>
              <div style={{ padding: '12px 14px', background: 'rgba(0,0,0,0.3)', borderRadius: 9, border: '1px solid rgba(255,255,255,0.06)', fontFamily: 'monospace', fontSize: 12, color: '#22C55E', lineHeight: 1.7 }}>
                <div style={{ color: 'var(--text-muted)' }}>POST /api/v2/models/ingest</div>
                <div>Content-Type: multipart/form-data</div>
                <div>Authorization: Bearer {'<token>'}</div>
              </div>
              <button className="btn-ghost" style={{ width: '100%', marginTop: 12, fontSize: 12 }}>
                <FileJson size={13} style={{ marginRight: 6 }} />
                View API Documentation
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

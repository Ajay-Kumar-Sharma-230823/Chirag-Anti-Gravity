'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { CheckCircle2, Shield, ArrowRight, Zap, BarChart2, Layers } from 'lucide-react'

const FEATURES = [
  'AI Fairness Simulation Engine',
  'RBI & EU AI Act Compliance',
  'AI Governance Studio',
  'Digital Crash Test Dummies',
  'Multi-Agent Decision Simulation',
  '10-Year Impact Projection',
]

const STATS = [
  { value: '₹5.4Cr', label: 'Avg Revenue Saved' },
  { value: '98%',    label: 'Compliance Rate'   },
  { value: '34%',    label: 'Bias Reduction'     },
  { value: '10yr',   label: 'Simulation Horizon' },
]

const LOGIN_OPTS = [
  { icon: '🔵', label: 'Google Workspace'  },
  { icon: '🟦', label: 'Microsoft Azure AD' },
  { icon: '⬛', label: 'Enterprise SSO'    },
  { icon: '🏛️', label: 'Government Login'  },
]

export default function LandingPage() {
  const router = useRouter()
  const [hover, setHover] = useState<number|null>(null)

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg-base)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden',
      padding: '60px 24px',
    }}>
      {/* Subtle grid */}
      <div className="bg-grid" style={{ position: 'absolute', inset: 0, opacity: 0.5 }} />

      {/* Radial glow top */}
      <div style={{
        position: 'absolute', top: -80, left: '50%',
        transform: 'translateX(-50%)',
        width: 700, height: 500,
        background: 'radial-gradient(ellipse, var(--accent-muted) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: 980 }}>

        {/* Badge */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 26 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 7,
            padding: '5px 14px',
            background: 'var(--accent-muted)',
            border: '1px solid var(--accent-border)',
            borderRadius: 100,
            fontSize: 11.5, fontWeight: 600, color: 'var(--accent)',
            letterSpacing: '0.2px',
          }}>
            <Shield size={11} strokeWidth={2.5} />
            Enterprise AI Governance Platform · v2.0
          </div>
        </div>

        {/* Hero heading */}
        <h1 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 'clamp(36px,5.5vw,60px)',
          fontWeight: 800,
          color: 'var(--text-primary)',
          letterSpacing: '-1.5px', lineHeight: 1.12,
          textAlign: 'center', marginBottom: 20,
        }}>
          Simulate Tomorrow<br />
          <span style={{ color: 'var(--accent)' }}>Before It Happens.</span>
        </h1>

        <p style={{
          fontSize: 16, color: 'var(--text-secondary)',
          textAlign: 'center', maxWidth: 520,
          margin: '0 auto 48px',
          lineHeight: 1.65, fontWeight: 400,
        }}>
          The only AI governance platform that lets you run 10-year decision simulations,
          detect bias, and ensure compliance before deploying a single model to production.
        </p>

        {/* Stats row */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 48, marginBottom: 56, flexWrap: 'wrap' }}>
          {STATS.map(s => (
            <div key={s.value} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 34, fontWeight: 700,
                color: 'var(--accent)', letterSpacing: '-0.5px', lineHeight: 1,
              }}>
                {s.value}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 5, fontWeight: 500 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, maxWidth: 840, margin: '0 auto 28px' }}>

          {/* Features */}
          <div className="glass-card" style={{ padding: '28px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 20 }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--accent-muted)', border: '1px solid var(--accent-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Zap size={14} style={{ color: 'var(--accent)' }} />
              </div>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)' }}>Platform Capabilities</span>
            </div>
            {FEATURES.map((f, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 13 }}>
                <CheckCircle2 size={14} style={{ color: 'var(--c-green)', flexShrink: 0 }} />
                <span style={{ color: 'var(--text-secondary)', fontSize: 13.5, fontWeight: 500 }}>{f}</span>
              </div>
            ))}
          </div>

          {/* Login */}
          <div className="glass-card" style={{ padding: '28px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 8 }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--accent-muted)', border: '1px solid var(--accent-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Layers size={14} style={{ color: 'var(--accent)' }} />
              </div>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)' }}>Enterprise Access</span>
            </div>
            <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 18 }}>
              Sign in with your enterprise credentials
            </p>
            {LOGIN_OPTS.map((opt, i) => (
              <button
                key={i}
                onClick={() => router.push('/dashboard')}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  width: '100%', padding: '11px 14px', marginBottom: 8,
                  background: hover === i ? 'var(--accent-muted)' : 'var(--bg-elevated)',
                  border: `1px solid ${hover === i ? 'var(--accent-border)' : 'var(--border-soft)'}`,
                  borderRadius: 10, cursor: 'pointer',
                  color: hover === i ? 'var(--accent)' : 'var(--text-secondary)',
                  fontSize: 13.5, fontWeight: 500,
                  transition: 'all 0.18s ease', textAlign: 'left',
                  fontFamily: 'inherit',
                }}
              >
                <span style={{ fontSize: 17 }}>{opt.icon}</span>
                <span style={{ flex: 1 }}>{opt.label}</span>
                <ArrowRight size={13} style={{ opacity: hover === i ? 1 : 0, transition: 'opacity 0.18s' }} />
              </button>
            ))}
          </div>
        </div>

        <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
          Trusted by Fortune 500 banks, insurance companies &amp; global regulators
        </p>
      </div>
    </div>
  )
}

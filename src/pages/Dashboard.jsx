import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { useAuth } from '../context/AuthContext'

const ENABLEMENT_RESOURCES = [
  { label: 'Data Sheet',      icon: '📄', path: '/data-sheet',      desc: 'Product data sheets & spec sheets' },
  { label: 'White Paper',     icon: '📋', path: '/white-paper',     desc: 'Technical white papers & case studies' },
  { label: 'Certificates',    icon: '🏆', path: '/certificates',    desc: 'Partner certifications & accreditations' },
  { label: 'Training Videos', icon: '🎥', path: '/training-videos', desc: 'Product training & enablement videos' },
  { label: 'Partner Program', icon: '🤝', path: '/partner-program', desc: 'Partner program details & benefits' },
  { label: 'Comparison',      icon: '⚖️', path: '/comparison',      desc: 'Product comparison guides' },
  { label: 'Price List',      icon: '💰', path: '/price-list',      desc: 'Partner pricing & discount tiers' },
]

const REGISTRATION_ACTIONS = [
  { label: 'Deal Registration',  icon: '🔖', path: '/deal-registration',  desc: 'Register a new sales opportunity', accent: true },
  { label: 'Demo Registration',  icon: '🖥️', path: '/demo-registration',  desc: 'Schedule a product demonstration', accent: true },
  { label: 'POC Registration',   icon: '🔬', path: '/poc-registration',   desc: 'Register a proof of concept project', accent: true },
]

export default function Dashboard() {
  const { partner } = useAuth()
  const navigate = useNavigate()

  return (
    <Layout>
      <div style={{
        background: 'linear-gradient(135deg, var(--bloo-chakra) 0%, rgba(26,58,107,0.3) 100%)',
        border: '1px solid var(--bloo-border)',
        borderRadius: 'var(--radius-lg)',
        padding: '28px 32px',
        marginBottom: 32,
        display: 'flex',
        alignItems: 'center',
        gap: 20,
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: '50%',
          background: 'var(--bloo-ink)',
          border: '2px solid var(--bloo-signal)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 900, fontSize: '1.3rem', color: 'var(--bloo-signal)',
          flexShrink: 0,
        }}>
          {(partner?.name || 'P')[0].toUpperCase()}
        </div>
        <div>
          <div className="eyebrow" style={{ marginBottom: 4 }}>Partner Enablement</div>
          <div style={{ fontWeight: 900, fontSize: '1.2rem' }}>{partner?.name}</div>
          <div style={{ fontSize: '0.82rem', color: 'var(--bloo-muted)' }}>{partner?.company} · {partner?.email}</div>
        </div>
        <img src="/new-path/bloo-white-logo.png" alt="" style={{ height: 28, marginLeft: 'auto', opacity: 0.5 }} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, alignItems: 'start' }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: 14 }}>Resources</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {ENABLEMENT_RESOURCES.map(item => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                style={{
                  background: 'var(--bloo-ink-alt)',
                  border: '1px solid var(--bloo-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  cursor: 'pointer',
                  transition: 'background 0.15s, border-color 0.15s',
                  textAlign: 'left',
                  width: '100%',
                  color: 'var(--bloo-paper)',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--bloo-ink-2)'; e.currentTarget.style.borderColor = 'rgba(111,227,200,0.35)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--bloo-ink-alt)'; e.currentTarget.style.borderColor = 'var(--bloo-border)' }}
              >
                <span style={{ fontSize: '1.1rem', width: 24, textAlign: 'center' }}>{item.icon}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.03em' }}>{item.label}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--bloo-muted)', marginTop: 2 }}>{item.desc}</div>
                </div>
                <span style={{ marginLeft: 'auto', color: 'var(--bloo-muted)', fontSize: '0.85rem' }}>›</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="eyebrow" style={{ marginBottom: 14 }}>Registrations</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {REGISTRATION_ACTIONS.map(item => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                style={{
                  background: 'linear-gradient(135deg, rgba(111,227,200,0.08) 0%, rgba(26,58,107,0.3) 100%)',
                  border: '1px solid rgba(111,227,200,0.25)',
                  borderRadius: 'var(--radius-md)',
                  padding: '20px 22px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  cursor: 'pointer',
                  transition: 'background 0.15s, border-color 0.15s',
                  textAlign: 'left',
                  width: '100%',
                  color: 'var(--bloo-paper)',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg, rgba(111,227,200,0.15) 0%, rgba(26,58,107,0.5) 100%)'; e.currentTarget.style.borderColor = 'rgba(111,227,200,0.5)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'linear-gradient(135deg, rgba(111,227,200,0.08) 0%, rgba(26,58,107,0.3) 100%)'; e.currentTarget.style.borderColor = 'rgba(111,227,200,0.25)' }}
              >
                <span style={{ fontSize: '1.4rem', width: 28, textAlign: 'center' }}>{item.icon}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--bloo-signal)' }}>{item.label}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--bloo-muted)', marginTop: 3 }}>{item.desc}</div>
                </div>
                <span style={{ marginLeft: 'auto', color: 'var(--bloo-signal)', fontSize: '1rem' }}>→</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  )
}

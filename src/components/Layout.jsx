import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Layout({ children, title }) {
  const { partner, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{
        background: 'var(--bloo-ink-alt)',
        borderBottom: '1px solid var(--bloo-border)',
        padding: '0 32px',
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer' }} onClick={() => navigate('/dashboard')}>
          <img src="/new-path/bloo-white-logo.png" alt="Bloo" style={{ height: 32 }} />
          <span style={{
            fontFamily: 'var(--bloo-font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--bloo-signal)',
            borderLeft: '1px solid var(--bloo-border)',
            paddingLeft: 14,
          }}>Partner Portal</span>
        </div>
        {partner && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>{partner.name || partner.email}</div>
              {partner.company && <div style={{ fontSize: '0.7rem', color: 'var(--bloo-muted)' }}>{partner.company}</div>}
            </div>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'var(--bloo-chakra)',
              border: '2px solid var(--bloo-signal)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: '0.85rem', color: 'var(--bloo-signal)',
            }}>
              {(partner.name || partner.email || 'P')[0].toUpperCase()}
            </div>
            <button onClick={handleLogout} className="btn-secondary" style={{ padding: '7px 16px', fontSize: '0.75rem' }}>
              Logout
            </button>
          </div>
        )}
      </header>

      <main style={{ flex: 1, padding: '32px', maxWidth: 960, margin: '0 auto', width: '100%' }}>
        {title && (
          <div style={{ marginBottom: 28 }}>
            <div className="eyebrow" style={{ marginBottom: 6 }}>Bloo Partner Portal</div>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--bloo-paper)' }}>{title}</h1>
          </div>
        )}
        {children}
      </main>

      <footer style={{
        borderTop: '1px solid var(--bloo-border)',
        padding: '16px 32px',
        textAlign: 'center',
        fontSize: '0.72rem',
        color: 'var(--bloo-muted)',
      }}>
        © {new Date().getFullYear()} Bloo · Partner Portal · All rights reserved
      </footer>
    </div>
  )
}

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const DEMO_CREDENTIALS = [
  { email: 'partner@bloo.io',   password: 'partner123', name: 'Partner User',    company: 'Demo Partner Co.' },
  { email: 'admin@bloo.io',     password: 'admin123',   name: 'Bloo Admin',      company: 'Bloo',            isAdmin: true },
]

export default function Login() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const { login } = useAuth()
  const navigate  = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    const user = DEMO_CREDENTIALS.find(c => c.email === email && c.password === password)
    if (user) {
      login({ email: user.email, name: user.name, company: user.company, isAdmin: user.isAdmin || false })
      navigate(user.isAdmin ? '/admin' : '/dashboard')
    } else {
      setError('Invalid email or password.')
    }
    setLoading(false)
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bloo-ink)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      backgroundImage: 'radial-gradient(ellipse at 20% 50%, rgba(26,58,107,0.3) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(111,227,200,0.07) 0%, transparent 50%)',
    }}>
      <div style={{ width: '100%', maxWidth: 400 }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <img src="/new-path/bloo-white-logo.png" alt="Bloo" style={{ height: 48, marginBottom: 16 }} />
          <p className="eyebrow">Partner Log-IN</p>
        </div>

        <div className="card" style={{ padding: 36 }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="field-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div className="field-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>

            {error && (
              <div style={{
                background: 'rgba(232,84,84,0.1)',
                border: '1px solid rgba(232,84,84,0.3)',
                borderRadius: 'var(--radius-sm)',
                padding: '10px 14px',
                fontSize: '0.83rem',
                color: '#e85454',
              }}>
                {error}
              </div>
            )}

            <button type="submit" className="btn-primary" style={{ width: '100%', padding: 14, marginTop: 4, fontWeight: 400 }} disabled={loading}>
              {loading ? <><span className="spinner"></span>Authenticating...</> : 'Login'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 18 }}>
            <a href="mailto:vinayak.bhangre@bloo.io?subject=Partner Portal Access Request" style={{ fontSize: '0.8rem', color: 'var(--bloo-muted)' }}>
              Forgot password?
            </a>
          </div>
        </div>

        <div style={{
          marginTop: 24,
          padding: '14px 20px',
          background: 'rgba(111,227,200,0.06)',
          border: '1px solid var(--bloo-border)',
          borderRadius: 'var(--radius-md)',
          fontSize: '0.75rem',
          color: 'var(--bloo-muted)',
        }}>
          <strong style={{ color: 'var(--bloo-signal)', display: 'block', marginBottom: 6, fontWeight: 400 }}>Demo Credentials</strong>
          Partner: partner@bloo.io / partner123<br />
          Admin: admin@bloo.io / admin123
        </div>

        <p style={{ textAlign: 'center', marginTop: 24, fontSize: '0.72rem', color: 'var(--bloo-muted)' }}>
          © {new Date().getFullYear()} Bloo · All rights reserved
        </p>
      </div>
    </div>
  )
}

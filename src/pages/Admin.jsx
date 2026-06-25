import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import Toast from '../components/Toast'
import { useAuth } from '../context/AuthContext'
import { getSubmissions, updateSubmissionStatus, sendApprovalToPartner, downloadCSV } from '../services/emailService'

export default function Admin() {
  const { partner } = useAuth()
  const navigate = useNavigate()
  const [submissions, setSubmissions] = useState([])
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const [toast, setToast] = useState(null)
  const [loading, setLoading] = useState(null)

  useEffect(() => {
    if (!partner?.isAdmin) navigate('/dashboard')
    setSubmissions(getSubmissions())
  }, [partner, navigate])

  const filtered = filter === 'all' ? submissions : submissions.filter(s => s.status === filter)

  async function handleApprove(sub) {
    setLoading(sub.drNumber + '_approve')
    try {
      await sendApprovalToPartner(sub)
    } catch {}
    const updated = updateSubmissionStatus(sub.drNumber, 'approved')
    setSubmissions(getSubmissions())
    setSelected(updated)
    setToast({ message: `Approved! DR No. ${sub.drNumber} sent to ${sub.officialEmail1}`, type: 'success' })
    setLoading(null)
  }

  function handleReject(sub) {
    updateSubmissionStatus(sub.drNumber, 'rejected')
    setSubmissions(getSubmissions())
    if (selected?.drNumber === sub.drNumber) setSelected(getSubmissions().find(s => s.drNumber === sub.drNumber))
    setToast({ message: `Submission ${sub.drNumber} rejected.`, type: 'error' })
  }

  return (
    <Layout title="Admin — Submissions">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {['all', 'pending', 'approved', 'rejected'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                background: filter === f ? 'var(--bloo-signal)' : 'var(--bloo-ink-alt)',
                color: filter === f ? 'var(--bloo-ink)' : 'var(--bloo-paper)',
                border: '1px solid var(--bloo-border)',
                borderRadius: 'var(--radius-sm)',
                padding: '7px 16px',
                fontSize: '0.78rem',
                fontWeight: 700,
                textTransform: 'capitalize',
                cursor: 'pointer',
              }}
            >
              {f} {f === 'all' ? `(${submissions.length})` : `(${submissions.filter(s => s.status === f).length})`}
            </button>
          ))}
        </div>
        <button className="btn-secondary" onClick={downloadCSV} style={{ fontSize: '0.8rem' }}>
          ↓ Export CSV
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 1.2fr' : '1fr', gap: 20, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.length === 0 && (
            <div className="card" style={{ textAlign: 'center', color: 'var(--bloo-muted)', padding: 40 }}>
              No submissions found.
            </div>
          )}
          {filtered.map(sub => (
            <div
              key={sub.drNumber}
              onClick={() => setSelected(sub.drNumber === selected?.drNumber ? null : sub)}
              style={{
                background: selected?.drNumber === sub.drNumber ? 'var(--bloo-ink-2)' : 'var(--bloo-ink-alt)',
                border: `1px solid ${selected?.drNumber === sub.drNumber ? 'rgba(111,227,200,0.4)' : 'var(--bloo-border)'}`,
                borderRadius: 'var(--radius-md)',
                padding: '16px 18px',
                cursor: 'pointer',
                transition: 'background 0.15s',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div>
                  <div style={{ fontFamily: 'var(--bloo-font-mono)', fontSize: '0.75rem', color: 'var(--bloo-signal)', marginBottom: 3 }}>{sub.drNumber}</div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{sub.companyName}</div>
                </div>
                <span className={`badge badge-${sub.status}`}>{sub.status}</span>
              </div>
              <div style={{ display: 'flex', gap: 16, fontSize: '0.75rem', color: 'var(--bloo-muted)' }}>
                <span>{sub.formType}</span>
                <span>·</span>
                <span>{sub.contactName1}</span>
                <span>·</span>
                <span>{new Date(sub.submittedAt).toLocaleDateString()}</span>
              </div>
              {sub.status === 'pending' && (
                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                  <button
                    className="btn-success"
                    onClick={e => { e.stopPropagation(); handleApprove(sub) }}
                    disabled={loading === sub.drNumber + '_approve'}
                    style={{ flex: 1 }}
                  >
                    {loading === sub.drNumber + '_approve' ? <><span className="spinner" style={{ borderTopColor: '#fff' }}></span>Approving…</> : '✓ Approve'}
                  </button>
                  <button
                    className="btn-danger"
                    onClick={e => { e.stopPropagation(); handleReject(sub) }}
                    style={{ flex: 1 }}
                  >
                    ✗ Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {selected && (
          <div className="card" style={{ position: 'sticky', top: 96 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div>
                <div className="eyebrow" style={{ marginBottom: 4 }}>{selected.formType}</div>
                <div style={{ fontFamily: 'var(--bloo-font-mono)', color: 'var(--bloo-signal)', fontWeight: 700 }}>{selected.drNumber}</div>
              </div>
              <button onClick={() => setSelected(null)} style={{ background: 'none', color: 'var(--bloo-muted)', fontSize: '1.2rem', padding: 4, cursor: 'pointer', border: 'none' }}>×</button>
            </div>

            {[
              ['Company', selected.companyName],
              ['Contact 1', `${selected.contactName1} · ${selected.designation1 || ''}`],
              ['Email 1', selected.officialEmail1],
              ['Contact No 1', selected.contactNo1],
              ['Contact 2', selected.contactName2 || '—'],
              ['Email 2', selected.officialEmail2 || '—'],
              ['Products', selected.products],
              ['Description', selected.description],
              ['Competitions', selected.competitions || '—'],
              ['Opportunity Value', selected.approxValue],
              ['Expected Closure', selected.expectedClosure],
              selected.deployment && ['Deployment', selected.deployment],
              ['Status', selected.status.toUpperCase()],
              ['Submitted', new Date(selected.submittedAt).toLocaleString()],
            ].filter(Boolean).map(([k, v]) => (
              <div key={k} style={{ marginBottom: 12 }}>
                <div style={{ fontSize: '0.68rem', color: 'var(--bloo-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 3 }}>{k}</div>
                <div style={{ fontSize: '0.85rem', wordBreak: 'break-word' }}>{v}</div>
              </div>
            ))}
          </div>
        )}
      </div>
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </Layout>
  )
}

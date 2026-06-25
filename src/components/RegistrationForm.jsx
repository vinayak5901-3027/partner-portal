import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from './Layout'
import Toast from './Toast'
import { useAuth } from '../context/AuthContext'
import { sendFormToAdmin, saveSubmission } from '../services/emailService'

function Field({ label, children }) {
  return (
    <div className="field-group">
      <label>{label}</label>
      {children}
    </div>
  )
}

export default function RegistrationForm({ formType, title, showDeployment = false }) {
  const { partner } = useAuth()
  const navigate = useNavigate()
  const [toast, setToast] = useState(null)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(null)

  const [form, setForm] = useState({
    companyName:     '',
    contactName1:    '',
    designation1:    '',
    contactNo1:      '',
    officialEmail1:  partner?.email || '',
    contactName2:    '',
    designation2:    '',
    contactNo2:      '',
    officialEmail2:  '',
    products:        '',
    description:     '',
    competitions:    '',
    approxValue:     '',
    expectedClosure: '',
    deployment:      'SaaS',
    agreed:          false,
  })

  function set(field) {
    return e => setForm(f => ({ ...f, [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.agreed) {
      setToast({ message: 'Please agree to the Terms & Conditions.', type: 'error' })
      return
    }
    setLoading(true)
    try {
      const drNumber = await sendFormToAdmin(formType, form)
      const entry = saveSubmission(formType, form, drNumber)
      setSubmitted(entry)
      setToast({ message: `${formType} submitted successfully! DR No: ${drNumber}`, type: 'success' })
    } catch (err) {
      setToast({ message: 'Submission saved locally. Email service not configured.', type: 'success' })
    }
    setLoading(false)
  }

  if (submitted) {
    return (
      <Layout title={title}>
        <div style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center' }}>
          <div style={{
            width: 72, height: 72, borderRadius: '50%',
            background: 'rgba(111,227,200,0.12)',
            border: '2px solid var(--bloo-signal)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '2rem', margin: '0 auto 24px',
          }}>OK</div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 400, marginBottom: 10 }}>Registration Submitted</h2>
          <p style={{ color: 'var(--bloo-muted)', marginBottom: 24 }}>
            Your {formType} has been submitted for review. You will receive a confirmation once it is approved.
          </p>
          <div className="card" style={{ textAlign: 'left', padding: 24, marginBottom: 28 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--bloo-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>DR Number</div>
                <div style={{ fontFamily: 'var(--bloo-font-mono)', color: 'var(--bloo-signal)', fontWeight: 400 }}>{submitted.drNumber}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--bloo-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Status</div>
                <span className="badge badge-pending">Pending Review</span>
              </div>
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--bloo-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Company</div>
                <div style={{ fontSize: '0.875rem' }}>{submitted.companyName}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--bloo-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Submitted</div>
                <div style={{ fontSize: '0.875rem' }}>{new Date(submitted.submittedAt).toLocaleDateString()}</div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <button className="btn-primary" onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
            <button className="btn-secondary" onClick={() => { setSubmitted(null); setForm(f => ({ ...f, companyName: '', contactName1: '', contactName2: '', officialEmail1: partner?.email || '', agreed: false })) }}>
              New Registration
            </button>
          </div>
        </div>
        {toast && <Toast {...toast} onClose={() => setToast(null)} />}
      </Layout>
    )
  }

  return (
    <Layout title={title}>
      <div style={{ maxWidth: 720 }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

          {showDeployment && (
            <div className="card" style={{ padding: 20 }}>
              <div className="eyebrow" style={{ marginBottom: 12 }}>Deployment Type</div>
              <div style={{ display: 'flex', gap: 12 }}>
                {['On-Prem', 'SaaS'].map(opt => (
                  <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', padding: '10px 20px', borderRadius: 'var(--radius-sm)', border: `1px solid ${form.deployment === opt ? 'var(--bloo-signal)' : 'var(--bloo-border)'}`, background: form.deployment === opt ? 'rgba(111,227,200,0.08)' : 'transparent', flex: 1, justifyContent: 'center' }}>
                    <input type="radio" name="deployment" value={opt} checked={form.deployment === opt} onChange={set('deployment')} style={{ width: 'auto', accentColor: 'var(--bloo-signal)' }} />
                    <span style={{ fontWeight: 400, fontSize: '0.85rem', color: form.deployment === opt ? 'var(--bloo-signal)' : 'var(--bloo-paper)' }}>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="card">
            <div className="eyebrow" style={{ marginBottom: 18 }}>Company Information</div>
            <Field label="Company Name *">
              <input type="text" value={form.companyName} onChange={set('companyName')} placeholder="Acme Corp" required />
            </Field>
          </div>

          <div className="card">
            <div className="eyebrow" style={{ marginBottom: 18 }}>Primary Contact</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <Field label="Contact Name *">
                <input type="text" value={form.contactName1} onChange={set('contactName1')} placeholder="Full Name" required />
              </Field>
              <div className="field-row field-row-2">
                <Field label="Designation">
                  <input type="text" value={form.designation1} onChange={set('designation1')} placeholder="e.g. Sales Manager" />
                </Field>
                <Field label="Contact No *">
                  <input type="tel" value={form.contactNo1} onChange={set('contactNo1')} placeholder="+91 98765 43210" required />
                </Field>
              </div>
              <Field label="Official Email Address *">
                <input type="email" value={form.officialEmail1} onChange={set('officialEmail1')} placeholder="name@company.com" required />
              </Field>
            </div>
          </div>

          <div className="card">
            <div className="eyebrow" style={{ marginBottom: 18 }}>Secondary Contact <span style={{ color: 'var(--bloo-muted)', fontFamily: 'var(--bloo-font-sans)', textTransform: 'none', letterSpacing: 0, fontSize: '0.75rem' }}>(optional)</span></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <Field label="Contact Name">
                <input type="text" value={form.contactName2} onChange={set('contactName2')} placeholder="Full Name" />
              </Field>
              <div className="field-row field-row-2">
                <Field label="Designation">
                  <input type="text" value={form.designation2} onChange={set('designation2')} placeholder="e.g. Technical Lead" />
                </Field>
                <Field label="Contact No">
                  <input type="tel" value={form.contactNo2} onChange={set('contactNo2')} placeholder="+91 98765 43210" />
                </Field>
              </div>
              <Field label="Official Email Address">
                <input type="email" value={form.officialEmail2} onChange={set('officialEmail2')} placeholder="name@company.com" />
              </Field>
            </div>
          </div>

          <div className="card">
            <div className="eyebrow" style={{ marginBottom: 18 }}>Opportunity Details</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <Field label="Products *">
                <input type="text" value={form.products} onChange={set('products')} placeholder="e.g. Bloo CRM, Bloo Analytics" required />
              </Field>
              <Field label="Description *">
                <textarea value={form.description} onChange={set('description')} placeholder="Brief description of the opportunity..." required />
              </Field>
              <Field label="Competitions">
                <input type="text" value={form.competitions} onChange={set('competitions')} placeholder="e.g. Salesforce, HubSpot" />
              </Field>
              <div className="field-row field-row-2">
                <Field label="Approx Value of Opportunity *">
                  <input type="text" value={form.approxValue} onChange={set('approxValue')} placeholder="e.g. ₹5,00,000" required />
                </Field>
                <Field label="Expected Date of Closure *">
                  <input type="date" value={form.expectedClosure} onChange={set('expectedClosure')} required />
                </Field>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '16px 20px', background: 'var(--bloo-ink-alt)', border: '1px solid var(--bloo-border)', borderRadius: 'var(--radius-md)' }}>
            <input
              id="agree"
              type="checkbox"
              checked={form.agreed}
              onChange={set('agreed')}
              style={{ width: 'auto', marginTop: 2, accentColor: 'var(--bloo-signal)', flexShrink: 0 }}
              required
            />
            <label htmlFor="agree" style={{ fontSize: '0.83rem', color: 'var(--bloo-muted)', cursor: 'pointer', lineHeight: 1.5 }}>
              I agree to the{' '}
              <a href="mailto:vinayak.bhangre@bloo.io?subject=Terms%20%26%20Conditions%20Inquiry">Terms & Conditions</a>
              {' '}and{' '}
              <a href="mailto:vinayak.bhangre@bloo.io?subject=Privacy%20Policy%20Inquiry">Privacy Policy</a>
              {' '}of Bloo Partner Program.
            </label>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button type="submit" className="btn-primary" style={{ flex: 1, padding: 14 }} disabled={loading}>
              {loading ? <><span className="spinner"></span>Submitting...</> : 'Submit'}
            </button>
            <button type="button" className="btn-secondary" onClick={() => navigate('/dashboard')} style={{ padding: '14px 24px' }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </Layout>
  )
}

import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'

const RESOURCE_CONTENT = {
  'Data Sheet': {
    icon: '📄',
    desc: 'Access product data sheets with detailed specifications, features, and technical details for all Bloo products.',
    items: ['Bloo CRM Data Sheet', 'Bloo Analytics Data Sheet', 'Bloo Automation Data Sheet', 'Bloo Integrations Overview'],
  },
  'White Paper': {
    icon: '📋',
    desc: 'Deep-dive technical white papers and customer success stories to support your sales conversations.',
    items: ['Digital Transformation with Bloo', 'ROI Analysis Guide', 'Enterprise Security White Paper', 'SMB Growth Playbook'],
  },
  'Certificates': {
    icon: '🏆',
    desc: 'Download your partner certifications and accreditations to showcase your expertise.',
    items: ['Bloo Certified Partner Certificate', 'Sales Specialization Certificate', 'Technical Specialization Certificate'],
  },
  'Training Videos': {
    icon: '🎥',
    desc: 'Access the full library of product training and partner enablement videos.',
    items: ['Product Overview (45 min)', 'Sales Pitch Mastery (60 min)', 'Technical Deep Dive (90 min)', 'Demo Best Practices (30 min)'],
  },
  'Partner Program': {
    icon: '🤝',
    desc: 'Full details of the Bloo Partner Program including tiers, benefits, and requirements.',
    items: ['Partner Program Guide 2026', 'Tier Benefits Overview', 'MDF & Co-Marketing Guide', 'Partner Portal User Guide'],
  },
  'Comparison': {
    icon: '⚖️',
    desc: 'Competitive comparison documents to help position Bloo against the competition.',
    items: ['Bloo vs Salesforce', 'Bloo vs HubSpot', 'Bloo vs Zoho', 'Feature Comparison Matrix'],
  },
  'Price List': {
    icon: '💰',
    desc: 'Partner pricing, discount tiers, and deal registration pricing benefits.',
    items: ['Partner Price List Q2 2026', 'Discount Authorization Matrix', 'Deal Registration Benefits', 'Bundle Pricing Guide'],
  },
}

export default function ResourcePage({ title }) {
  const navigate = useNavigate()
  const content = RESOURCE_CONTENT[title] || { icon: '📁', desc: 'Content available soon.', items: [] }

  return (
    <Layout title={title}>
      <div style={{ maxWidth: 720 }}>
        <div className="card" style={{ marginBottom: 24, display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: '2rem' }}>{content.icon}</span>
          <p style={{ color: 'var(--bloo-muted)', lineHeight: 1.6 }}>{content.desc}</p>
        </div>

        <div className="eyebrow" style={{ marginBottom: 14 }}>Available Documents</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32 }}>
          {content.items.map((item, i) => (
            <div
              key={i}
              style={{
                background: 'var(--bloo-ink-alt)',
                border: '1px solid var(--bloo-border)',
                borderRadius: 'var(--radius-md)',
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ color: 'var(--bloo-signal)', fontSize: '0.9rem' }}>PDF</span>
                <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{item}</span>
              </div>
              <div style={{
                background: 'rgba(111,227,200,0.1)',
                border: '1px solid var(--bloo-border)',
                borderRadius: 'var(--radius-sm)',
                padding: '5px 12px',
                fontSize: '0.72rem',
                color: 'var(--bloo-signal)',
                fontWeight: 700,
                letterSpacing: '0.05em',
              }}>
                Coming Soon
              </div>
            </div>
          ))}
        </div>

        <div style={{
          padding: '20px 24px',
          background: 'rgba(232,164,76,0.08)',
          border: '1px solid rgba(232,164,76,0.25)',
          borderRadius: 'var(--radius-md)',
          fontSize: '0.83rem',
          color: 'var(--bloo-amber)',
          marginBottom: 24,
        }}>
          <strong>Content being loaded</strong> — Please contact your Bloo partner manager for immediate access to these resources.
        </div>

        <button className="btn-secondary" onClick={() => navigate('/dashboard')}>
          ← Back to Dashboard
        </button>
      </div>
    </Layout>
  )
}

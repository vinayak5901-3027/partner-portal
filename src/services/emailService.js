import emailjs from '@emailjs/browser'

// Configure these in your EmailJS dashboard: https://www.emailjs.com
// 1. Create a free account
// 2. Add an Email Service (Gmail, Outlook, etc.)
// 3. Create email templates for admin notification and partner approval
const EMAILJS_SERVICE_ID  = 'service_bloo'       // your EmailJS service ID
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'     // your EmailJS public key

const TEMPLATE_ADMIN    = 'template_admin'        // template for admin notification
const TEMPLATE_APPROVED = 'template_approved'     // template for partner approval email

const ADMIN_EMAIL = 'vinayak.bhangre@bloo.io'

function generateDRNumber() {
  const now = new Date()
  const yyyymmdd = `${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}`
  const seq = String(Math.floor(Math.random() * 9000) + 1000)
  return `DR-${yyyymmdd}-${seq}`
}

export async function sendFormToAdmin(formType, formData) {
  const drNumber = generateDRNumber()
  const params = {
    to_email:    ADMIN_EMAIL,
    form_type:   formType,
    dr_number:   drNumber,
    company:     formData.companyName,
    contact1:    formData.contactName1,
    email1:      formData.officialEmail1,
    contact2:    formData.contactName2,
    email2:      formData.officialEmail2,
    products:    formData.products,
    description: formData.description,
    competitions:formData.competitions,
    opportunity: formData.approxValue,
    closure:     formData.expectedClosure,
    deployment:  formData.deployment || 'N/A',
    approve_url: `${window.location.origin}/new-path/admin`,
    all_fields:  JSON.stringify(formData, null, 2),
  }

  try {
    await emailjs.send(EMAILJS_SERVICE_ID, TEMPLATE_ADMIN, params, EMAILJS_PUBLIC_KEY)
  } catch {
    // silently ignore if emailjs not configured — data is saved locally
  }

  return drNumber
}

export async function sendApprovalToPartner(submission) {
  const params = {
    to_email:  submission.officialEmail1,
    to_name:   submission.contactName1,
    company:   submission.companyName,
    dr_number: submission.drNumber,
    form_type: submission.formType,
  }

  await emailjs.send(EMAILJS_SERVICE_ID, TEMPLATE_APPROVED, params, EMAILJS_PUBLIC_KEY)
}

export function saveSubmission(formType, formData, drNumber) {
  const submissions = getSubmissions()
  const entry = {
    id: drNumber,
    drNumber,
    formType,
    status: 'pending',
    submittedAt: new Date().toISOString(),
    ...formData,
  }
  submissions.push(entry)
  localStorage.setItem('bloo_submissions', JSON.stringify(submissions))
  exportToCSV(submissions)
  return entry
}

export function getSubmissions() {
  return JSON.parse(localStorage.getItem('bloo_submissions') || '[]')
}

export function updateSubmissionStatus(drNumber, status) {
  const submissions = getSubmissions()
  const idx = submissions.findIndex(s => s.drNumber === drNumber)
  if (idx !== -1) {
    submissions[idx].status = status
    submissions[idx].updatedAt = new Date().toISOString()
    localStorage.setItem('bloo_submissions', JSON.stringify(submissions))
    exportToCSV(submissions)
    return submissions[idx]
  }
  return null
}

function exportToCSV(submissions) {
  if (!submissions.length) return
  const headers = ['DR Number','Form Type','Status','Company Name','Contact 1','Email 1','Contact 2','Email 2','Products','Description','Competitions','Opportunity Value','Expected Closure','Deployment','Submitted At']
  const rows = submissions.map(s => [
    s.drNumber, s.formType, s.status, s.companyName,
    s.contactName1, s.officialEmail1,
    s.contactName2 || '', s.officialEmail2 || '',
    s.products, s.description, s.competitions,
    s.approxValue, s.expectedClosure, s.deployment || '',
    new Date(s.submittedAt).toLocaleString(),
  ].map(v => `"${String(v || '').replace(/"/g, '""')}"`))
  const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
  localStorage.setItem('bloo_submissions_csv', csv)
}

export function downloadCSV() {
  const csv = localStorage.getItem('bloo_submissions_csv')
  if (!csv) return
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `bloo-partner-submissions-${new Date().toISOString().split('T')[0]}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

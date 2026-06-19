import { useState } from 'react'
import SectionHeader from '../components/SectionHeader'
import { submitInquiry } from '../services/api'

function RequestQuote() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    location: '',
    budget: '',
    details: '',
  })
  const [status, setStatus] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('Submitting quote request...')

    const message = [
      form.service && `Service: ${form.service}`,
      form.location && `Location: ${form.location}`,
      form.budget && `Budget: ${form.budget}`,
      form.details,
    ].filter(Boolean).join('\n')

    try {
      await submitInquiry({
        name: form.name,
        email: form.email,
        phone: form.phone,
        message,
        source: 'Request Quote Page',
      })
      setForm({ name: '', phone: '', email: '', service: '', location: '', budget: '', details: '' })
      setStatus('Quote request submitted successfully. Our team will review it soon.')
    } catch (error) {
      setStatus(error.response?.data?.message || 'Unable to submit quote request right now.')
    }
  }

  return (
    <>
      <section className="page-hero blueprint-bg">
        <div className="container">
          <span className="eyebrow">Request Quote</span>
          <h1>Submit a professional project requirement.</h1>
          <p>Share your service need, location, budget range, and site details so Preeti Constructions can review the scope clearly.</p>
        </div>
      </section>

      <section className="section">
        <div className="container quote-layout">
          <div className="quote-copy">
            <SectionHeader align="left" eyebrow="Quote Workflow" title="Built for practical project review" text="The form captures client, service, budget, timeline, and project notes while keeping the existing inquiry workflow intact." />
            <div className="quote-summary">
              <strong>What helps us respond faster</strong>
              <span>Project location and access details</span>
              <span>Service category and scope</span>
              <span>Expected timeline</span>
              <span>Drawings or site notes, if available</span>
            </div>
          </div>
          <form className="form-panel quote-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>Full Name<input name="name" type="text" placeholder="Client name" value={form.name} onChange={handleChange} required /></label>
              <label>Phone Number<input name="phone" type="tel" placeholder="+91" value={form.phone} onChange={handleChange} /></label>
            </div>
            <div className="form-row">
              <label>Email<input name="email" type="email" placeholder="name@example.com" value={form.email} onChange={handleChange} required /></label>
              <label>Service Type<select name="service" value={form.service} onChange={handleChange} required><option value="" disabled>Select service</option><option>Civil Construction</option><option>Mechanical Works</option><option>Infrastructure Development</option><option>Government Projects</option></select></label>
            </div>
            <div className="form-row">
              <label>Project Location<input name="location" type="text" placeholder="City, state" value={form.location} onChange={handleChange} /></label>
              <label>Estimated Budget<select name="budget" value={form.budget} onChange={handleChange}><option value="" disabled>Select range</option><option>Below 10 Lakhs</option><option>10-50 Lakhs</option><option>50 Lakhs-1 Crore</option><option>Above 1 Crore</option></select></label>
            </div>
            <label>Project Details<textarea name="details" rows="6" placeholder="Share scope, timeline, drawings, site status, or any special requirements" value={form.details} onChange={handleChange} required /></label>
            {status && <p className="form-status">{status}</p>}
            <button className="btn btn-gold" type="submit">Submit Quote Request</button>
          </form>
        </div>
      </section>
    </>
  )
}

export default RequestQuote

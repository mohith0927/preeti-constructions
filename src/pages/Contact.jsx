import { useState } from 'react'
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import SectionHeader from '../components/SectionHeader'
import { company } from '../data/siteData'
import { submitInquiry } from '../services/api'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('Sending message...')

    try {
      await submitInquiry({ ...form, source: 'Contact Page' })
      setForm({ name: '', email: '', phone: '', message: '' })
      setStatus('Message sent successfully. Our team will respond soon.')
    } catch (error) {
      setStatus(error.response?.data?.message || 'Unable to send message right now.')
    }
  }

  return (
    <>
      <section className="page-hero blueprint-bg">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Connect with PREETI CONSTRUCTIONS.</h1>
          <p>Reach the team for civil construction, infrastructure development, mechanical works, and project delivery discussions.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-panel">
            <SectionHeader align="left" eyebrow="Reach Us" title="Project enquiries and client communication" text="Share the project location, scope, and timeline so the team can respond with the right next step." />
            <a href={`tel:${company.phone}`}><FiPhone /> {company.phone}</a>
            <a href={`mailto:${company.email}`}><FiMail /> {company.email}</a>
            <span><FiMapPin /> {company.address}</span>
          </div>
          <form className="form-panel" onSubmit={handleSubmit}>
            <label>Full Name<input name="name" type="text" placeholder="Enter your name" value={form.name} onChange={handleChange} required /></label>
            <label>Email Address<input name="email" type="email" placeholder="name@example.com" value={form.email} onChange={handleChange} required /></label>
            <label>Phone Number<input name="phone" type="tel" placeholder="+91" value={form.phone} onChange={handleChange} /></label>
            <label>Message<textarea name="message" rows="5" placeholder="Tell us about your project" value={form.message} onChange={handleChange} required /></label>
            {status && <p className="form-status">{status}</p>}
            <button className="btn btn-gold" type="submit">Send Message</button>
          </form>
        </div>
      </section>
    </>
  )
}

export default Contact

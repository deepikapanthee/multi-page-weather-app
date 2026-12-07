import { useState } from 'react'

const INITIAL_FORM = { name: '', email: '', message: '' }

/**
 * Contact page - accessible form. Every input has an explicitly
 * paired <label htmlFor> element and the submit handler is
 * client-side only (no backend is required for this assignment).
 */
export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    setForm(INITIAL_FORM)
  }

  return (
    <div className="contact">
      <section className="card narrow">
        <h1>Contact us</h1>
        <p>
          Have feedback about the dashboard? Send us a message and we will get back to you.
        </p>

        {submitted && (
          <p className="form-success" role="status">
            ✅ Thanks! Your message has been recorded locally.
          </p>
        )}

        <form className="contact-form" onSubmit={handleSubmit} noValidate={false}>
          <div className="field">
            <label className="field__label" htmlFor="contact-name">
              Name
            </label>
            <input
              className="field__input"
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label className="field__label" htmlFor="contact-email">
              Email
            </label>
            <input
              className="field__input"
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label className="field__label" htmlFor="contact-message">
              Message
            </label>
            <textarea
              className="field__input"
              id="contact-message"
              name="message"
              rows="5"
              required
              value={form.message}
              onChange={handleChange}
            />
          </div>

          <button className="btn" type="submit">
            Send message
          </button>
        </form>
      </section>
    </div>
  )
}

import { useState } from 'react'

const initial = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function validate(values) {
    const e = {}
    if (!values.name.trim()) e.name = 'Name is required.'
    else if (values.name.trim().length < 2) e.name = 'Name must be at least 2 characters.'

    if (!values.email.trim()) e.email = 'Email is required.'
    else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/i.test(values.email)) e.email = 'Please enter a valid email.'

    if (!values.message.trim()) e.message = 'Message is required.'
    else if (values.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'

    return e
  }

  function handleChange(ev) {
    const { name, value } = ev.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }))
  }

  function handleSubmit(ev) {
    ev.preventDefault()
    const v = validate(form)
    setErrors(v)
    if (Object.keys(v).length === 0) {
      setSubmitted(true)
      setForm(initial)
      setTimeout(() => setSubmitted(false), 4000)
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-20">
      <h2 className="text-2xl font-bold">Contact</h2>
      <p className="mt-2 text-slate-600">Have a question or want to work together? Send a message.</p>

      <form className="mt-6 grid gap-4 sm:max-w-lg" noValidate onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name" className="label">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            className="input"
            value={form.name}
            onChange={handleChange}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && <p id="name-error" className="error-text">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className="label">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            className="input"
            value={form.email}
            onChange={handleChange}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && <p id="email-error" className="error-text">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="message" className="label">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            className="input"
            value={form.message}
            onChange={handleChange}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
          />
          {errors.message && <p id="message-error" className="error-text">{errors.message}</p>}
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" className="btn">Send Message</button>
          {submitted && <span className="text-sm text-green-700">Thanks! Your message has been sent.</span>}
        </div>
      </form>
    </section>
  )
}

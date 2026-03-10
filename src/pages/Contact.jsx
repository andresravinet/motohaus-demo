import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required.'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required.'
    if (!form.message.trim()) e.message = 'Message is required.'
    return e
  }

  function handleSubmit(ev) {
    ev.preventDefault()
    const e = validate()
    if (Object.keys(e).length > 0) {
      setErrors(e)
      return
    }
    setErrors({})
    setSubmitted(true)
  }

  function handleChange(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  return (
    <>
      {/* Hero */}
      <section className="relative py-20 px-4 border-b border-[#1f1f1f] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-950/20 to-transparent" />
        <div className="relative max-w-4xl mx-auto">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-3">Get in Touch</p>
          <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter text-white mb-4 leading-none" style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}>
            Contact Us
          </h1>
          <p className="text-gray-400 text-lg max-w-xl">
            Have a question, need help with an order, or just want to talk shop? Our team is ready.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-4">Contact Info</p>
              <div className="space-y-5">
                {[
                  {
                    icon: '📞',
                    title: 'Phone',
                    detail: '1-800-555-5555',
                    sub: 'Mon–Fri, 8am–6pm CST',
                  },
                  {
                    icon: '✉️',
                    title: 'Email',
                    detail: 'support@motohaus.com',
                    sub: 'Response within 24 hours',
                  },
                  {
                    icon: '📍',
                    title: 'Address',
                    detail: '4200 Moto Drive',
                    sub: 'Austin, TX 78702',
                  },
                ].map(({ icon, title, detail, sub }) => (
                  <div key={title} className="flex items-start gap-4 card p-4">
                    <span className="text-2xl flex-shrink-0">{icon}</span>
                    <div>
                      <p className="text-white font-bold text-sm">{title}</p>
                      <p className="text-orange-500 text-sm">{detail}</p>
                      <p className="text-gray-600 text-xs mt-0.5">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hours */}
            <div className="card p-5">
              <h3 className="text-white font-bold text-xs uppercase tracking-widest mb-4 pb-2 border-b border-[#1f1f1f]">
                Business Hours
              </h3>
              <ul className="space-y-2">
                {[
                  { day: 'Monday–Friday', hours: '8:00 AM – 6:00 PM' },
                  { day: 'Saturday', hours: '9:00 AM – 4:00 PM' },
                  { day: 'Sunday', hours: 'Closed' },
                ].map(({ day, hours }) => (
                  <li key={day} className="flex justify-between text-sm">
                    <span className="text-gray-400">{day}</span>
                    <span className={hours === 'Closed' ? 'text-gray-600' : 'text-white font-medium'}>{hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="card p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">✅</div>
                  <h2 className="text-2xl font-black text-white uppercase tracking-tight mb-2">Message Sent!</h2>
                  <p className="text-gray-400 mb-6">
                    Thanks for reaching out. We'll get back to you within one business day.
                  </p>
                  <button
                    onClick={() => { setForm({ name: '', email: '', phone: '', message: '' }); setSubmitted(false) }}
                    className="btn-outline"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-black text-white uppercase tracking-tight mb-6">Send a Message</h2>
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1.5">
                          Full Name <span className="text-orange-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          placeholder="John Rider"
                          className={`input-field ${errors.name ? 'border-red-500' : ''}`}
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1.5">
                          Email <span className="text-orange-500">*</span>
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          placeholder="john@example.com"
                          className={`input-field ${errors.email ? 'border-red-500' : ''}`}
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1.5">
                        Phone <span className="text-gray-700">(optional)</span>
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="(512) 555-0123"
                        className="input-field"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1.5">
                        Message <span className="text-orange-500">*</span>
                      </label>
                      <textarea
                        value={form.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        placeholder="Tell us how we can help..."
                        rows={6}
                        className={`input-field resize-none ${errors.message ? 'border-red-500' : ''}`}
                      />
                      {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                    </div>

                    <button type="submit" className="btn-primary w-full py-4 text-base">
                      Send Message
                    </button>

                    <p className="text-gray-700 text-xs text-center">
                      By submitting, you agree to our Privacy Policy. We never spam.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

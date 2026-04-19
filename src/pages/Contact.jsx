import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiMail, FiMapPin, FiPhone, FiSend,
  FiGithub, FiLinkedin, FiTwitter,
} from 'react-icons/fi'
import PageTransition from '../components/PageTransition'
import SEO from '../components/SEO'

const contactInfo = [
  { icon: FiMail,    label: 'Email',    value: 'hello@portfolio.dev', href: 'mailto:hello@portfolio.dev' },
  { icon: FiPhone,   label: 'Phone',    value: '+1 (555) 123-4567',   href: 'tel:+15551234567' },
  { icon: FiMapPin,  label: 'Location', value: 'San Francisco, CA',   href: null },
]

const socials = [
  { icon: FiGithub,   href: 'https://github.com',   label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com',  label: 'LinkedIn' },
  { icon: FiTwitter,  href: 'https://twitter.com',   label: 'Twitter' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null) // 'sending' | 'success' | 'error'

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    // Simulate network call
    await new Promise((r) => setTimeout(r, 1500))
    setStatus('success')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <PageTransition>
      <SEO title="Contact" description="Get in touch to discuss your next project or collaboration." />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-gray-50 dark:bg-gray-900 text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-block mb-3 text-xs font-semibold tracking-widest uppercase text-primary-500"
          >
            Contact
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight"
          >
            Let's <span className="gradient-text">Work Together</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-500 dark:text-gray-400"
          >
            Have a project in mind? I'd love to hear from you. Send a message and I'll get back within 24 hours.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-12">

          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Get in touch</h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                Whether you need a new website, a design refresh, or just want to explore ideas — I'm here to help.
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-4">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-primary-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="text-sm font-medium text-gray-800 dark:text-gray-200 hover:text-primary-500 transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div>
              <p className="text-xs text-gray-400 mb-3 font-medium uppercase tracking-widest">Find me on</p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-primary-600 dark:hover:bg-primary-600 flex items-center justify-center transition-colors duration-200 group"
                  >
                    <Icon size={17} className="text-gray-500 dark:text-gray-400 group-hover:text-white" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 sm:p-8 border border-gray-100 dark:border-gray-800">
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-4">
                    <FiSend size={28} className="text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Message Sent!</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">Thanks for reaching out. I'll get back to you within 24 hours.</p>
                  <button
                    onClick={() => setStatus(null)}
                    className="mt-6 text-primary-500 text-sm font-medium hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    {[
                      { name: 'name',  label: 'Full Name',     type: 'text',  placeholder: 'John Doe' },
                      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com' },
                    ].map(({ name, label, type, placeholder }) => (
                      <div key={name}>
                        <label htmlFor={name} className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
                          {label}
                        </label>
                        <input
                          id={name}
                          name={name}
                          type={type}
                          required
                          value={form[name]}
                          onChange={handleChange}
                          placeholder={placeholder}
                          className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-colors"
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Subject</label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Project inquiry, collaboration, etc."
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project..."
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium hover:opacity-90 disabled:opacity-60 transition-all duration-200 shadow-lg shadow-primary-500/25"
                  >
                    {status === 'sending' ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <FiSend size={16} /> Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}

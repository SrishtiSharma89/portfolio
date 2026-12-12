import { useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { profile } from '../../data/profile'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validateField(name, value) {
  const trimmed = value.trim()

  switch (name) {
    case 'name':
      if (!trimmed) return 'Please enter your name.'
      if (trimmed.length < 2) return 'Your name should be at least 2 characters.'
      return ''
    case 'email':
      if (!trimmed) return 'Please enter your email address.'
      if (!emailPattern.test(trimmed)) return 'Please enter a valid email address.'
      return ''
    case 'subject':
      if (!trimmed) return 'Please add a short subject.'
      if (trimmed.length < 4) return 'Subject should be at least 4 characters.'
      return ''
    case 'message':
      if (!trimmed) return 'Please write a message.'
      if (trimmed.length < 20) return 'Please add a little more detail (at least 20 characters).'
      return ''
    default:
      return ''
  }
}

function validateForm(values) {
  return Object.keys(initialForm).reduce((errors, field) => {
    const error = validateField(field, values[field])
    if (error) errors[field] = error
    return errors
  }, {})
}

const contactItems = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phoneHref}`, icon: Phone },
  { label: 'Location', value: profile.location, icon: MapPin },
]

export function Contact() {
  const [values, setValues] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')

  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))

    if (touched[name]) {
      setErrors((current) => ({ ...current, [name]: validateField(name, value) }))
    }
  }

  const handleBlur = (event) => {
    const { name, value } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
    setErrors((current) => ({ ...current, [name]: validateField(name, value) }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (event.target.honey?.value) return

    const nextErrors = validateForm(values)
    setErrors(nextErrors)
    setTouched({ name: true, email: true, subject: true, message: true })

    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      document.getElementById(`contact-${firstError}`)?.focus()
      return
    }

    if (endpoint) {
      setStatus('submitting')
      setFeedback('')

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          }),
        })

        if (!response.ok) throw new Error('Request failed')

        setStatus('success')
        setFeedback('Your message was sent successfully. Thank you for reaching out.')
        setValues(initialForm)
        setTouched({})
      } catch {
        setStatus('error')
        setFeedback(
          `Something went wrong while sending your message. Please email me directly at ${profile.email}.`,
        )
      }

      return
    }

    const subject = encodeURIComponent(`Portfolio enquiry: ${values.subject.trim()}`)
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
    )

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('mailto')
    setFeedback(
      'Your email app should open with the message ready to send. If nothing opens, please email me directly at sharmasrishti487@gmail.com.',
    )
  }

  return (
    <section id="contact" className="section-pad relative">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something worth using."
          description="I am open to internships, junior developer roles, and conversations about full-stack development. If you have a project or opportunity in mind, I would be glad to hear from you."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <div className="space-y-3">
            {contactItems.map((item, index) => {
              const Icon = item.icon
              const content = (
                <>
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-elevated/70 text-accent transition-colors group-hover:border-accent/30">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
                      {item.label}
                    </span>
                    <span className="mt-1 block break-all text-sm font-medium text-ink">{item.value}</span>
                  </span>
                </>
              )

              return (
                <Reveal key={item.label} delay={0.05 * index}>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="group flex items-center gap-3.5 rounded-xl border border-line bg-surface/70 p-4 transition-colors hover:border-accent/35 hover:bg-surface"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="group flex items-center gap-3.5 rounded-xl border border-line bg-surface/70 p-4">
                      {content}
                    </div>
                  )}
                </Reveal>
              )
            })}

            <Reveal delay={0.18}>
              <div className="rounded-xl border border-line bg-surface/70 p-4">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">Profiles</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-bg/60 px-3 py-2 text-xs font-medium text-muted transition-colors hover:border-accent/35 hover:text-ink"
                  >
                    <FaGithub size={14} aria-hidden="true" />
                    GitHub
                  </a>
                  {profile.linkedin && (
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-lg border border-line bg-bg/60 px-3 py-2 text-xs font-medium text-muted transition-colors hover:border-accent/35 hover:text-ink"
                    >
                      <FaLinkedinIn size={14} aria-hidden="true" />
                      LinkedIn
                    </a>
                  )}
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-bg/60 px-3 py-2 text-xs font-medium text-muted transition-colors hover:border-accent/35 hover:text-ink"
                  >
                    <Mail size={14} aria-hidden="true" />
                    Email
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="flex items-start gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] p-4">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Clock3 size={16} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium text-ink">Open to opportunities</p>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    Internships, junior full-stack roles, and collaborative projects.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-line bg-surface/85 p-5 shadow-soft sm:p-7"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-ink">Send a message</h3>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    Share a few details and I will get back to you.
                  </p>
                </div>
                <span className="hidden rounded-md border border-line bg-elevated/70 px-2 py-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted sm:block">
                  All fields required
                </span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-ink">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.name && touched.name)}
                    aria-describedby={errors.name && touched.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className="h-11 w-full rounded-lg border border-line bg-bg/70 px-3.5 text-sm text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-accent/50"
                  />
                  {errors.name && touched.name && (
                    <p id="contact-name-error" className="mt-1.5 flex items-center gap-1.5 text-[0.7rem] text-red-600 dark:text-red-400">
                      <AlertCircle size={11} aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-ink">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.email && touched.email)}
                    aria-describedby={errors.email && touched.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className="h-11 w-full rounded-lg border border-line bg-bg/70 px-3.5 text-sm text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-accent/50"
                  />
                  {errors.email && touched.email && (
                    <p id="contact-email-error" className="mt-1.5 flex items-center gap-1.5 text-[0.7rem] text-red-600 dark:text-red-400">
                      <AlertCircle size={11} aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-ink">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.subject && touched.subject)}
                  aria-describedby={errors.subject && touched.subject ? 'contact-subject-error' : undefined}
                  placeholder="What would you like to talk about?"
                  className="h-11 w-full rounded-lg border border-line bg-bg/70 px-3.5 text-sm text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-accent/50"
                />
                {errors.subject && touched.subject && (
                  <p id="contact-subject-error" className="mt-1.5 flex items-center gap-1.5 text-[0.7rem] text-red-600 dark:text-red-400">
                    <AlertCircle size={11} aria-hidden="true" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-ink">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.message && touched.message)}
                  aria-describedby={errors.message && touched.message ? 'contact-message-error' : undefined}
                  placeholder="Tell me about the opportunity, project, or question."
                  className="w-full resize-y rounded-lg border border-line bg-bg/70 px-3.5 py-3 text-sm leading-6 text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-accent/50"
                />
                {errors.message && touched.message && (
                  <p id="contact-message-error" className="mt-1.5 flex items-center gap-1.5 text-[0.7rem] text-red-600 dark:text-red-400">
                    <AlertCircle size={11} aria-hidden="true" />
                    {errors.message}
                  </p>
                )}
              </div>

              <input
                type="text"
                name="honey"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-px w-px overflow-hidden"
              />

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-accent text-sm font-semibold text-white shadow-[0_12px_30px_-16px_rgb(var(--accent)/0.9)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-16px_rgb(var(--accent)/0.85)] disabled:pointer-events-none disabled:opacity-60 dark:text-slate-950"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send size={16} aria-hidden="true" />
                    Send message
                  </>
                )}
              </button>

              <div aria-live="polite" className="mt-4">
                {feedback && (
                  <div
                    className={`flex items-start gap-2.5 rounded-lg border p-3 text-xs leading-5 ${
                      status === 'success'
                        ? 'border-emerald-500/25 bg-emerald-500/[0.07] text-emerald-700 dark:text-emerald-300'
                        : status === 'error'
                          ? 'border-red-500/25 bg-red-500/[0.07] text-red-700 dark:text-red-300'
                          : 'border-accent/25 bg-accent-soft/60 text-ink'
                    }`}
                  >
                    {status === 'success' ? (
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                    ) : status === 'error' ? (
                      <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Mail size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{feedback}</span>
                  </div>
                )}
              </div>

              <p className="mt-4 text-[0.68rem] leading-5 text-muted">
                This form opens your email app by default. A direct-send endpoint can be configured with{' '}
                <code className="rounded bg-elevated px-1 py-0.5 font-mono text-[0.65rem]">
                  VITE_CONTACT_ENDPOINT
                </code>
                .
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}


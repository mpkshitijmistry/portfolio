import { useRef, useState } from 'react'
import DisplayText from './DisplayText.jsx'

import { budgets, limits, services, timelines, validateInquiry } from '../../shared/inquiry.js'

const initial = {
  type: 'project', name: '', email: '', company: '', services: [], budget: '', timeline: '', message: '',
}

function Field({ label, error, as: Control = 'input', ...props }) {
  const id = 'inquiry-' + props.name
  return (
    <div className="inquiry-field">
      <label htmlFor={id}>{label}{!props.required && <small> (optional)</small>}</label>
      <Control {...props} id={id} aria-invalid={!!error}
        aria-describedby={error ? id + '-error' : undefined} />
      {error && <p id={id + '-error'} role="alert">{error}</p>}
    </div>
  )
}

export default function InquiryForm({ arrow }) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const pending = useRef(false)
  const sending = status === 'sending'
  const project = values.type === 'project'

  function change({ target }) {
    const { name, value, checked } = target
    let next = value
    if (name === 'services') {
      next = checked ? [...values.services, value] : values.services.filter(item => item !== value)
    }
    setValues({ ...values, [name]: next })
    setErrors({ ...errors, [name]: undefined })
    setStatus('idle')
  }

  function field(name) {
    return { name, maxLength: limits[name], disabled: sending, value: values[name], onChange: change, error: errors[name] }
  }

  async function submit(event) {
    event.preventDefault()
    if (pending.current) return
    const form = event.currentTarget
    const { data, errors: issues } = validateInquiry(values)
    setErrors(issues)
    const first = Object.keys(issues)[0]
    if (first) {
      form.elements.namedItem(first)?.focus?.()
      return
    }

    pending.current = true
    setStatus('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        mode: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, website: form.elements.website.value }),
      })
      if (!response.ok || (await response.json()).ok !== true) throw new Error()
      setValues({ ...initial, type: data.type })
      setStatus('sent')
    } catch {
      setStatus('failed')
    } finally {
      pending.current = false
    }
  }

  return (
    <form className="inquiry" aria-labelledby="inquiry-heading" onSubmit={submit} noValidate>
      <h2 id="inquiry-heading" aria-label="TELL ME MORE.">
        <DisplayText>TELL ME MORE.</DisplayText>
      </h2>
      <fieldset disabled={sending}>
        <legend>What brings you here?</legend>
        <div className="inquiry-grid">
          {['project', 'general'].map(type => (
            <label className="inquiry-choice" key={type}>
              <input type="radio" name="type" value={type} checked={values.type === type} onChange={change} />
              {type === 'project' ? 'I have a project or service request.' : 'I just want to get in touch.'}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="inquiry-grid">
        <Field label="Your name" {...field('name')} required autoComplete="name" />
        <Field label="Email address" {...field('email')} required type="email"
          pattern=".+@.+[.].+" autoComplete="email" />
      </div>
      <Field label="Company / brand" {...field('company')} autoComplete="organization" />
      {project && (
        <div className="inquiry-project">
          <fieldset disabled={sending}>
            <legend>What do you need help with?</legend>
            <div className="inquiry-grid">
              {services.map(service => (
                <label className="inquiry-choice" key={service}>
                  <input type="checkbox" name="services" value={service}
                    checked={values.services.includes(service)} onChange={change} />
                  {service}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="inquiry-grid">
            <Field as="select" label="Estimated budget" {...field('budget')}>
              <option value="">Select a budget</option>
              {budgets.map(value => <option key={value}>{value}</option>)}
            </Field>
            <Field as="select" label="Ideal timeline" {...field('timeline')}>
              <option value="">Select a timeline</option>
              {timelines.map(value => <option key={value}>{value}</option>)}
            </Field>
          </div>
        </div>
      )}
      <Field as="textarea" {...field('message')} required rows={6}
        label={project ? 'Tell me about your project' : "What's on your mind?"}
        placeholder={project ? 'What are you trying to build, improve or solve? Tell me a little about your idea.' : undefined} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />
      <button className="inquiry-send" type="submit" disabled={sending}>
        {sending ? 'SENDING...' : project ? 'SEND YOUR INQUIRY' : 'SEND YOUR MESSAGE'} {arrow}
      </button>
      <p role="status" aria-live="polite" aria-atomic="true">
        {sending && 'SENDING...'}
        {status === 'sent' && <>MESSAGE SENT.<br />Thank you for reaching out. I'll get back to you soon.</>}
        {status === 'failed' && <>COULDN'T SEND YOUR MESSAGE.<br />Please try again or contact me directly by email.</>}
      </p>
    </form>
  )
}

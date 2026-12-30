import { useRef, useState } from 'react'
import { services } from '../content.js'
import { contact, formatPhone, makeEnquiry } from '../enquiry.js'
import { Icon, Label } from './Graphics'

function CopyMessage({ message }) {
  const [result, setResult] = useState('idle')
  const fallback = useRef(null)
  async function copy() {
    try {
      await navigator.clipboard.writeText(message)
      setResult('copied')
    } catch {
      setResult('manual')
      requestAnimationFrame(() => {
        fallback.current?.focus()
        fallback.current?.select()
      })
    }
  }
  return (
    <div className="copy-message">
      <button onClick={copy} type="button">
        {result === 'copied' ? 'Message copied' : 'Copy message'}
      </button>
      <span className="sr-only" role="status">
        {result === 'copied' ? 'Copied to clipboard' : ''}
      </span>
      {result === 'manual' && (
        <label>
          Copy the message below into WhatsApp or email.
          <textarea readOnly ref={fallback} rows="5" value={message} />
        </label>
      )}
    </div>
  )
}

export default function Contact({
  serviceIds,
  onServiceChange,
  questions,
  onRemoveQuestion,
  brief,
  onRemoveBrief,
}) {
  const [details, setDetails] = useState('')
  const { message, whatsapp, email } = makeEnquiry({
    serviceIds,
    questions,
    details: [brief, details].filter(Boolean).join('\n\n'),
  })

  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="wrap block contact-main">
        <div className="contact-copy rise">
          <Label>Get in touch</Label>
          <h2 id="contact-title">
            Let’s <em>talk.</em>
          </h2>
          <div className="contacts">
            <a href={email}>{contact.email}</a>
            <a href={whatsapp} className="wa-number" target="_blank" rel="noopener noreferrer">
              <Icon name="wa" />
              {formatPhone(contact.whatsapp)}
            </a>
          </div>
        </div>
        <form id="project" className="rise" onSubmit={(e) => e.preventDefault()}>
          <fieldset>
            <legend>What do you need?</legend>
            <div className="choices">
              {services.map(({ id, name, short }) => (
                <label className="chip" key={id}>
                  <input
                    type="checkbox"
                    name="service"
                    value={name}
                    checked={serviceIds.includes(id)}
                    onChange={(e) => onServiceChange(id, e.target.checked)}
                  />
                  <span>{short}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {brief && (
            <div className="included-questions">
              <div className="attached-brief">
                <span>{brief}</span>
                <button type="button" aria-label="Remove website brief" onClick={onRemoveBrief}>
                  ×
                </button>
              </div>
            </div>
          )}
          {questions.length > 0 && (
            <ul className="included-questions" aria-label="Questions in this enquiry">
              {questions.map((question) => (
                <li key={question}>
                  <span>{question}</span>
                  <button
                    type="button"
                    aria-label={'Remove question ' + question}
                    onClick={() => onRemoveQuestion(question)}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}

          <label className="text-label" htmlFor="note">
            Your question or project details <span>(optional)</span>
          </label>
          <textarea
            name="details"
            rows={3}
            maxLength={1000}
            id="note"
            placeholder="Your business, goals and timeline…"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />
          <div className="channels">
            <a
              className="btn"
              id="wa-project"
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="wa" />
              Continue on WhatsApp
            </a>
            <a href={email} className="email" id="email-project">
              Use email
            </a>
          </div>
          <p className="hint">Review your draft and press Send in WhatsApp or your email app.</p>
          <CopyMessage key={message} message={message} />
        </form>
      </div>
    </section>
  )
}

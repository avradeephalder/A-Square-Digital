import { useState } from 'react'
import { emptyBrief, formatBrief, suggestions, sections } from '../brief.js'
import { setIncluded } from '../enquiry.js'
import { services } from '../content.js'
import { briefPath, servicePath } from '../pages.js'
import { Computer } from './Details'
import { Label } from './Graphics'

function Crumbs({ name }) {
  return (
    <div className="breadcrumbs" role="navigation" aria-label="Breadcrumb">
      <a href="/">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">{name}</span>
    </div>
  )
}

export function ServicePage({ page, onEnquire }) {
  const related = services.find((service) => service.id === page.related)
  const end = page.name.lastIndexOf(' ')
  return (
    <article className="inner-page wrap" id="home">
      <Crumbs name={page.name} />
      <div className="service-cover">
        <div>
          <Label>Kolkata · Serving all of India</Label>
          <h1 aria-label={page.name}>
            {page.name.slice(0, end)} <em>{page.name.slice(end + 1)}.</em>
          </h1>
          <p className="summary">{page.intro}</p>
          <a className="btn" href="#contact" onClick={() => onEnquire(page.id, true)}>
            Request a quote
          </a>
        </div>
        <Computer selected={page.id} eager />
      </div>
      <section className="inner-section rise">
        <h2>
          What’s <em>included.</em>
        </h2>
        <ol className="scope-steps">
          {page.scope.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="sample rise">
        <Label>Example project</Label>
        <h2>{page.exampleTitle}</h2>
        <p>{page.example}</p>
      </section>
      <div className="answers rise">
        <section>
          <h2>{page.question}</h2>
          <p>{page.answer}</p>
          {page.source && (
            <a className="spec" href={page.source[1]}>
              {page.source[0]} ↗
            </a>
          )}
        </section>
        <section>
          <h2>What do you need for a quote?</h2>
          <p>{page.quote}</p>
          {page.id === 'web' && (
            <a className="spec" href={briefPath}>
              Build your free website brief ↗
            </a>
          )}
        </section>
      </div>
      <div className="more-links">
        <a className="spec" href="/#services">
          ← All services
        </a>
        <a className="spec" href={servicePath(related.id)}>
          {related.name} →
        </a>
      </div>
    </article>
  )
}

const fields = [
  ['business', 'Business name', 'Your business', 70],
  ['city', 'City or service area', 'Kolkata, West Bengal', 80],
  ['budget', 'Budget in ₹', 'A range or “to discuss”', 40],
  ['deadline', 'Target launch', 'Preferred date or season', 50],
]
export function BriefPage({ page, onAttach, attached, onEdit }) {
  const [form, setForm] = useState(emptyBrief)
  const update = (key, value) => {
    const next = { ...form, [key]: value }
    setForm(next)
    if (attached) onEdit(formatBrief(next))
  }
  const result = formatBrief(form)
  return (
    <article className="inner-page wrap" id="home">
      <Crumbs name={page.name} />
      <div className="brief-intro">
        <Label>Free planning tool</Label>
        <h1>
          Website <em>brief builder.</em>
        </h1>
        <p className="summary">
          What should a website brief include? Start with who you serve, what customers should do
          and the content you have ready. Add a budget and launch target to help the agencies you
          approach give you comparable quotes.
        </p>
        <p>
          Use this template for any business in India. Download it without signing up, or add it to
          an enquiry below. Your answers stay on this page until you choose to share them.
        </p>
      </div>
      <noscript>
        <p>Enable JavaScript to customise and download the brief, or copy the template below.</p>
      </noscript>
      <div className="brief-grid">
        <div className="brief-fields">
          <label>
            Type of business
            <select value={form.type} onChange={(e) => update('type', e.target.value)}>
              {Object.keys(suggestions).map((label) => (
                <option key={label}>{label}</option>
              ))}
            </select>
          </label>
          <label>
            Main customer action
            <select value={form.goal} onChange={(e) => update('goal', e.target.value)}>
              {[
                'WhatsApp enquiry',
                'Request a quote',
                'Book an appointment',
                'Call the business',
                'Buy a product',
                'Find the location',
              ].map((label) => (
                <option key={label}>{label}</option>
              ))}
            </select>
          </label>
          <p className="brief-tip" aria-live="polite">
            {suggestions[form.type]}
          </p>
          {fields.map(([key, label, placeholder, limit]) => (
            <label key={key}>
              {label}
              <input
                type="text"
                autoComplete="off"
                placeholder={placeholder}
                maxLength={limit}
                value={form[key]}
                onChange={(e) => update(key, e.target.value)}
              />
            </label>
          ))}
          <fieldset>
            <legend>What should the site include?</legend>
            <div className="choices">
              {sections.map((name) => (
                <label key={name} className="chip">
                  <input
                    type="checkbox"
                    checked={form.pages.includes(name)}
                    onChange={(e) =>
                      update('pages', setIncluded(form.pages, name, e.target.checked))
                    }
                  />
                  <span>{name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="notes">
            Content, features and support
            <textarea
              rows="4"
              maxLength="330"
              placeholder="We have photographs and a logo. We need Bengali and English pages and monthly price updates."
              value={form.notes}
              onChange={(e) => update('notes', e.target.value)}
            />
          </label>
        </div>
        <aside className="brief-output">
          <h2>
            Your <em>brief.</em>
          </h2>
          <pre>{result}</pre>
          <a
            className="btn"
            href={'data:text/plain;charset=utf-8,' + encodeURIComponent(result + '\n')}
            download="website-brief.txt"
          >
            Download .txt
          </a>
          <a className="spec" href="#contact" onClick={() => onAttach(result)}>
            {attached ? 'Brief added · Review enquiry ↓' : 'Add this brief to my enquiry ↓'}
          </a>
        </aside>
      </div>
      <div className="more-links">
        <a className="spec" href={servicePath('web')}>
          Explore website development →
        </a>
      </div>
    </article>
  )
}

export function MissingPage() {
  return (
    <div className="inner-page wrap" id="home">
      <div className="brief-intro">
        <Label>Error 404</Label>
        <h1>
          Page <em>not found.</em>
        </h1>
        <p className="summary">
          This link may be out of date. Visit A² Digital’s homepage or explore our services.
        </p>
        <a className="btn" href="/">
          Back to home
        </a>
      </div>
    </div>
  )
}

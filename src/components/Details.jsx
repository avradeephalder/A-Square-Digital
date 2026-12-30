import { useState } from 'react'
import { Icon, Label } from './Graphics'
import { questions, services } from '../content.js'
import { servicePath } from '../pages.js'
import computer from '../assets/computer.webp'

function Disclosure({ type, id, title, open, onToggle, children }) {
  return (
    <article className={`item ${type}${open ? ' open' : ''}`}>
      <h3>
        <button
          type="button"
          className="item-head"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
        >
          <span>{title}</span>
          <span className="toggle-sign" aria-hidden="true" />
        </button>
      </h3>
      <div className="drawer" id={id} inert={!open}>
        <div>
          <div className="explain">{children}</div>
        </div>
      </div>
    </article>
  )
}

export function Computer({ selected, eager = false }) {
  return (
    <div className="computer-art" aria-hidden="true">
      <div className="pc-dots" />
      <Icon className="splat" name="burst" />
      <div className="mac">
        <img
          src={computer}
          width="1254"
          height="1254"
          alt=""
          loading={eager ? 'eager' : 'lazy'}
          draggable={false}
        />
        <div className="screen" key={selected}>
          <Icon id="screen-content" viewBox="0 0 110 96" name={selected} />
        </div>
      </div>
      <Icon className="tiny" name="four" />
    </div>
  )
}

export function Services({ onEnquire }) {
  const [selected, setSelected] = useState(services[0].id)
  const [expanded, setExpanded] = useState(true)
  function handleSelect(id) {
    setExpanded(selected === id ? !expanded : true)
    setSelected(id)
  }
  return (
    <section id="services" className="block wrap" aria-labelledby="what">
      <div className="pitch rise">
        <Label>Our services</Label>
        <h2 id="what">
          What we <em>do.</em>
        </h2>
        <Computer selected={selected} />
      </div>
      <div className="service-list rise">
        {services.map(({ id, name, desc, example }) => (
          <Disclosure
            key={id}
            type="service"
            id={'offer-' + id}
            title={name}
            open={expanded && selected === id}
            onToggle={() => handleSelect(id)}
          >
            <p>{desc}</p>
            <p className="example">{example}</p>
            <div className="service-actions">
              <a href={servicePath(id)} className="spec" aria-label={name + ' details'}>
                View service <span aria-hidden="true">↗</span>
              </a>
              <a
                href="#contact"
                className="spec"
                aria-label={'Enquire about ' + name}
                onClick={() => onEnquire(id, true)}
              >
                Enquire about this service
              </a>
            </div>
          </Disclosure>
        ))}
      </div>
    </section>
  )
}

function Question({ question, answer, index, onAsk }) {
  const [open, setOpen] = useState(false)
  return (
    <Disclosure
      type="question"
      id={'answer-' + index}
      title={question}
      open={open}
      onToggle={() => setOpen(!open)}
    >
      <p>{answer}</p>
      <a className="spec" href="#contact" onClick={() => onAsk(question)}>
        Ask a follow-up
      </a>
    </Disclosure>
  )
}

export function Faq({ onAsk }) {
  return (
    <section className="block wrap" id="faq" aria-labelledby="questions-title">
      <div className="faq-head rise">
        <Label>FAQs</Label>
        <h2 id="questions-title">
          Good to <em>know.</em>
        </h2>
      </div>
      <div className="faqs rise">
        {questions.map(([question, answer], index) => (
          <Question
            key={question}
            index={index}
            question={question}
            answer={answer}
            onAsk={onAsk}
          />
        ))}
      </div>
    </section>
  )
}

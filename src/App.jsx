import { useEffect, useRef, useState } from 'react'
import { ArtworkSymbols } from './components/Graphics'
import { Header, Footer } from './components/Navigation'
import Hero from './components/Hero'
import { Services, Faq } from './components/Details'
import Clients from './components/Clients'
import About from './components/About'
import Contact from './components/Contact'
import { setIncluded } from './enquiry'
import { useMotion, useIllustrations } from './hooks/useMotion'

export default function App() {
  const main = useRef(null)
  const { still, toggle } = useMotion()
  const [serviceIds, setServiceIds] = useState([])
  const [questions, setQuestions] = useState([])
  useIllustrations(main, still)

  // Support links opened directly at a section, including after a refresh.
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (target && target.closest('main')) target.scrollIntoView({ behavior: 'instant' })
  }, [])

  function selectService(id, included) {
    setServiceIds((previous) => setIncluded(previous, id, included))
  }
  function updateQuestion(question, included) {
    setQuestions((previous) => setIncluded(previous, question, included))
  }
  return (
    <>
      <ArtworkSymbols />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" ref={main}>
        <Hero />
        <Services onEnquire={selectService} />
        <Clients still={still} />
        <About />
        <Faq onAsk={(q) => updateQuestion(q, true)} />
        <Contact
          serviceIds={serviceIds}
          onServiceChange={selectService}
          questions={questions}
          onRemoveQuestion={(q) => updateQuestion(q, false)}
        />
      </main>
      <Footer still={still} onToggle={toggle} />
    </>
  )
}

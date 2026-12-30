import { useEffect, useRef, useState } from 'react'
import { ArtworkSymbols } from './components/Graphics'
import { Header, Footer } from './components/Navigation'
import Hero from './components/Hero'
import { Services, Faq } from './components/Details'
import Clients from './components/Clients'
import About from './components/About'
import Contact from './components/Contact'
import { ServicePage, BriefPage, MissingPage } from './components/InnerPages'
import { setIncluded } from './enquiry'
import { useMotion, useIllustrations } from './hooks/useMotion'

export default function App({ page }) {
  const home = page.kind === 'home'
  const main = useRef(null)
  const { still, toggle } = useMotion()
  const [serviceIds, setServiceIds] = useState(
    page.id ? [page.id] : page.kind === 'tool' ? ['web'] : [],
  )
  const [questions, setQuestions] = useState([])
  const [brief, setBrief] = useState('')
  useIllustrations(main, still)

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
      <Header home={home} />
      <main id="main" ref={main}>
        {home && (
          <>
            <Hero />
            <Services onEnquire={selectService} />
            <Clients still={still} />
            <About />
            <Faq onAsk={(q) => updateQuestion(q, true)} />
          </>
        )}
        {page.kind === 'service' && <ServicePage page={page} onEnquire={selectService} />}
        {page.kind === 'tool' && (
          <BriefPage
            page={page}
            attached={!!brief}
            onEdit={setBrief}
            onAttach={(draft) => {
              selectService('web', true)
              setBrief(draft)
            }}
          />
        )}
        {page.kind === 'missing' && <MissingPage />}
        <Contact
          serviceIds={serviceIds}
          onServiceChange={selectService}
          questions={questions}
          brief={brief}
          onRemoveBrief={() => setBrief('')}
          onRemoveQuestion={(q) => updateQuestion(q, false)}
        />
      </main>
      <Footer home={home} still={still} onToggle={toggle} />
    </>
  )
}

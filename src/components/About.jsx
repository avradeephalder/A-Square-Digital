import kolkata from '../assets/kolkata.webp'
export default function About() {
  return (
    <section id="about" aria-labelledby="story">
      <div className="block wrap about-main">
        <div className="city-art rise" aria-hidden="true">
          <div className="city-sun"></div>
          <div className="city-dots"></div>
          <svg className="city-bling">
            <use href="#four" />
          </svg>
          <svg className="city-bling small">
            <use href="#four" />
          </svg>
          <img src={kolkata} width="1448" height="1086" alt="" loading="lazy" draggable={false} />
          <svg className="city-glint">
            <use href="#four" />
          </svg>
        </div>
        <div className="about-us rise">
          <p className="eyebrow">
            <svg aria-hidden="true">
              <use href="#burst" />
            </svg>{' '}
            About A² Digital
          </p>
          <h2 id="story">
            Rooted in <em>Kolkata.</em>
          </h2>
          <p>
            A bride finds a salon on Google Maps, saves a look on Instagram and books a trial
            through its website. The salon team needs to know who’s coming in and when.
          </p>
          <p>
            We visit clients around Kolkata and work remotely with businesses across India. We help
            salons, fitness studios and interior designers reach customers and build tools their
            teams use every day.
          </p>
          <a className="ink-link" href="#contact">
            Tell us about your business
          </a>
        </div>
      </div>
    </section>
  )
}

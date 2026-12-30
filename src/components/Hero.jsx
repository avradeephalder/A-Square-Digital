import { Fragment } from 'react'
import marble from '../assets/marble.webp'
import { Icon } from './Graphics'

const topics = [
  ['Social media', 'flower'],
  ['Google Business Profile', 'globe'],
  ['Websites', 'burst'],
  ['Apps', 'four'],
  ['Custom software', 'flower'],
]

function Unit() {
  return (
    <span className="unit">
      {[...topics, ...topics].map(([text, shape], index) => (
        <Fragment key={index}>
          <span>{text}</span>
          <Icon name={shape} />
        </Fragment>
      ))}
    </span>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="headline">
      <div className="wrap hero-inner">
        <div className="intro">
          <p className="eyebrow entrance">
            <svg className="rotate" aria-hidden="true">
              <use href="#burst" />
            </svg>{' '}
            Creative digital agency
          </p>
          <h1 id="headline" className="entrance">
            <span>You imagine,</span>{' '}
            <span>
              we{' '}
              <em>
                create.
                <svg
                  className="underline"
                  viewBox="0 0 320 34"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M5 27C73 7 195 -1 309 8Q248 8 105 29" />
                </svg>
              </em>
            </span>
          </h1>
          <p className="lead entrance">
            Based in Kolkata, serving businesses across India. We build websites, apps and custom
            software, and manage social media and Google Business Profiles.
          </p>
          <div className="actions entrance">
            <a className="btn" href="#contact">
              Start a project
            </a>
            <a className="explore" href="#services">
              <svg aria-hidden="true">
                <use href="#mouse" />
              </svg>
              Explore services
            </a>
          </div>
        </div>
        <div
          className="poster"
          role="img"
          aria-label="A marble bust wearing electric-blue shades, framed by stars and a violet orbit"
        >
          <div className="poster-in" aria-hidden="true">
            <div className="halo"></div>
            <div className="halftone"></div>
            <div className="disc"></div>
            <div className="ellipse back">
              <svg viewBox="0 0 640 640">
                <ellipse cx="320" cy="338" rx="337" ry="91" transform="rotate(-23 320 338)" />
              </svg>
            </div>
            <div className="statue">
              <img
                src={marble}
                width="1122"
                height="1402"
                fetchPriority="high"
                draggable={false}
                alt=""
              />
              <div className="glass-glint">
                <svg>
                  <use href="#four" />
                </svg>
              </div>
            </div>
            <div className="ellipse front">
              <svg viewBox="0 0 640 640">
                <g transform="rotate(-23 320 338)">
                  <path d="M-17 338A337 91 0 0 0 657 338" />
                  <circle cx="569" cy="399.3" r="4.4" fill="#fff" />
                </g>
              </svg>
            </div>
            <div className="sparks">
              <svg className="spark s1">
                <use href="#four" />
              </svg>
              <svg className="spark s2">
                <use href="#four" />
              </svg>
              <svg className="spark s3">
                <use href="#four" />
              </svg>
              <svg className="spark s4">
                <use href="#four" />
              </svg>
              <svg className="ticks" fill="none" viewBox="0 0 94 96">
                <path d="M21 5Q28 15 36 45M5 54Q16 55 29 65M80 16Q68 29 63 42" />
              </svg>
            </div>
            <div className="sticker">
              <svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <path
                    id="round-type"
                    d="M70,70 m-48.2,0 a48.2,48.2 0 1,1 96.4,0 a48.2,48.2 0 1,1 -96.4,0"
                  />
                </defs>
                <circle cx="70" cy="70" r="69" fill="currentColor" />
                <g className="seal-ring">
                  <text fill="#0d0c12">
                    <textPath href="#round-type" textLength="302">
                      A² DIGITAL ✦ KOLKATA, INDIA ✦{' '}
                    </textPath>
                  </text>
                </g>
                <g transform="rotate(22 70 70)" color="#100f17">
                  <use href="#globe" x="31" y="31" width="78" height="78" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="band" aria-hidden="true">
        <div className="ribbon">
          <div className="ticker">
            <Unit />
            <Unit />
          </div>
        </div>
      </div>
    </section>
  )
}

import logo from '../assets/a2-digital.webp'
export function Icon({ name, className, ...props }) {
  return (
    <svg aria-hidden="true" className={className} {...props}>
      <use href={'#' + name} />
    </svg>
  )
}

export function Wordmark({ full = false, home = true }) {
  return (
    <a
      className={full ? 'wordmark full' : 'wordmark'}
      href={home ? '#home' : '/'}
      aria-label="A² Digital home"
    >
      <img
        src={logo}
        width="1254"
        height="1254"
        alt={full ? 'A² Digital. You imagine, we create.' : 'A² Digital'}
      />
    </a>
  )
}

export function Label({ children }) {
  return (
    <p className="eyebrow">
      <Icon name="burst" />
      {children}
    </p>
  )
}

export function ArtworkSymbols() {
  return (
    <svg className="sprites" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <symbol id="chat" viewBox="0 0 24 24">
          <path
            d="M21.4 11.6c0 5.1-4.3 9.1-9.5 9.1a10 10 0 0 1-4.2-.9L2 21.5l1.55-5.1a8.5 8.5 0 0 1-1.3-4.8c0-5.05 4.25-9.05 9.65-9.05s9.5 4 9.5 9.05Z"
            fill="none"
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="1.75"
          />
          <g fill="currentColor">
            <circle cx="8" cy="11.7" r="1.02" />
            <circle cx="12" cy="11.7" r="1.02" />
            <circle cx="16" cy="11.7" r="1.02" />
          </g>
        </symbol>
        <symbol id="wa" viewBox="0 0 24 24">
          <path
            d="M20.8 11.9a9 9 0 0 1-13.4 7.8L2 21.3l1.65-5.15A9 9 0 1 1 20.8 11.9Z"
            strokeWidth="1.8"
            strokeLinejoin="round"
            fill="none"
            stroke="currentColor"
          />
          <path
            d="M8.3 6.95c.33.01.69-.08.9.45l.96 2.3c.1.32.04.44-.12.65l-.68.86c-.13.16-.13.33.03.57.89 1.54 1.72 2.11 3.22 2.86.24.11.37.09.53-.07l.98-1.23c.16-.19.31-.24.56-.12l2.26 1.08c.3.13.4.22.39.5-.03.88-.31 1.45-.98 1.88-.77.49-1.6.63-2.49.39-3.03-.8-5.1-2.5-6.7-5-.83-1.29-1.09-2.78-.4-3.98.34-.6.84-1.15 1.54-1.14Z"
            fill="currentColor"
          />
        </symbol>
        <symbol id="burst" viewBox="0 0 40 40">
          <g stroke="currentColor" strokeWidth="4.75">
            <path d="M20 0v40M0 20h40" />
            <path d="M20 0v40M0 20h40" transform="rotate(30 20 20)" />
            <path d="M20 0v40M0 20h40" transform="rotate(60 20 20)" />
          </g>
        </symbol>
        <symbol id="flower" viewBox="0 0 40 40">
          <g fill="currentColor">
            <ellipse cx="20" cy="20" rx="5.7" ry="20" />
            <ellipse cx="20" cy="20" rx="5.7" ry="20" transform="rotate(45 20 20)" />
            <ellipse cx="20" cy="20" rx="5.7" ry="20" transform="rotate(90 20 20)" />
            <ellipse cx="20" cy="20" rx="5.7" ry="20" transform="rotate(135 20 20)" />
          </g>
        </symbol>
        <symbol id="four" viewBox="0 0 100 100">
          <path
            fill="currentColor"
            d="M50 0C55 38 62 45 100 50 62 55 55 62 50 100 45 62 38 55 0 50 38 45 45 38 50 0Z"
          />
        </symbol>
        <symbol id="globe" viewBox="0 0 100 100">
          <g stroke="currentColor" fill="none" strokeWidth="4.5">
            <circle cx="50" cy="50" r="46" />
            <ellipse cx="50" cy="50" rx="23.5" ry="46" />
            <path d="M4 50H96M50 4V96M10 27H90M10 73H90" />
          </g>
        </symbol>
        <symbol id="mouse" viewBox="0 0 22 30">
          <rect
            x="2.3"
            y="1.5"
            width="17.4"
            height="26.5"
            rx="8.7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M11 7v6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </symbol>
        <symbol id="chevron" viewBox="0 0 24 24">
          <path
            d="m9.5 5.25 6.6 6.75-6.6 6.75"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </symbol>
        <symbol id="social" viewBox="0 0 110 96">
          <g stroke="currentColor" fill="none" strokeLinejoin="round" strokeWidth="4.6">
            <path d="M29 14h52q16 0 16 16v25q0 15-16 15H64L49 84V70H29q-16 0-16-15V30q0-16 16-16Z" />
            <path
              fill="currentColor"
              strokeWidth="1"
              d="M55 33c-10-12-26 1-16 13l16 14 16-14c11-12-5-25-16-13Z"
            />
          </g>
        </symbol>
        <symbol id="maps" viewBox="0 0 110 96">
          <g fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinejoin="round">
            <path d="M55 75S27 49 27 33a28 28 0 0 1 56 0c0 16-28 42-28 42Z" />
            <circle cx="55" cy="33" r="10" />
            <path d="M33 65c-31 6-17 23 22 23s54-17 22-23" />
          </g>
        </symbol>
        <symbol id="web" viewBox="0 0 110 96">
          <use href="#globe" x="13" y="6" width="84" height="84" transform="rotate(-22 55 48)" />
        </symbol>
        <symbol id="app" viewBox="0 0 110 96">
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="4.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <rect x="30" y="6" width="51" height="84" rx="10" />
            <path d="M49 14h13M49 81h13" />
            <use href="#four" x="39" y="30" width="33" height="33" stroke="none" />
          </g>
        </symbol>
        <symbol id="software" viewBox="0 0 110 96">
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="4.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <rect x="9" y="14" width="92" height="68" rx="8" />
            <path d="M10 30H100M41 45 29 56 41 67M69 45 81 56 69 67M60 42 50 70M20 22h1m7 0h1" />
          </g>
        </symbol>
      </defs>
    </svg>
  )
}

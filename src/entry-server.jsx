import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import logo from './assets/a2-digital.webp'

export { logo }
export function render(page) {
  return renderToString(
    <StrictMode>
      <App page={page} />
    </StrictMode>,
  )
}

import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { resolvePage } from './pages.js'
import './style.css'
import './pages.css'

const root = document.getElementById('root')
const page = resolvePage(window.location.pathname)
const tree = (
  <StrictMode>
    <App page={page} />
  </StrictMode>
)
if (root.hasChildNodes()) hydrateRoot(root, tree)
else {
  document.title = page.title
  createRoot(root).render(tree)
}

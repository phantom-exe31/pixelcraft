import { createRoot } from 'react-dom/client'
import './styles.css'
import Site from './Site.jsx'
import restaurant from './data/restaurant.js'
import salon from './data/salon.js'
import construction from './data/construction.js'

const sites = { restaurant, salon, construction }
const root = document.getElementById('root')
const c = sites[root.dataset.site]
const t = c.theme
const s = document.documentElement.style
s.setProperty('--bg', t.bg); s.setProperty('--surface', t.surface); s.setProperty('--text', t.text)
s.setProperty('--muted', t.muted); s.setProperty('--accent', t.accent); s.setProperty('--hf', t.hf)

createRoot(root).render(<Site c={c} />)

import { createRoot } from 'react-dom/client'
import App from './App'
import { aliases, pages, normalisePath } from './data/routes'

const path = normalisePath(window.location.pathname)
if (aliases[path]) {
  window.location.replace(aliases[path])
} else {
  document.title = (pages[path]?.[0] ?? 'Page not found') + ' | Shiva Prakash'
  createRoot(document.getElementById('root')).render(<App path={path}/>)
}

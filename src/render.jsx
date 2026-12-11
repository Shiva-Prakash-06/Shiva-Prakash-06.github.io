import { renderToStaticMarkup } from 'react-dom/server'
import App from './App'

export function render(path) {
  return renderToStaticMarkup(<App path={path}/>)
}

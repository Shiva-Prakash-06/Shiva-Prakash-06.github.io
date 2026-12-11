import { useEffect } from 'react'
import { observeReveals } from './reveals'
import { contact, studies, studyPath } from './data/portfolio'
import { SelectedWork, CaseStudy, MoreWork } from './components/Work'
import { About, Experience, Leadership } from './components/Profile'

function Mark() {
  return <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" fill="none"><rect x="1" y="1" width="30" height="30" rx="2" stroke="currentColor"/><path d="M6 23l7-8 4 3 9-11M19 7h7v7" stroke="currentColor" strokeWidth="2"/></svg>
}

function ResumeLink({ hero = false }) {
  return <a href="/resume.pdf" target="_blank" rel="noopener noreferrer"
    className={hero ? 'button secondary' : undefined}
    aria-label="Résumé PDF (opens in a new tab)" title="Open résumé PDF in a new tab">
    {hero ? 'Résumé PDF' : 'Résumé'} <span aria-hidden="true">↗</span>
  </a>
}

function Header({path}) {
  return <header className="mast"><div className="wrap mast-inner">
    <a className="wordmark" href="/" aria-label="Shiva Prakash home"><Mark/>Shiva Prakash</a>
    <nav aria-label="Main navigation">{[['Work','/projects/'],['Experience','/experience/'],['About','/about/']].map(([name,href]) =>
      <a href={href} key={name} aria-current={path === href ? 'page' : (href === '/projects/' && path.startsWith(href) ? 'location' : undefined)}>{name}</a>)}<ResumeLink/></nav>
  </div></header>
}

function ContactLinks() {
  return <div className="contact-links"><a href={'mailto:' + contact.email}>{contact.email} <span aria-hidden="true">↗</span></a><a href={contact.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a></div>
}

function Home() {
  return <><section className="hero"><div className="wrap hero-inner"><div className="hero-copy">
    <div className="eyebrow hero-kicker"><span/>Bengaluru, India</div>
    <h1>Business &amp; Financial <em><span>Analytics</span></em></h1><p>I build financial models, dashboards, and workflow tools that help teams make decisions and run operations.</p>
    <div className="actions"><a className="button primary" href="#selected-work">View selected work <span aria-hidden="true">↓</span></a><ResumeLink hero/></div>
  </div><figure className="portrait"><div className="portrait-frame"><img src="/work/portrait.webp" alt="Shiva Prakash" width="640" height="640" fetchPriority="high"/></div>
  </figure></div></section>
  <SelectedWork/><div className="wrap"><a className="text-link all-work" href="/projects/#more">More projects &amp; research <span aria-hidden="true">→</span></a><Leadership/></div></>
}

export default function App({path}) {
  useEffect(observeReveals, [])
  const study = studies.find(s => studyPath(s) === path)
  let body
  if (study) body = <CaseStudy study={study}/>
  else if (path === '/') body = <Home/>
  else if (path === '/projects/') body = <><SelectedWork index/><div id="more"><MoreWork/></div></>
  else if (path === '/about/') body = <About/>
  else if (path === '/experience/') body = <Experience/>
  else if (path === '/contact/') body = <section className="wrap page-lead"><h1>Get in touch</h1><p>For research, analytics roles or questions about my work, reach me by email or LinkedIn.</p><ContactLinks/></section>
  else body = <section className="wrap page-lead"><div className="eyebrow">404</div><h1>Page not found</h1><p>This address doesn’t lead to a portfolio page.</p><a className="text-link" href="/projects/">Browse selected work →</a></section>
  return <><a className="skip" href="#main">Skip to content</a><Header path={path}/><main id="main" tabIndex="-1">{body}</main>
    <footer><div className="wrap foot-inner"><div><span className="footer-name">Shiva Prakash</span><p>Business &amp; Financial Analytics</p></div><ContactLinks/></div></footer></>
}

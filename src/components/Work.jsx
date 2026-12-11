import { studies, moreProjects, studyPath } from '../data/portfolio'
import StudyVisual, { FinancialDetails } from './StudyVisual'

export function SelectedWork({index = false}) {
  const Heading = index ? 'h1' : 'h2'
  const Title = index ? 'h2' : 'h3'
  return <section className="work wrap" id="selected-work" aria-labelledby="work-heading">
    <div className="section-head"><Heading id="work-heading">Selected work</Heading><span className="rule"/></div>
    <div className="cases">{studies.map(study => <article className="case-row" data-study={study.slug} key={study.slug}>
      <StudyVisual slug={study.slug}/>
      <div className="case-copy"><div className="eyebrow">{study.category}</div><p className="client">{study.client}</p><Title>{study.title}</Title><p>{study.summary}</p>
      <a className="text-link" href={studyPath(study)} aria-label={'Read case study: ' + study.client}>Read case study <span aria-hidden="true">↗</span></a></div>
    </article>)}</div>
  </section>
}

export function MoreWork() {
  return <div className="wrap"><section className="band"><h2>More projects</h2><div className="more-grid">{moreProjects.map(p => <article key={p.title}>
    <img src={'/work/' + p.image + '.webp'} width="640" height="351" loading="lazy" alt={p.title + ' application interface'}/>
    <h3>{p.title}</h3><p>{p.text}</p>
  </article>)}</div></section>
  <section className="band two-col"><h2>In progress</h2><div><h3>Krish AI</h3><p>Which responsibilities and skills does an early-stage AI services firm need as it grows? For my Business Data Management capstone, I’m comparing a founder interview with workplace observation, ranking competencies and analysing aggregate sales and operating data.</p></div></section></div>
}

export function CaseStudy({study}) {
  const next = studies[(studies.indexOf(study) + 1) % studies.length]
  return <article className="wrap case-page" data-study={study.slug}><a className="text-link" href="/projects/">← All work</a>
    <header className="page-lead"><div className="eyebrow">{study.client} · {study.category}</div><h1>{study.title}</h1><p>{study.summary}</p></header>
    <figure><StudyVisual slug={study.slug}/><figcaption>{{
      thinkar: 'The original dashboard compared six district indicators alongside the distribution of CSR spending by sector. This excerpt shows the indicator comparison.',
      ensembl: 'Modelled annual revenue and EBITDA from the Ensembl business plan. One lakh equals ₹1,00,000.',
      'doc-blossoms': 'The public festival homepage gave students one starting point for event information and registration.',
    }[study.slug]}</figcaption></figure>
    <div className="article-grid"><aside><div className="eyebrow">Methods</div><p>{study.tools}</p></aside><div>
    {['Business question', 'My role', 'Decisions', 'Result'].map((heading, i) => <section className="detail-block" key={heading}><h2>{heading}</h2><p>{[study.question, study.role, study.decisions, study.result][i]}</p></section>)}
    {study.slug === 'ensembl' && <FinancialDetails/>}
    {study.slug === 'doc-blossoms' && <section className="detail-block"><h2>The student workflow</h2><ol className="workflow"><li>Browse the 31 events and choose which to enter.</li><li>Register for each event and check its schedule.</li><li>Follow event notices and look up the winners.</li></ol></section>}
    <a className="text-link" href={studyPath(next)}>Next case study · {next.client} <span aria-hidden="true">→</span></a></div></div>
  </article>
}

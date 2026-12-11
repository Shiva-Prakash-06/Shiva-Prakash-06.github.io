const websites = [
  { name: 'Bidwave', url: 'https://bidwave26.vercel.app/', description: 'IPL auction competition', image: 'bidwave', alt: 'Black and gold Bidwave landing page for the IPL auction' },
  { name: 'CUCA', url: 'https://cuca-plum.vercel.app/', description: 'Commerce association website', image: 'cuca', alt: 'CUCA homepage with an oversized typographic headline and red accents' },
]

function WebsiteShowcase() {
  return (
    <section className="doc-websites" aria-labelledby="wing-heading">
      <div className="wing-summary">
        <h3 id="wing-heading">What the wings delivered</h3>
        <p>The AI &amp; DevOps wing completed seven websites, including Blossoms, Bidwave and CUCA.</p>
        <p>The other four were the <a href="https://docathon-website.vercel.app/gallery">DOCathon sports site</a>, <a href="https://u2u-black.vercel.app/">Elevate (U2U)</a> for workshop registration, the <a href="https://ccc-site-sigma.vercel.app/">CCC member portal</a>, and Kala.</p>
        <p>The Business Analysts wing completed one consulting project. Design &amp; Promotions published three Instagram posts.</p>
      </div>
      <div className="site-pair">
        {websites.map(site => (
          <a className="site-preview" key={site.name} href={site.url}>
            <span className="preview-frame"><img src={'/work/doc-analytica/' + site.image + '.webp'} loading="lazy" width="800" height="500" alt={site.alt}/></span>
            <span className="preview-caption"><strong>{site.name}</strong><span aria-hidden="true">↗</span></span>
            <span className="preview-description">{site.description}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

export default function DocAnalytica() {
  return (
    <section className="band doc-section" id="doc-analytica" aria-labelledby="doc-heading">
      <div className="doc-feature">
        <div className="doc-intro">
          <p className="eyebrow">Student leadership · CHRIST University</p>
          <h2 id="doc-heading">DOC Analytica</h2>
          <p className="role-line">Director of Business Analysts to Core Member</p>
          <p>As director, I assigned projects and reviewed the work of ten analysts. As one of three Core Members, I help decide which projects the society takes on and how we run our events.</p>
        </div>
        <a className="site-preview featured-site" href="https://doc-blossoms-2026.vercel.app/">
          <span className="preview-frame"><img src="/work/doc-analytica/blossoms.webp" width="1200" height="750" alt="Purple comic-book cover and illustrated festival guide on the Blossoms homepage"/></span>
          <span className="preview-caption"><strong>Blossoms 2026–27</strong><span aria-hidden="true">Visit site ↗</span></span>
          <span className="preview-description">The AI &amp; DevOps wing’s comic-book interface for events, scores and festival notices.</span>
        </a>
      </div>

      <section className="doc-events" aria-labelledby="event-heading">
        <h3 id="event-heading">Completed events</h3>
        <div className="event-columns">
          <article className="acumen-story">
            <p className="eyebrow">7–8 December 2026</p>
            <h4>Acumen</h4>
            <p>I co-led planning and delivery of our flagship analytics fest. We received 52 registrations across two universities, twice the previous year’s total.</p>
            <p>Across five rounds, teams could use AI. In the economy simulation, they ran businesses and negotiated with each other, so their decisions changed the conditions for every other team.</p>
            <a className="text-link" href="https://lnkd.in/p/dgNNPcwP">Read my event recap <span aria-hidden="true">↗</span></a>
          </article>
          <div className="event-notes">
            <article><h4>Intellect</h4><p>I moderated a panel on AI and business decision-making for 400+ attendees. Our Corporate Relations wing brought together four senior industry guests.</p></article>
            <article><h4>Genesis</h4><p>Our induction bootcamp introduced 86 first-year students to analytics and AI. A consulting case competition gave them a chance to apply what they had learned that day.</p></article>
          </div>
        </div>
      </section>

      <WebsiteShowcase/>
      <div className="doc-outlook">
        <section><h3>In development</h3><p>The team is building the Christ University Interactive Map and the DOC ERP Portal.</p></section>
        <section><h3>Upcoming event</h3><p>The AI Ideathon, our CSR initiative, is planned for the last week of January 2027. Students will pitch AI ideas for social challenges.</p></section>
      </div>
    </section>
  )
}

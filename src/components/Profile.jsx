import DocAnalytica from './DocAnalytica'

function Immersion() {
  return <div className="record"><div className="eyebrow">International Christite Community</div><h3>International Immersion Head</h3><p>I coordinate incoming immersion and exchange programmes, bringing campus teams together around visiting students’ schedules and activities.</p></div>
}

export function Leadership() {
  return <section className="band two-col" id="leadership"><h2>Leadership</h2><div>
    <div className="record"><div className="eyebrow">DOC Analytica</div><h3>Director of Business Analysts to Core Member</h3><p>I led a ten-member analyst team, assigned projects and reviewed the work. As a Core Member, I help set the society’s project and event priorities.</p>
    <p>I co-led Acumen 2026 and moderated the Intellect panel for 400+ attendees.</p>
    <a className="text-link" href="/experience/#doc-analytica">Explore my DOC Analytica work <span aria-hidden="true">→</span></a></div>
    <Immersion/>
  </div></section>
}

export function Experience() {
  return <div className="wrap experience-page"><header className="page-lead section-intro"><h1>Experience</h1>
    <p>I lead student analytics projects at CHRIST and have worked in CSR research and business development.</p>
    <nav className="section-links" aria-label="Experience sections"><a href="#doc-analytica">DOC Analytica ↓</a><a href="#internships">Internships ↓</a><a href="#other-roles">Other roles ↓</a></nav>
    </header><DocAnalytica/>
    <section className="band two-col" id="internships"><h2>Internships</h2><div>
      <div className="record"><div className="eyebrow">Apr–May 2026 · Thinkar Foundation</div><h3>Business Analyst Intern</h3><p>I delivered five dashboards, three executive reports and an OKR tracking prototype. Together they helped leadership connect CSR funding patterns with district needs and plan how NGOs could track outcomes.</p><a className="text-link" href="/projects/thinkar/">Read the Thinkar case study ↗</a></div>
      <div className="record"><div className="eyebrow">Jan–Feb 2026 · Suvidha Foundation (Suvidha Mahila Mandal)</div><h3>Business Development Associate Intern</h3><p>I contacted colleges about social internships by phone and email. The campaign involved about 150 calls, 3,000 emails, outreach to 12 colleges and approximately 750 leads.</p></div>
    </div></section>
    <section className="band two-col" id="other-roles"><h2>Other roles</h2><div><Immersion/><div className="record"><h3>Indian Music Experience Museum</h3><p>As a volunteer tour guide, I introduced visitors to the exhibits and adapted the tour to their interests and questions.</p></div></div></section>
  </div>
}

export function About() {
  return <div className="wrap about-page"><header className="page-lead section-intro"><div className="eyebrow">Shiva Prakash · Bengaluru, India</div><h1>About me</h1><p>I’m studying applied finance and analytics. I’m interested in financial research, business intelligence and the practical question of how teams put an analysis to work.</p></header>
    <section className="band two-col" id="education"><h2>Education</h2><div>
      <div className="record"><div className="eyebrow">CHRIST (Deemed to be University)</div><h3>B.Com in Applied Finance &amp; Analytics</h3><p>Expected 2027 · Bengaluru</p></div>
      <div className="record"><div className="eyebrow">IIT Madras Online</div><h3>Programming &amp; Data Science</h3><p>Foundation Level and Diploma in Programming completed. Diploma in Data Science in progress. I plan to exit the programme at the diploma level.</p></div></div></section>
    <section className="band two-col" id="skills"><h2>Skills in practice</h2><div className="evidence-links">
      <a href="/projects/thinkar/"><strong>Power BI</strong><span>Comparing district needs and CSR allocations ↗</span></a>
      <a href="/projects/ensembl/"><strong>Excel</strong><span>Modelling revenue, expenses and EBITDA ↗</span></a>
      <a href="/projects/doc-blossoms/"><strong>Workflow design</strong><span>Connecting event discovery to registration ↗</span></a>
    </div></section>
    <section className="band two-col" id="credentials"><h2>Credentials</h2><div>
      <div className="record"><div className="eyebrow">Google · July 23, 2026</div><h3>Google Business Intelligence Professional Certificate</h3><a className="text-link" href="https://www.coursera.org/verify/professional-cert/KMKDM8KOOBUI">Verify on Coursera ↗</a></div>
      <div className="record"><div className="eyebrow">Tata Group · Forage</div><h3>Data Analytics Job Simulation</h3><p>I used exploratory analysis and predictive modelling to investigate delinquency risk.</p></div>
    </div></section><section className="band two-col" id="interests"><h2>Outside work</h2><p>Basketball, reading and volunteering as a museum tour guide are some of my interests beyond analytics.</p></section>
  </div>
}

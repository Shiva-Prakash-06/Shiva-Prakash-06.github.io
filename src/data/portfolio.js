export const contact = {
  email: 'p.shivaraman@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shiva-prakash-9b8b10315',
}

export const studies = [
  {
    slug: 'thinkar', client: 'Thinkar Foundation', category: 'Business intelligence',
    title: 'Using CSR data to identify underserved districts',
    summary: 'Five dashboards and three executive reports helped leadership compare where corporate social responsibility funding went with where communities needed support.',
    question: 'Which districts warranted a closer look when funding patterns and indicators of local need pointed in different directions?',
    role: 'As a Business Analyst Intern from April to May 2026, I analysed CSR allocations, developed the dashboards and reports, and prototyped a way for NGOs to track outcomes against objectives.',
    decisions: 'I compared sector spending with district-level indicators across six areas, including health, education and livelihoods. A district could attract substantial funding in one sector while another need received little attention. Keeping both views visible gave leadership a reason to investigate those gaps.',
    result: 'Leadership could compare districts, identify potential intervention priorities and discuss which local partners to approach. The OKR prototype carried the question forward: once an intervention receives funding, what outcome should the NGO track?',
    tools: 'Power BI · District analysis · Executive reporting',
  },
  {
    slug: 'ensembl', client: 'Ensembl', category: 'Financial modelling',
    title: 'Modelling a marketplace’s path to profitability',
    summary: 'A three-year Excel model for a musician–venue marketplace put a number on its margin for error: modelled year-three EBITDA was ₹21,735.',
    question: 'Could commissions on live bookings and recurring subscriptions cover the cost of running a marketplace for musicians and venues?',
    role: 'I developed the business model, cost structure and financial projections as part of a team entrepreneurship project. I used market research and lean validation to frame the assumptions.',
    decisions: 'I separated booking commissions from musician plans, venue subscriptions and sponsorships. That made it possible to see how repeat bookings and venue retention would affect revenue as the team took on staffing, technology and marketing costs.',
    result: 'In the base case, revenue grows faster than operating expenses and EBITDA turns positive in year three. Booking commissions provide ₹3,36,000 of that year’s revenue. A modest shortfall in that one line would put the business back below operating break-even.',
    tools: 'Excel · Scenario analysis · Unit economics',
  },
  {
    slug: 'doc-blossoms', client: 'DOC Blossoms', category: 'Event operations',
    title: 'Running event operations at scale',
    summary: 'One festival platform supported 2,512 students and 3,074 registrations across 31 events. I built the public event site and helped restore service during the festival.',
    question: 'How could students find the right event, register and follow a changing schedule while organisers ran a multi-event festival?',
    role: 'I built the event website and supported it during the festival. As Social Media Head, I also coordinated student communications with the design and operations teams.',
    decisions: 'I brought event discovery, registration, schedules, notices and winners into one site. Students could follow several events, so we tracked students and registrations separately.',
    result: 'The platform supported 3,074 event registrations from 2,512 students. During the live event, I helped resolve a critical system failure within 30 minutes.',
    tools: 'Workflow design · Web development · Live operations',
  },
]

export const financials = [
  { period: 'Year 1', revenue: 231000, ebitda: -300550 },
  { period: 'Year 2', revenue: 391500, ebitda: -227160 },
  { period: 'Year 3', revenue: 765750, ebitda: 21735 },
]

export const moreProjects = [
  { title: 'DOCathon', image: 'docathon', text: 'I built scheduling, scoring and tournament progression for 32 classes and approximately 500 matches.' },
  { title: 'Vehicle Parking App', image: 'parking', text: 'A Flask and SQLite application that connects driver bookings with an administrator’s view of parking availability.' },
  { title: 'Hospital Management System', image: 'hospital', text: 'Role-specific scheduling and dashboards for patients, doctors and administrators.' },
]

export const studyPath = study => '/projects/' + study.slug + '/'

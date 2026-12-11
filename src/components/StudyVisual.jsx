import { financials } from '../data/portfolio'

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

function FinancialChart() {
  const y = value => 14 + (800000 - value) / 800000 * 112
  const baseline = y(0)
  return <div className="chart-sheet">
    <div className="figure-title">Revenue &amp; EBITDA</div>
    <div className="figure-note">Three-year model · ₹ lakh</div>
    <svg viewBox="0 0 360 205" role="img" aria-label="Modelled revenue rises from 2.31 to 7.66 lakh rupees. EBITDA moves from a loss of 3.01 lakh to a profit of 0.22 lakh.">
      {[800000, 400000, 0, -400000].map(tick => <g key={tick}>
        <text x="26" y={y(tick) + 4} textAnchor="end">{tick / 100000}</text>
        <line x1="35" x2="355" y1={y(tick)} y2={y(tick)} stroke={tick === 0 ? '#676d77' : '#d5d8d6'}/>
      </g>)}
      {financials.map(({period, revenue, ebitda}, i) => <g key={period}>
        <rect x={66 + i * 100} y={y(revenue)} width="22" height={baseline - y(revenue)} fill="#173248"/>
        <rect x={91 + i * 100} y={Math.min(baseline, y(ebitda))} width="22" height={Math.abs(baseline - y(ebitda))} fill="#996c20"/>
        <text x={90 + i * 100} y="202" textAnchor="middle">{period}</text>
      </g>)}
    </svg>
    <div className="legend"><span><i className="revenue"/>Revenue</span><span><i className="ebitda"/>EBITDA</span></div>
  </div>
}

export function FinancialDetails() {
  const base = financials[2].ebitda
  const commissionReduction = 336000 * 0.10
  return <section className="detail-block"><h2>What moves the model?</h2>
    <table><caption>Modelled income statement · INR</caption><thead><tr><th scope="col">Period</th><th scope="col">Revenue</th><th scope="col">EBITDA</th></tr></thead>
    <tbody>{financials.map(row => <tr key={row.period}><th scope="row">{row.period}</th><td>{inr.format(row.revenue)}</td><td>{inr.format(row.ebitda)}</td></tr>)}</tbody></table>
    <h3>A 10% commission shortfall</h3><p>Holding subscriptions, sponsorships and all costs fixed, a 10% fall in year-three booking commissions cuts revenue by {inr.format(commissionReduction)}. Modelled EBITDA falls from {inr.format(base)} to {inr.format(base - commissionReduction)}.</p>
  </section>
}

export default function StudyVisual({slug}) {
  if (slug === 'thinkar') return <div className="visual thinkar"><div className="dashboard-sheet">
    <div className="figure-note">Thinkar Foundation</div><div className="figure-title">District needs comparison</div>
    <div className="legend"><span><i className="district-a"/>District A</span><span><i className="district-b"/>District B</span></div>
    <div className="hub-plot" role="img" aria-label="Six district hub scores on a scale from 0 to 90. Health, study and social indicators score highest in both districts. District A leads District B most clearly on the economic indicator.">
      <div className="hub-labels" aria-hidden="true">{['Health', 'Study', 'Food', 'Work', 'Economic', 'Social'].map(hub => <span key={hub}>{hub}</span>)}</div>
      <div className="hub-bars"><img src="/work/thinkar-hubs.webp" width="900" height="341" alt=""/>
        <div className="hub-axis" aria-hidden="true">{[0, 20, 40, 60, 80].map(tick => <span key={tick} style={{left: tick / 90 * 100 + '%'}}>{tick}</span>)}</div>
      </div>
    </div>
    <div className="chart-source">Dashboard excerpt · District names redacted</div>
  </div></div>
  if (slug === 'ensembl') return <div className="visual ensembl"><FinancialChart/></div>
  return <div className="visual blossoms"><img src="/work/blossoms.webp" width="1150" height="632" alt="DOC Blossoms 2026 festival homepage with event registration, schedules, notifications and winners."/></div>
}

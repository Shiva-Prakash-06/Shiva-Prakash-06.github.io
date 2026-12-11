import { studies, studyPath } from './portfolio.js'

export const site = 'https://shiva-prakash-06.github.io'
export const pages = {
  '/': ['Business & Financial Analytics', 'Financial models, dashboards and workflow tools by Shiva Prakash. Explore selected work in finance, business intelligence and event operations.'],
  '/projects/': ['Selected work', 'Case studies, additional projects and ongoing research by Shiva Prakash.'],
  '/experience/': ['Experience', 'Internships in business analytics and development, and leadership at CHRIST.'],
  '/about/': ['About', 'Education, skills and credentials in applied finance, business intelligence and programming.'],
  '/contact/': ['Contact', 'Get in touch with Shiva Prakash by email or LinkedIn.'],
  ...Object.fromEntries(studies.map(s => [studyPath(s), [s.client + ' — ' + s.title, s.summary]])),
}

export const aliases = {
  '/academics/': '/about/#education', '/skills/': '/about/#skills',
  '/interests/': '/about/#interests', '/aspirations/': '/about/',
  '/resume/': '/resume.pdf',
}

export function normalisePath(path) {
  if (path === '/') return path
  return '/' + path.split('/').filter(Boolean).join('/') + '/'
}

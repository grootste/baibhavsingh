import type { Chapter, Credential, GearGroup, Rule } from './types'

/**
 * The career story, chapter by chapter. Companies, titles and dates are exactly
 * as on the resume; the narrative is told without leading on numbers.
 */
export const chapters: Chapter[] = [
  {
    id: 'breaks',
    when: '2021',
    title: 'Learning how software breaks',
    role: 'Software QA Engineer · Payment Technology QA',
    company: 'Cedar Gate Technologies',
    companyUrl: 'https://www.cedargate.com/',
    period: 'Nov 2021 – Jun 2023',
    location: 'Lalitpur, Nepal',
    story:
      'My first trail was testing a healthcare payment platform by hand. Release after release I ran regression, smoke and sanity cycles, tracked down security holes like SQL injection, and wrote the QA guidelines my team came to rely on. I learned that bugs hide where requirements are vague — and that a tester’s best tool is a good question.',
    flag: 'white',
  },
  {
    id: 'automate',
    when: '2023',
    title: 'Teaching the tests to ride themselves',
    role: 'Software QA Automation Engineer · Payment Technology Automation QA',
    company: 'Cedar Gate Technologies',
    companyUrl: 'https://www.cedargate.com/',
    period: 'Jun 2023 – Dec 2025',
    location: 'Lalitpur, Nepal',
    story:
      'Manual cycles couldn’t keep pace, so I turned to automation. I compared frameworks, chose a stack that fit, wired it into CI/CD and built data-driven suites that were easy to extend. Mentoring junior engineers along the way taught me that helping a team automate beats automating alone.',
    flag: 'red',
  },
  {
    id: 'framework',
    when: '2025',
    title: 'Building the framework from a blank page',
    role: 'Senior QA Engineer',
    company: 'Propertystack Software',
    companyUrl: 'https://propertystack.ai/',
    period: 'Nov 2025 – Present',
    location: 'Brisbane, Australia',
    story:
      'Handed a fast-moving product and no framework, I designed one in Playwright and TypeScript — locator strategy, reusable page functions, parallel runs — with AI agents helping plan tests, write scripts and heal broken locators. I also own the riskiest features end to end: payments, trust accounting and an AI assistant.',
    flag: 'green',
  },
  {
    id: 'next',
    when: 'Next',
    title: 'The road ahead',
    role: 'Automation Lead · SDET',
    company: 'Open to Europe & Germany',
    period: '2026 →',
    location: 'Kathmandu, Nepal',
    story:
      'I’m drawn to AI-driven testing and to teams who treat quality as engineering, not inspection. Next stop: leading automation somewhere the trail is new — and the product matters.',
    flag: 'yellow',
  },
]

export const credentials: Credential[] = [
  { title: 'B.Tech, Computer Science & Engineering', detail: 'Vellore Institute of Technology, India · 2017 – 2021' },
  { title: 'APS certificate', detail: 'Credentials evaluated by the German Academic Evaluation Centre · 2026' },
  { title: 'IELTS Academic 7.0', detail: 'English (professional) · Nepali (native) · Hindi (fluent)' },
  { title: 'Vice-President, Professional Communication Club', detail: 'Cedar Gate · Toastmasters sessions & panels · 2023' },
]

/** Skills, framed as gear. No percentages, ever. */
export const gear: GearGroup[] = [
  { group: 'Automation', tone: 'light', items: ['Playwright', 'TypeScript', 'JavaScript', 'E2E automation', 'Framework architecture'] },
  { group: 'Testing', tone: 'light', items: ['Functional', 'Regression', 'Exploratory', 'API testing', 'Test strategy'] },
  { group: 'Tools', tone: 'yellow', items: ['Git', 'GitHub', 'CI/CD', 'Jira', 'Browser DevTools'] },
  { group: 'Terrain I know', tone: 'yellow', items: ['Android testing', 'Healthcare tech', 'SaaS', 'AI-assisted development'] },
  { group: 'Also packed', tone: 'ghost', items: ['Selenium', 'Cypress', 'Katalon Studio', 'REST Assured', 'Postman', 'TestNG', 'Jenkins', 'Java', 'Python', 'SQL'] },
]

export const rules: Rule[] = [
  { title: 'Quality is engineered, not inspected at the end.', body: 'Testability and risk belong in the first conversation about a feature — not the last day before release.' },
  { title: 'Automation should be maintainable and meaningful.', body: 'A suite is a product: clear layers, reusable parts and failures a developer can read at a glance.' },
  { title: 'Coverage follows business risk.', body: 'Money, compliance and core journeys get tested first and hardest.' },
  { title: 'Reliable releases are a team sport.', body: 'Engineering, product and QA share the ride — nobody hands quality over a wall.' },
  { title: 'Fast, trusted feedback builds confidence.', body: 'Flaky tests get fixed, not ignored, so teams can ship without fear.' },
]

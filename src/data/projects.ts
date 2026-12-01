import type { FieldStory } from './types'

/**
 * Stories from the field — real work, told as situation → what I did → where it landed.
 *
 * Editing rules:
 *  - Keep facts verifiable; tell the story, don't lead with numbers.
 *  - No confidential client data, internal URLs or proprietary code.
 *  - `placeholder: true` renders a "next story" card until you fill it in.
 */
export const stories: FieldStory[] = [
  {
    id: 'framework',
    title: 'A framework from a blank page',
    kicker: 'Framework · PropTech',
    context: 'Propertystack',
    period: '2025 – present',
    flag: 'green',
    situation: 'A property-management product shipping faster than manual regression could follow — and no automation framework to lean on.',
    did: 'Designed a layered Playwright + TypeScript framework: a resilient locator strategy, reusable page functions, parallel execution, and AI agents for planning, script generation and self-healing.',
    landed: 'New tests are assembled from shared building blocks instead of written from scratch, and the suite can grow with the product.',
    details: {
      role: 'Sole designer and builder of the framework — architecture, conventions, locator strategy and execution model.',
      approach: [
        'Locators, page functions, fixtures and specs kept in separate, reusable layers.',
        'A step-by-step locator strategy that prefers user-facing selectors and degrades predictably.',
        'A library of reusable page functions so specs compose behaviour instead of repeating it.',
        'AI agents in the workflow for test planning, script generation and healing broken locators.',
        'Parallel execution to keep feedback fast as coverage grows.',
      ],
      challenges: ['Locators that survive UI refactors without hiding real regressions.', 'Keeping AI-generated scripts reviewable and maintainable.'],
      tools: ['Playwright', 'TypeScript', 'AI agents', 'GitHub Actions'],
    },
  },
  {
    id: 'payments',
    title: 'Money that has to move right',
    kicker: 'Payments · two countries',
    context: 'Propertystack',
    period: '2025 – present',
    flag: 'blue',
    situation: 'A new payment provider (Kovena) going live in two countries — every flow touching money, security and country-specific rules.',
    did: 'Mapped each payment journey and tested it twice: through the UI and straight at the API, including workflows that mix payments, emails and business rules.',
    landed: 'The integration shipped with no security vulnerabilities found at release.',
    details: {
      role: 'Owned QA for the integration — strategy, UI and API test design, execution and release input.',
      approach: [
        'Every flow validated from two angles (UI + API) to separate presentation bugs from integration bugs.',
        'Workflows combining payments, notifications and rule combinations checked against requirements.',
        'Security-minded checks on every money-moving path before release.',
      ],
      challenges: ['Country-specific behaviour multiplying the flows to cover.', 'Interactions between payments, emails and business rules.'],
      tools: ['UI testing', 'API testing', 'End-to-end testing'],
    },
  },
  {
    id: 'assistant',
    title: 'Teaching an AI to tell the truth',
    kicker: 'AI · LLM feature',
    context: 'Propertystack',
    period: '2025 – present',
    flag: 'yellow',
    situation: 'A ChatGPT-powered in-app assistant — a feature where “correct” can’t be a fixed string.',
    did: 'Asked it the same things in different tones and moods, then checked each answer against the live data the user was actually looking at.',
    landed: 'Answers are judged on grounding and relevance, not wording — a repeatable way to test a non-deterministic feature.',
    details: {
      role: 'Designed and ran the validation approach for the AI feature.',
      approach: ['Prompts varied across sentiment levels to probe how the assistant treats different users.', 'Every response checked against live application data for accuracy and context.'],
      challenges: ['Defining pass and fail for output that changes run to run.'],
      tools: ['Exploratory testing', 'Functional testing', 'Test design'],
    },
  },
  {
    id: 'trust',
    title: 'Where every cent must reconcile',
    kicker: 'FinTech · reservations',
    context: 'Propertystack',
    period: '2025 – present',
    flag: 'red',
    situation: 'Reservation money flowing through trust accounts, where a wrong disbursement or reversal is a compliance problem.',
    did: 'Built a scenario map of disbursements, reversals and their combinations, and treated reversals as first-class journeys rather than edge cases.',
    landed: 'Accounting defects were caught in testing, before they could reach a ledger.',
    details: {
      role: 'Owned test design and execution for reservation accounting.',
      approach: ['Scenario-based coverage of disbursements, reversals and their combinations.', 'Financial correctness verified against requirements for each scenario.'],
      challenges: ['A large space of reservation and accounting states.'],
      tools: ['Functional testing', 'Regression testing', 'Scenario design'],
    },
  },
  {
    id: 'healthcare',
    title: 'From manual cycles to a team that automates',
    kicker: 'HealthTech · payments',
    context: 'Cedar Gate Technologies',
    period: '2021 – 2025',
    flag: 'green',
    situation: 'A healthcare SaaS payment platform tested mostly by hand, with slow regression before every release.',
    did: 'Evaluated frameworks and picked the stack, built template libraries and data-driven tests, connected them to CI/CD — and mentored junior engineers to automate alongside me.',
    landed: 'Regression moved from manual cycles to automated suites the whole team could extend.',
    details: {
      role: 'Automation engineer and mentor; wrote the onboarding guides new engineers learned from.',
      approach: [
        'Framework evaluation, then the best-fitting stack wired into CI/CD.',
        'Template libraries for reusable scripts.',
        'Data-driven tests (Excel data binding) so new cases are data, not new code.',
        'Mentoring and onboarding guides so the whole team could automate.',
      ],
      challenges: ['A very large inventory of manual test cases to bring under automation.'],
      tools: ['Test automation', 'CI/CD', 'Data-driven testing', 'Jira'],
    },
  },
  {
    id: 'analytics',
    title: 'Analytics & reporting',
    kicker: 'Next story',
    context: 'To be written',
    period: '—',
    flag: 'white',
    situation: '[YOUR STORY — what the reports had to prove.]',
    did: '[How you checked the data.]',
    landed: '[What changed.]',
    placeholder: true,
  },
]

/** Earlier academic work (public repositories). */
export const earlierWork = [
  {
    title: 'Intelligent Healthcare Monitoring System',
    meta: 'VIT final-year project · 2021 · ML, Arduino, IoT, Python',
    description: 'Pulse-oximetry monitoring with supervised ML classifying readings into risk levels — from sensor to inference.',
    href: 'https://github.com/grootste/Intelligent-Healthcare-Monitoring',
  },
  {
    title: 'Smart Stick for the Visually Impaired',
    meta: 'VIT academic project · 2020 · Arduino, C++, GPS/GSM',
    description: 'An assistive navigation stick that detects obstacles and hazards and texts a caregiver the user’s live location.',
    href: 'https://github.com/grootste/Smart-stick',
  },
]

/**
 * Personal profile — the single place to update identity, links and resume.
 * Facts come from Baibhav's resume (Nov 2026 revision).
 */
export const profile = {
  name: 'Baibhav Singh',
  initials: 'BS',
  role: 'QA Automation Engineer',
  location: 'Kathmandu, Nepal',
  availability: 'Open to opportunities in Europe & Germany',
  email: 'singh.baibhav321@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/baibhav-singh-grootste/',
    github: 'https://github.com/grootste',
  },
  /** File lives in /public/resume. Regenerate with `npm run assets`. */
  resumeFile: 'resume/Baibhav-Singh-QA-Automation-Resume.pdf',
} as const

export const resumeUrl = `${import.meta.env.BASE_URL}${profile.resumeFile}`

export type FlagColor = 'blue' | 'white' | 'red' | 'green' | 'yellow'

/** A chapter of the career story (replaces a dated job list). */
export interface Chapter {
  id: string
  when: string
  title: string
  /** Role · company, exactly as on the resume. */
  role: string
  company: string
  companyUrl?: string
  period: string
  location: string
  story: string
  flag: FlagColor
}

export interface Credential {
  title: string
  detail: string
}

/** A project told as a story: situation → what I did → where it landed. */
export interface FieldStory {
  id: string
  title: string
  kicker: string
  context: string
  period: string
  flag: FlagColor
  situation: string
  did: string
  landed: string
  /** Optional deeper detail shown in the "full story" dialog. */
  details?: {
    role: string
    approach: string[]
    challenges: string[]
    tools: string[]
  }
  /** Unfinished story — rendered as a "next story" card. */
  placeholder?: boolean
}

export interface GearGroup {
  group: string
  items: string[]
  tone: 'light' | 'yellow' | 'ghost'
}

export interface Rule {
  title: string
  body: string
}

// Extra fake detail shown in the company profile panel. Keyed by company id from network.ts.
// "1st degree connections" is not stored here: it is read from the company edges in network.ts.

export interface CompanyProfile {
  /** One-line summary, shown under the name: "<kind> @ <place>". */
  summary: string
  /** One entry per open job (matches `openJobs` in network.ts). Empty = not hiring. */
  lookingFor: string[]
  /** Paragraph shown under "About" on the company page. */
  about: string
  tags: string[]
  /** Captions for the three project thumbnails. */
  projects: [string, string, string]
}

export const companyProfiles: Record<string, CompanyProfile> = {
  gigi: {
    summary: '2D animation studio @ Atlanta',
    lookingFor: [],
    about: 'Studio GiGi is a hand-drawn animation studio making short films, music videos and title sequences. We work in small teams, keep our pipelines simple, and care more about a good drawing than a fast render. Our films have played at festivals across North America.',
    tags: ['11-50 employees', 'Animation', 'Entertainment'],
    projects: ['Moth Hours', 'Project name', 'Project name'],
  },
  par: {
    summary: 'Games studio @ Austin',
    lookingFor: [],
    about: 'Pinewood Digital builds cozy, thoughtful games for PC and mobile. Our team of fifty mixes artists, engineers and writers who like making small worlds feel lived in. We publish our own titles and partner with indie developers on theirs.',
    tags: ['51-200 employees', 'Games', 'Technology'],
    projects: ['Leaf Ledger', 'Project name', 'Project name'],
  },
  nw: {
    summary: 'Product design studio @ San Francisco',
    lookingFor: ['Junior product designer', 'UX research intern'],
    about: 'Northwind Labs is a product design studio building tools for independent creators. We partner with early-stage teams to take ideas from sketch to shipped product, and we run an open studio on Fridays where anyone can show work in progress. Our team is spread across San Francisco and Toronto.',
    tags: ['51-200 employees', 'Technology', 'Engineering', 'Product design'],
    projects: ['Baku Baku', 'Project name', 'Project name'],
  },
  bl: {
    summary: 'Consumer app studio @ New York',
    lookingFor: ['UI designer', 'Product designer', 'UX researcher'],
    about: 'Brightloop makes habit and wellness apps used by a few hundred thousand people every week. We’re a team of designers, engineers and coaches who believe small routines add up. We ship often, test with real users, and keep our design team close to the people who use our products.',
    tags: ['11-50 employees', 'Technology', 'Product design'],
    projects: ['Spark Habit', 'Project name', 'Project name'],
  },
}

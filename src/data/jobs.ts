// Fake job listings for the Opportunities screen. `companyId` links to a company on the map
// (network.ts) so its profile page and 1st-degree connections can be shown; other employers
// are just names.

export type JobType = 'Full-time' | 'Part-time' | 'Internship' | 'Contract'
export type WorkMode = 'Remote' | 'Hybrid' | 'On-site'
export type Level = 'Intern' | 'Junior' | 'Mid-level' | 'Senior'

export interface Job {
  id: string
  title: string
  company: string
  companyId?: string
  industry: string
  type: JobType
  mode: WorkMode
  level: Level
  city: string
  country: string
  salary: string
  postedDaysAgo: number
  /** Three paragraphs: about the company/role, what you'll do, what we're looking for. */
  about: [string, string, string]
}

export const jobs: Job[] = [
  {
    id: 'nw-junior-designer',
    title: 'Junior product designer',
    company: 'Northwind Labs',
    companyId: 'nw',
    industry: 'Technology',
    type: 'Full-time',
    mode: 'Hybrid',
    level: 'Junior',
    city: 'Toronto',
    country: 'Canada',
    salary: '$62k – $74k CAD',
    postedDaysAgo: 2,
    about: [
      'Northwind Labs is a small product studio building tools for independent creators. You’ll join the design team to shape onboarding and early-stage features, working with a lead designer and a researcher.',
      'What you’ll do: sketch and prototype flows, run quick tests with users, and hand specs to engineering.',
      'What we’re looking for: a portfolio that shows how you think, curiosity about users, and comfort with motion or interaction work. Animators moving into product design are welcome.',
    ],
  },
  {
    id: 'nw-ux-intern',
    title: 'UX research intern',
    company: 'Northwind Labs',
    companyId: 'nw',
    industry: 'Technology',
    type: 'Internship',
    mode: 'Remote',
    level: 'Intern',
    city: 'Toronto',
    country: 'Canada',
    salary: '$24 / hour CAD',
    postedDaysAgo: 5,
    about: [
      'Northwind Labs is a small product studio building tools for independent creators. This internship sits with our research lead for a four-month term and is paid.',
      'What you’ll do: recruit and interview creators, synthesize notes into themes, and present findings to the design team every other week.',
      'What we’re looking for: a student or recent graduate who writes clearly, asks good follow-up questions, and enjoys turning messy conversations into something a team can act on.',
    ],
  },
  {
    id: 'bl-ui-designer',
    title: 'UI designer',
    company: 'Brightloop',
    companyId: 'bl',
    industry: 'Technology',
    type: 'Full-time',
    mode: 'On-site',
    level: 'Mid-level',
    city: 'New York',
    country: 'United States',
    salary: '$95k – $118k USD',
    postedDaysAgo: 1,
    about: [
      'Brightloop makes habit and wellness apps used by a few hundred thousand people every week. Our design team is eight people and ships something new almost every sprint.',
      'What you’ll do: own the visual design of new features from first sketch to shipped screens, and keep our component library tidy as it grows.',
      'What we’re looking for: strong layout and type skills, a good eye for small details, and experience working closely with engineers in Figma.',
    ],
  },
  {
    id: 'bl-product-designer',
    title: 'Product designer',
    company: 'Brightloop',
    companyId: 'bl',
    industry: 'Technology',
    type: 'Full-time',
    mode: 'Hybrid',
    level: 'Senior',
    city: 'New York',
    country: 'United States',
    salary: '$125k – $150k USD',
    postedDaysAgo: 4,
    about: [
      'Brightloop makes habit and wellness apps used by a few hundred thousand people every week. We’re growing our design team to take on a new coaching product.',
      'What you’ll do: lead design for the coaching product, partner with product and research on what to build next, and mentor two junior designers.',
      'What we’re looking for: six or more years designing shipped consumer products, a track record of clear thinking under ambiguity, and a calm way of giving feedback.',
    ],
  },
  {
    id: 'bl-ux-researcher',
    title: 'UX researcher',
    company: 'Brightloop',
    companyId: 'bl',
    industry: 'Technology',
    type: 'Contract',
    mode: 'Remote',
    level: 'Mid-level',
    city: 'Remote',
    country: 'United States',
    salary: '$70 / hour USD',
    postedDaysAgo: 9,
    about: [
      'Brightloop is looking for a researcher for a six-month contract to study how people stick with habits after the first month.',
      'What you’ll do: plan and run diary studies and interviews, analyze usage data with our data team, and share what you learn in short written reports.',
      'What we’re looking for: mixed-methods experience, comfort working independently, and a habit of turning findings into clear recommendations.',
    ],
  },
  {
    id: 'ft-motion',
    title: 'Motion designer',
    company: 'Fernhill Films',
    industry: 'Entertainment',
    type: 'Full-time',
    mode: 'Hybrid',
    level: 'Mid-level',
    city: 'Vancouver',
    country: 'Canada',
    salary: '$70k – $88k CAD',
    postedDaysAgo: 3,
    about: [
      'Fernhill Films is an independent studio making title sequences, trailers and short films for streaming platforms.',
      'What you’ll do: animate titles and graphics in After Effects, build reusable motion templates, and work with directors to find the right timing for each piece.',
      'What we’re looking for: a reel that shows strong timing and design sense, plus the ability to take notes quickly and deliver on tight schedules.',
    ],
  },
  {
    id: 'cr-game-artist',
    title: '2D game artist',
    company: 'Copper Rabbit Games',
    industry: 'Games',
    type: 'Contract',
    mode: 'Remote',
    level: 'Mid-level',
    city: 'Remote',
    country: 'United Kingdom',
    salary: '£300 – £380 / day',
    postedDaysAgo: 6,
    about: [
      'Copper Rabbit Games is a four-person team finishing a cozy farming game for PC and consoles.',
      'What you’ll do: create character sprites, tilesets and UI art in a hand-painted pixel style, and help the team keep the look consistent.',
      'What we’re looking for: a portfolio of pixel or hand-drawn game art, experience with Aseprite, and a love of small, well-made games.',
    ],
  },
  {
    id: 'pl-brand',
    title: 'Brand designer',
    company: 'Plainspoken',
    industry: 'Marketing',
    type: 'Part-time',
    mode: 'Remote',
    level: 'Junior',
    city: 'Remote',
    country: 'Canada',
    salary: '$32 – $40 / hour CAD',
    postedDaysAgo: 12,
    about: [
      'Plainspoken is a small marketing agency that helps community organizations tell their stories.',
      'What you’ll do: design logos, social graphics and simple brand guides for clients, about twenty hours a week.',
      'What we’re looking for: someone with a flexible schedule, a sense of humour, and a portfolio that shows range across print and digital.',
    ],
  },
  {
    id: 'lm-3d',
    title: '3D animator',
    company: 'Lumen Interactive',
    industry: 'Games',
    type: 'Full-time',
    mode: 'On-site',
    level: 'Senior',
    city: 'Austin',
    country: 'United States',
    salary: '$110k – $135k USD',
    postedDaysAgo: 7,
    about: [
      'Lumen Interactive builds narrative adventure games with a strong focus on character performance.',
      'What you’ll do: animate characters and cameras in Maya, direct motion-capture sessions, and mentor junior animators.',
      'What we’re looking for: five or more years of production animation, a strong sense of acting, and experience shipping a game or film.',
    ],
  },
  {
    id: 'oa-ux-design',
    title: 'UX design intern',
    company: 'Oakline Health',
    industry: 'Health',
    type: 'Internship',
    mode: 'Hybrid',
    level: 'Intern',
    city: 'Toronto',
    country: 'Canada',
    salary: '$26 / hour CAD',
    postedDaysAgo: 14,
    about: [
      'Oakline Health builds scheduling and messaging tools for community clinics.',
      'What you’ll do: redesign parts of the patient booking flow, test prototypes with clinic staff, and present your work to the product team at the end of the term.',
      'What we’re looking for: a design student or career changer with a thoughtful portfolio and an interest in making healthcare simpler to use.',
    ],
  },
]

export const INDUSTRIES = ['Technology', 'Entertainment', 'Games', 'Marketing', 'Health']
export const JOB_TYPES: JobType[] = ['Full-time', 'Part-time', 'Internship', 'Contract']
export const COUNTRIES = ['Canada', 'United States', 'United Kingdom']
export const WORK_MODES: WorkMode[] = ['Remote', 'Hybrid', 'On-site']
export const LEVELS: Level[] = ['Intern', 'Junior', 'Mid-level', 'Senior']

export function postedLabel(days: number) {
  if (days <= 1) return days === 0 ? 'Today' : '1 day ago'
  return `${days} days ago`
}

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

// ---- Projects (the other tab on Opportunities) ----

export type ProjectType = 'Mobile app' | 'Web app' | 'Branding' | 'Animation' | 'Game'
export type Pay = 'Unpaid' | 'Stipend' | 'Paid'

export interface TeamMember {
  name: string
  /** 1 = in your network, 2 = friend of a friend. */
  degree: 1 | 2
}

export interface Project {
  id: string
  title: string
  /** Short name used in sentences, e.g. "Trailhead". */
  short: string
  company: string
  companyId?: string
  /** Short tags under the title, e.g. "Product design". */
  field: string
  industry: string
  type: ProjectType
  pay: Pay
  country: string
  postedDaysAgo: number
  url: string
  team: TeamMember[]
  /** Who you can ask for an intro to the project lead, and the lead. */
  introVia?: string
  lead?: string
  about: [string, string, string]
}

export const projects: Project[] = [
  {
    id: 'trailhead',
    title: 'Trailhead app redesign',
    short: 'Trailhead',
    company: 'Northwind Labs',
    companyId: 'nw',
    field: 'Product design',
    industry: 'Technology',
    type: 'Mobile app',
    pay: 'Unpaid',
    country: 'Canada',
    postedDaysAgo: 2,
    url: 'northwindlabs.com/trailhead',
    team: [
      { name: 'Priya', degree: 1 },
      { name: 'Morgan', degree: 2 },
      { name: 'Hugo', degree: 2 },
    ],
    introVia: 'Priya',
    lead: 'Morgan',
    about: [
      'Trailhead is a mobile app that helps new hikers plan their first trips. We’re redesigning onboarding and need two people for six weeks.',
      'Looking for: a UX researcher to run five user interviews, and a UI designer to turn the findings into screens.',
      'You’ll work with Morgan, the project lead, and Priya from Northwind’s design team. Unpaid, about 5 hours a week, and you’ll finish with a case study for your portfolio.',
    ],
  },
  {
    id: 'onboarding-sprint',
    title: 'Onboarding research sprint',
    short: 'The sprint',
    company: 'Northwind Labs',
    companyId: 'nw',
    field: 'UX research',
    industry: 'Technology',
    type: 'Web app',
    pay: 'Stipend',
    country: 'Canada',
    postedDaysAgo: 5,
    url: 'northwindlabs.com/onboarding-sprint',
    team: [
      { name: 'Priya', degree: 1 },
      { name: 'Hugo', degree: 2 },
    ],
    introVia: 'Priya',
    lead: 'Hugo',
    about: [
      'Northwind is running a two-week research sprint to understand why new creators drop off during onboarding in our web app.',
      'Looking for: two researchers to run interviews, tag the findings and help present a readout to the team.',
      'You’ll work with Hugo, the sprint lead, and Priya. There’s a $400 stipend and you’ll get a reference letter at the end.',
    ],
  },
  {
    id: 'spark-widgets',
    title: 'Spark Habit widgets',
    short: 'Spark Habit',
    company: 'Brightloop',
    companyId: 'bl',
    field: 'UI design',
    industry: 'Technology',
    type: 'Mobile app',
    pay: 'Paid',
    country: 'United States',
    postedDaysAgo: 3,
    url: 'brightloop.com/projects/widgets',
    team: [
      { name: 'Leo', degree: 1 },
      { name: 'Sasha', degree: 2 },
    ],
    introVia: 'Leo',
    lead: 'Sasha',
    about: [
      'Spark Habit is adding home-screen widgets so people can check in on a habit without opening the app.',
      'Looking for: a UI designer to design six widget sizes and a motion designer to animate the check-in.',
      'You’ll work with Sasha, the project lead, and Leo from the design team. Paid at $45 an hour for about ten hours a week over a month.',
    ],
  },
  {
    id: 'moth-hours',
    title: 'Moth Hours short film',
    short: 'Moth Hours',
    company: 'Studio GiGi',
    companyId: 'gigi',
    field: '2D animation',
    industry: 'Entertainment',
    type: 'Animation',
    pay: 'Stipend',
    country: 'United States',
    postedDaysAgo: 8,
    url: 'studiogigi.example/moth-hours',
    team: [{ name: 'Dana', degree: 1 }],
    about: [
      'Moth Hours is a hand-drawn short film about a night-shift lighthouse keeper and the moths that visit her.',
      'Looking for: two in-betweeners and one background painter for a six-week production.',
      'You’ll work with Dana and the Studio GiGi team. There’s a small stipend and a credit in the film.',
    ],
  },
  {
    id: 'leaf-ledger',
    title: 'Leaf Ledger game jam',
    short: 'Leaf Ledger',
    company: 'Pinewood Digital',
    companyId: 'par',
    field: 'Game design',
    industry: 'Games',
    type: 'Game',
    pay: 'Unpaid',
    country: 'United States',
    postedDaysAgo: 11,
    url: 'pinewood.example/leaf-ledger',
    team: [{ name: 'Nina', degree: 1 }],
    about: [
      'Leaf Ledger is a cozy accounting game we’re building over a ten-day game jam.',
      'Looking for: a pixel artist and a sound designer who like small, tidy worlds.',
      'You’ll work with Nina and a small team of engineers. It’s unpaid and fully remote, with a playable build at the end.',
    ],
  },
  {
    id: 'plainspoken-rebrand',
    title: 'Community pantry rebrand',
    short: 'The rebrand',
    company: 'Plainspoken',
    industry: 'Marketing',
    type: 'Branding',
    field: 'Brand design',
    pay: 'Unpaid',
    country: 'United Kingdom',
    postedDaysAgo: 15,
    url: 'plainspoken.example/pantry',
    team: [{ name: 'Alex', degree: 2 }],
    about: [
      'A neighbourhood food pantry needs a new name treatment, signage and a simple set of flyers.',
      'Looking for: a brand designer and a copywriter for a four-week volunteer project.',
      'You’ll work with Alex from Plainspoken. Unpaid, about 4 hours a week, and you’ll get a portfolio piece with a real client.',
    ],
  },
]

export const PROJECT_TYPES: ProjectType[] = ['Mobile app', 'Web app', 'Branding', 'Animation', 'Game']
export const PAY: Pay[] = ['Unpaid', 'Stipend', 'Paid']

// "Northwind Labs’ site" / "Brightloop’s site"
export const possessive = (name: string) => (name.endsWith('s') ? `${name}’` : `${name}’s`)

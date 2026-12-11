// Requests other people sent to you, and ones you sent (all fake). Morgan's intro request is
// not here: it comes from the intro flow.

export type RequestKind = 'network' | 'intro' | 'message'

export interface Request {
  id: string
  direction: 'received' | 'sent'
  kind: RequestKind
  initials: string
  name: string
  role: string
  degree: 2 | 3
  date: string
  /** The note that came with the request. */
  note: string
  /** Intro requests only: who they want you to introduce them to. */
  introTo?: { name: string; full: string; role: string }
}

export const REQUESTS: Request[] = [
  {
    id: 'sofia',
    direction: 'received',
    kind: 'network',
    initials: 'SR',
    name: 'Sofia Reyes',
    role: 'Product marketer @ Northwind Labs',
    degree: 2,
    date: 'DEC 1',
    note: 'Hi Kaitlyn, I’m on the marketing side at Northwind and loved your onboarding prototype from the open studio. I’d love to stay in touch and swap notes on early-stage products.',
  },
  {
    id: 'hana',
    direction: 'received',
    kind: 'network',
    initials: 'HS',
    name: 'Hana Sato',
    role: 'UX engineer @ Brightloop',
    degree: 2,
    date: 'NOV 29',
    note: 'Hi Kaitlyn, Leo mentioned you’re moving into product design. I made a similar switch from engineering a few years ago and would be happy to trade stories.',
  },
  {
    id: 'noor',
    direction: 'received',
    kind: 'intro',
    initials: 'NR',
    name: 'Noor Rahman',
    role: 'Storyboard artist @ Studio GiGi',
    degree: 2,
    date: 'NOV 30',
    note: 'Hi Kaitlyn, I’d love to be introduced to Dana. I’m a storyboard artist and I’m hoping to ask about helping out on Moth Hours.',
    introTo: { name: 'Dana', full: 'Dana Okafor', role: 'Junior animator @ Studio GiGi' },
  },
  {
    id: 'marcus',
    direction: 'received',
    kind: 'intro',
    initials: 'MB',
    name: 'Marcus Bell',
    role: 'Art director @ Pinewood Digital',
    degree: 2,
    date: 'NOV 26',
    note: 'Hi Kaitlyn, could you introduce me to Nina? I’m hiring a motion designer for a UI pass on Leaf Ledger and her work looks like a great fit.',
    introTo: { name: 'Nina', full: 'Nina Petrov', role: 'Junior motion designer @ Pinewood Digital' },
  },
  {
    id: 'lena',
    direction: 'sent',
    kind: 'network',
    initials: 'LM',
    name: 'Lena Marlowe',
    role: 'Illustrator @ Freelance',
    degree: 2,
    date: 'NOV 29',
    note: 'Hi Lena, I’m a big fan of your moth illustrations. I’m an animator moving into product design and would love to have you in my network.',
  },
  {
    id: 'jo',
    direction: 'sent',
    kind: 'message',
    initials: 'JP',
    name: 'Jo Park',
    role: 'Art director @ Ember Pictures',
    degree: 3,
    date: 'NOV 25',
    note: 'Hi Jo, I watched your talk on layout for short films and had a question about how you plan camera moves. Would you be open to a quick chat?',
  },
]

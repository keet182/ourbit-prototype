// Extra fake detail shown in the profile panel. Keyed by person id from network.ts.
// 1st-degree people have a first name on the map ("Dana"), so their full name lives here.

export type Offering = 'coffee' | 'portfolio'
export type Seeking = 'work' | 'mentorship'

export interface Profile {
  fullName: string
  employer: string
  offering: Offering[]
  seeking: Seeking[]
  tags: string[]
  /**
   * The mutual connection one step closer to you (the person to ask for an intro).
   * Only 2nd/3rd-degree people have it; the chain ends at a 1st-degree person.
   */
  via?: string
  /** Replaces the default "Title @ Employer" line. */
  headline?: string
}

const row = (
  fullName: string,
  employer: string,
  offering: Offering[],
  seeking: Seeking[],
  tags: string[],
  via?: string,
): Profile => ({ fullName, employer, offering, seeking, tags, via })

export const profiles: Record<string, Profile> = {
  // 1st degree
  ana: row('Dana Okafor', 'Studio GiGi', ['coffee', 'portfolio'], [], ['Animation', 'Illustration', 'Mentoring']),
  ben: row('Ines Moreno', 'Studio GiGi', ['coffee'], ['mentorship'], ['Storyboarding', 'Layout', '2D animation']),
  jo: row('Nina Petrov', 'Pinewood Digital', ['portfolio'], ['work'], ['Motion design', 'Branding', 'Games']),
  priya: row('Priya Kapoor', 'Northwind Labs', ['coffee', 'portfolio'], ['work', 'mentorship'], ['Marketing', 'Tech', 'Product design']),
  leo: row('Leo Marchetti', 'Brightloop', ['coffee', 'portfolio'], ['mentorship'], ['UI design', 'Tech', 'Product design']),
  sam: row('Rafael Duarte', 'Freelance', ['coffee'], ['work'], ['Character animation', 'Rigging', '3D']),

  // 2nd degree
  a1: row('Hugo Brandt', 'Freelance', ['coffee'], ['work'], ['Motion', '2D animation'], 'ana'),
  a2: row('Theo Lindqvist', 'Studio GiGi', ['portfolio'], [], ['Illustration', '2D animation'], 'ana'),
  b1: row('Noor Rahman', 'Studio GiGi', ['coffee'], ['mentorship'], ['Storyboarding', '2D animation'], 'ben'),
  b2: row('Cass Whitfield', 'Ember Pictures', ['portfolio'], ['work'], ['Layout', '2D animation'], 'ben'),
  j1: row('Iris Moreau', 'Pinewood Digital', ['coffee', 'portfolio'], [], ['Character design', 'Games'], 'jo'),
  j2: row('Marcus Bell', 'Pinewood Digital', ['coffee'], [], ['Art direction', '3D animation'], 'jo'),
  p1: row('Sofia Reyes', 'Northwind Labs', ['coffee'], ['mentorship'], ['Marketing', 'Product design'], 'priya'),
  p2: row('Morgan Tate', 'Northwind Labs', ['coffee', 'portfolio'], ['work', 'mentorship'], ['Tech', 'Product design'], 'priya'),
  n1: row('Amara Cole', 'Northwind Labs', ['portfolio'], [], ['Design systems', 'Product design'], 'priya'),
  n2: row('Emil Voss', 'Northwind Labs', ['coffee'], ['work'], ['Motion', '2D animation'], 'priya'),
  l1: row('Hana Sato', 'Brightloop', ['coffee'], ['mentorship'], ['UX engineering', 'Product design'], 'leo'),
  l2: row('Owen Price', 'Brightloop', ['portfolio'], ['work'], ['Interaction', 'Product design'], 'leo'),
  l3: row('Zara Ahmed', 'Brightloop', ['coffee'], [], ['Product management', 'Product design'], 'leo'),
  s1: row('Elliot Grant', 'Freelance', ['portfolio'], ['work'], ['3D modeling', '3D animation'], 'sam'),
  s2: row('Mei Tanaka', 'Ember Pictures', ['coffee', 'portfolio'], [], ['Character animation', '3D animation'], 'sam'),

  // 3rd degree
  g1: row('Luca Ferri', 'Ember Pictures', ['coffee'], ['work'], ['Storyboarding', '2D animation'], 'a1'),
  g2: row('Priyanka Nair', 'Freelance', ['portfolio'], ['work'], ['Compositing', '2D animation'], 'a2'),
  g3: row('Jonas Weber', 'Freelance', ['coffee'], ['mentorship'], ['3D generalist', '3D animation'], 'b1'),
  g4: row('Ava Chen', 'Pinewood Digital', ['portfolio'], [], ['Concept art', '2D animation'], 'j1'),
  g5: row('Tomas Novak', 'Ember Pictures', ['coffee'], ['work'], ['VFX', '3D animation'], 'n2'),
  g6: row('Leila Haddad', 'Freelance', ['portfolio'], ['work'], ['Lighting', '3D animation'], 'n1'),
  g7: row('Ben Okoye', 'Ember Pictures', ['coffee'], [], ['Rigging', '3D animation'], 's1'),
  g8: row('Cleo Martin', 'Freelance', ['portfolio'], ['mentorship'], ['Background painting', '2D animation'], 'l3'),
}

// Your own profile (the You node).
export const myProfile: Profile = {
  fullName: 'Kaitlyn Wang',
  headline: 'MS HCI Student @ Georgia Tech',
  employer: 'Georgia Tech',
  offering: ['coffee', 'portfolio'],
  seeking: ['work', 'mentorship'],
  tags: ['Product design', 'Georgia Tech'],
}

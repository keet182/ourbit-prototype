// Fake network data for the Ourbit prototype.
//
// Source: Figma frame "Home 2 - after (product design focus) (14in)" > "Frame 53"
// (1089.375 x 818.125). x/y are the CENTER of each node in canvas pixels.
// Ids follow the Figma layer names so they can be traced back to the design
// (a1, b2, g3, ... for 2nd/3rd degree; ana, ben, jo, priya, leo, sam for 1st).
// Names and titles for 1st-degree people and companies are read from the frame's
// labels. 2nd/3rd-degree people and the Kaitlyn node have no text in the frame,
// so their names/titles are invented.

export type Degree = 1 | 2 | 3
export type CreativeField = '2D Animation' | '3D Animation' | 'Product Design'
export type EdgeKind = '1st degree' | '2nd degree' | '3rd degree' | 'company'

export const CREATIVE_FIELDS: CreativeField[] = ['2D Animation', '3D Animation', 'Product Design']

export interface Person {
  id: string
  name: string
  title: string
  degree: Degree
  x: number
  y: number
  fields: CreativeField[]
}

export interface Company {
  id: string
  name: string
  x: number
  y: number
  openJobs: number
  fields: CreativeField[]
}

export interface Edge {
  from: string
  to: string
  kind: EdgeKind
  /** Drawn thin and at 45% opacity in the design (Studio GiGi <-> Priya). */
  faint?: boolean
}

/** The main user. Not a "degree" node; always drawn at the center of the map. */
export const me = {
  id: 'you',
  name: 'Kaitlyn',
  title: 'Animator moving into product design',
  x: 537.69,
  y: 401.19,
  fields: ['2D Animation', 'Product Design'] as CreativeField[],
}

export const people: Person[] = [
  // 1st degree
  { id: 'ana', name: 'Dana', title: 'Junior animator', degree: 1, x: 295.31, y: 347.81, fields: ['2D Animation'] },
  { id: 'ben', name: 'Ines', title: 'Storyboard assistant', degree: 1, x: 339.06, y: 566.56, fields: ['2D Animation'] },
  { id: 'jo', name: 'Nina', title: 'Junior motion designer', degree: 1, x: 470.31, y: 199.06, fields: ['2D Animation', '3D Animation'] },
  { id: 'priya', name: 'Priya', title: 'Marketing coordinator', degree: 1, x: 759.06, y: 269.06, fields: ['Product Design'] },
  { id: 'leo', name: 'Leo', title: 'Junior UI designer', degree: 1, x: 750.31, y: 540.31, fields: ['Product Design'] },
  { id: 'sam', name: 'Rafael', title: 'Junior character animator', degree: 1, x: 540.31, y: 662.81, fields: ['3D Animation'] },

  // 2nd degree
  { id: 'a1', name: 'Hugo Brandt', title: 'Motion designer', degree: 2, x: 155.31, y: 260.31, fields: ['2D Animation'] },
  { id: 'a2', name: 'Theo Lindqvist', title: 'Illustrator', degree: 2, x: 85.31, y: 365.31, fields: ['2D Animation'] },
  { id: 'b1', name: 'Noor Rahman', title: 'Storyboard artist', degree: 2, x: 207.81, y: 662.81, fields: ['2D Animation'] },
  { id: 'b2', name: 'Cass Whitfield', title: 'Layout artist', degree: 2, x: 382.81, y: 741.56, fields: ['2D Animation'] },
  { id: 'j1', name: 'Iris Moreau', title: 'Character designer', degree: 2, x: 347.81, y: 102.81, fields: ['2D Animation'] },
  { id: 'j2', name: 'Marcus Bell', title: 'Art director', degree: 2, x: 680.31, y: 41.56, fields: ['2D Animation', '3D Animation'] },
  { id: 'p1', name: 'Sofia Reyes', title: 'Product marketer', degree: 2, x: 864.06, y: 164.06, fields: ['Product Design'] },
  { id: 'p2', name: 'Morgan Tate', title: 'Product designer', degree: 2, x: 890.31, y: 365.31, fields: ['Product Design'] },
  { id: 'n1', name: 'Amara Cole', title: 'Design systems lead', degree: 2, x: 1039.06, y: 260.31, fields: ['Product Design'] },
  { id: 'n2', name: 'Emil Voss', title: 'Motion lead', degree: 2, x: 925.31, y: 41.56, fields: ['2D Animation'] },
  { id: 'l1', name: 'Hana Sato', title: 'UX engineer', degree: 2, x: 864.06, y: 601.56, fields: ['Product Design'] },
  { id: 'l2', name: 'Owen Price', title: 'Interaction designer', degree: 2, x: 907.81, y: 505.31, fields: ['Product Design'] },
  { id: 'l3', name: 'Zara Ahmed', title: 'Product manager', degree: 2, x: 1047.81, y: 575.31, fields: ['Product Design'] },
  { id: 's1', name: 'Elliot Grant', title: '3D modeler', degree: 2, x: 627.81, y: 759.06, fields: ['3D Animation'] },
  { id: 's2', name: 'Mei Tanaka', title: 'Character animator', degree: 2, x: 470.31, y: 785.31, fields: ['3D Animation', '2D Animation'] },

  // 3rd degree
  { id: 'g1', name: 'Luca Ferri', title: 'Storyboard artist', degree: 3, x: 85.31, y: 199.06, fields: ['2D Animation'] },
  { id: 'g2', name: 'Priyanka Nair', title: 'Compositor', degree: 3, x: 6.56, y: 330.31, fields: ['2D Animation'] },
  { id: 'g3', name: 'Jonas Weber', title: '3D generalist', degree: 3, x: 137.81, y: 741.56, fields: ['3D Animation'] },
  { id: 'g4', name: 'Ava Chen', title: 'Concept artist', degree: 3, x: 312.81, y: 24.06, fields: ['2D Animation'] },
  { id: 'g5', name: 'Tomas Novak', title: 'VFX artist', degree: 3, x: 1012.81, y: 6.56, fields: ['3D Animation'] },
  { id: 'g6', name: 'Leila Haddad', title: 'Lighting artist', degree: 3, x: 1074.06, y: 365.31, fields: ['3D Animation'] },
  { id: 'g7', name: 'Ben Okoye', title: 'Rigging artist', degree: 3, x: 732.81, y: 811.56, fields: ['3D Animation'] },
  { id: 'g8', name: 'Cleo Martin', title: 'Background painter', degree: 3, x: 1082.81, y: 662.81, fields: ['2D Animation'] },
]

export const companies: Company[] = [
  { id: 'gigi', name: 'Studio GiGi', x: 111.56, y: 487.81, openJobs: 0, fields: ['2D Animation'] },
  { id: 'par', name: 'Pinewood Digital', x: 584.06, y: 76.56, openJobs: 0, fields: ['3D Animation'] },
  { id: 'nw', name: 'Northwind Labs', x: 977.81, y: 146.56, openJobs: 2, fields: ['Product Design'] },
  { id: 'bl', name: 'Brightloop', x: 960.31, y: 662.81, openJobs: 3, fields: ['Product Design'] },
]

// Edge kind is the line tier from the design:
//   '1st degree'  heaviest white line  (you <-> a 1st-degree person)
//   '2nd degree'  medium white line    (1st <-> 1st, 1st <-> 2nd)
//   '3rd degree'  dashed line          (2nd <-> 3rd, and 2nd <-> 2nd, which the design draws slate)
//   'company'     yellow line          (company <-> person)
// Order matters: later edges are drawn on top, matching the Figma layer order.
export const edges: Edge[] = [
  { from: 'a1', to: 'a2', kind: '3rd degree' },
  { from: 'j1', to: 'j2', kind: '3rd degree' },
  { from: 'p2', to: 'n1', kind: '3rd degree' },
  { from: 'l1', to: 'l3', kind: '3rd degree' },
  { from: 'b2', to: 's2', kind: '3rd degree' },
  { from: 'j2', to: 'p1', kind: '3rd degree' },
  { from: 'a1', to: 'g1', kind: '3rd degree' },
  { from: 'a2', to: 'g2', kind: '3rd degree' },
  { from: 'b1', to: 'g3', kind: '3rd degree' },
  { from: 'j1', to: 'g4', kind: '3rd degree' },
  { from: 'n2', to: 'g5', kind: '3rd degree' },
  { from: 'n1', to: 'g6', kind: '3rd degree' },
  { from: 's1', to: 'g7', kind: '3rd degree' },
  { from: 'l3', to: 'g8', kind: '3rd degree' },

  { from: 'ana', to: 'a1', kind: '2nd degree' },
  { from: 'ana', to: 'a2', kind: '2nd degree' },
  { from: 'ben', to: 'b1', kind: '2nd degree' },
  { from: 'ben', to: 'b2', kind: '2nd degree' },
  { from: 'jo', to: 'j1', kind: '2nd degree' },
  { from: 'priya', to: 'p1', kind: '2nd degree' },
  { from: 'priya', to: 'p2', kind: '2nd degree' },
  { from: 'leo', to: 'l1', kind: '2nd degree' },
  { from: 'leo', to: 'l2', kind: '2nd degree' },
  { from: 'sam', to: 's1', kind: '2nd degree' },
  { from: 'sam', to: 's2', kind: '2nd degree' },
  { from: 'ana', to: 'ben', kind: '2nd degree' },
  { from: 'priya', to: 'leo', kind: '2nd degree' },
  { from: 'jo', to: 'priya', kind: '2nd degree' },
  { from: 'ben', to: 'sam', kind: '2nd degree' },

  { from: 'you', to: 'ana', kind: '1st degree' },
  { from: 'you', to: 'ben', kind: '1st degree' },
  { from: 'you', to: 'jo', kind: '1st degree' },
  { from: 'you', to: 'priya', kind: '1st degree' },
  { from: 'you', to: 'leo', kind: '1st degree' },
  { from: 'you', to: 'sam', kind: '1st degree' },

  { from: 'gigi', to: 'you', kind: 'company' },
  { from: 'gigi', to: 'ana', kind: 'company' },
  { from: 'gigi', to: 'ben', kind: 'company' },
  { from: 'gigi', to: 'a2', kind: 'company' },
  { from: 'gigi', to: 'b1', kind: 'company' },
  { from: 'par', to: 'jo', kind: 'company' },
  { from: 'par', to: 'j1', kind: 'company' },
  { from: 'par', to: 'j2', kind: 'company' },
  { from: 'nw', to: 'priya', kind: 'company' },
  { from: 'nw', to: 'p1', kind: 'company' },
  { from: 'nw', to: 'n1', kind: 'company' },
  { from: 'nw', to: 'n2', kind: 'company' },
  { from: 'bl', to: 'leo', kind: 'company' },
  { from: 'bl', to: 'l1', kind: 'company' },
  { from: 'bl', to: 'l2', kind: 'company' },
  { from: 'bl', to: 'l3', kind: 'company' },
  { from: 'gigi', to: 'priya', kind: 'company', faint: true },
]

/**
 * Returns the map data after `id` accepts and becomes a 1st-degree connection.
 * The node stays exactly where it is: only its degree changes, a 1st-degree line to You
 * is added, and its dashed 2nd<->2nd lines become regular 2nd-degree lines.
 */
export function promoteToFirstDegree(id: string): { people: Person[]; edges: Edge[] } {
  return {
    people: people.map((p) => (p.id === id ? { ...p, degree: 1 as Degree } : p)),
    edges: [
      ...edges.map((e): Edge =>
        e.kind === '3rd degree' && (e.from === id || e.to === id) ? { ...e, kind: '2nd degree' } : e,
      ),
      { from: 'you', to: id, kind: '1st degree' },
    ],
  }
}

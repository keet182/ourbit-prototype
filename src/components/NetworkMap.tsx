import { useEffect, useRef, useState } from 'react'
import shareIcon from '../assets/share.svg'
import iconFlame from '../assets/icon-flame.svg'
import iconGhost from '../assets/icon-ghost.svg'
import iconLeaf from '../assets/icon-leaf.svg'
import iconStar from '../assets/icon-star.svg'
import { labelAnchors } from '../data/labels'
import { companyProfiles } from '../data/companyProfiles'
import { companies, me, type Edge, type Person } from '../data/network'
import { profiles } from '../data/profiles'
import { CompanyAvatar } from './CompanyAvatar'
import { PixelIcon } from './PixelIcon'
import './NetworkMap.css'

export const CANVAS_WIDTH = 1089.375
export const CANVAS_HEIGHT = 818.125

// Node sizes in canvas px, from the Figma frame.
const PERSON_SIZE = { 1: 39.375, 2: 26.25, 3: 13.125 } as const
const YOU_SIZE = 70
const COMPANY_SIZE = 72.625

// Navy gap that separates a node from the lines that run behind it.
const PERSON_HALO = { 1: 7.9, 2: 6.1, 3: 5.25 } as const

const COMPANY_ICONS: Record<string, string> = {
  gigi: iconStar,
  par: iconLeaf,
  nw: iconGhost,
  bl: iconFlame,
}

interface Props {
  /** People and lines to draw. Changes when an intro is accepted and someone becomes 1st degree. */
  people: Person[]
  edges: Edge[]
  /** Ids that stay lit. `null` means no filter is applied, so everything is lit. */
  litIds: ReadonlySet<string> | null
  selectedId: string | null
  onSelect: (id: string) => void
}

// Draw order: 3rd-degree lines first, company lines last, so closer ties sit on top.
const KIND_RANK: Record<Edge['kind'], number> = { '3rd degree': 0, '2nd degree': 1, '1st degree': 2, company: 3 }

function edgeClass(edge: Edge, degreeOf: Map<string, number>): string {
  const classes = ['edge', `edge--${edge.kind.replace(' ', '-')}`]
  if (edge.faint) classes.push('edge--faint')
  // The design draws 2nd<->2nd dashed lines in slate, 2nd<->3rd dashed lines in white.
  if (
    edge.kind === '3rd degree' &&
    degreeOf.get(edge.from) !== 3 &&
    degreeOf.get(edge.to) !== 3
  ) {
    classes.push('edge--slate')
  }
  return classes.join(' ')
}

const HOVER_GAP = 28
const HOVER_WIDTH = 240
const HOVER_HEIGHT = 190 // roughly; only used to keep the card on the canvas

export function NetworkMap({ people, edges, litIds, selectedId, onSelect }: Props) {
  // The card stays open while the pointer is on the node or on the card itself.
  const [hoverId, setHoverId] = useState<string | null>(null)
  const closeTimer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(closeTimer.current), [])
  const openHover = (id: string) => {
    window.clearTimeout(closeTimer.current)
    setHoverId(id)
  }
  const closeHover = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setHoverId(null), 200)
  }

  const points = new Map<string, { x: number; y: number }>([
    [me.id, me],
    ...people.map((p) => [p.id, p] as const),
    ...companies.map((c) => [c.id, c] as const),
  ])
  const degreeOf = new Map(people.map((p) => [p.id, p.degree]))
  const sortedEdges = [...edges].sort((a, b) => KIND_RANK[a.kind] - KIND_RANK[b.kind])

  const isLit = (id: string) => litIds === null || litIds.has(id)

  const nodeProps = (id: string, base: string) => ({
    className: [
      'node',
      base,
      isLit(id) ? '' : 'node--dim',
      selectedId === id ? 'node--selected' : '',
      hoverId === id && selectedId !== id ? 'node--hover' : '',
    ]
      .filter(Boolean)
      .join(' '),
    onClick: () => {
      setHoverId(null)
      onSelect(id)
    },
    onMouseEnter: () => openHover(id),
    onMouseLeave: closeHover,
    'data-node-id': id,
    'aria-pressed': selectedId === id,
  })

  return (
    <div className="map" style={{ width: CANVAS_WIDTH, height: CANVAS_HEIGHT }}>
      <svg className="map__edges" width={CANVAS_WIDTH} height={CANVAS_HEIGHT} aria-hidden="true">
        {sortedEdges.map((edge) => {
          const a = points.get(edge.from)!
          const b = points.get(edge.to)!
          const dim = !(isLit(edge.from) && isLit(edge.to))
          return (
            <line
              key={`${edge.from}-${edge.to}`}
              className={edgeClass(edge, degreeOf) + (dim ? ' edge--dim' : '')}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
            />
          )
        })}
      </svg>

      {/* Labels: names sit beside their node on a navy backing so lines pass behind them. */}
      {[
        { id: me.id, text: me.id === 'you' ? 'You' : me.name, className: 'label label--you' },
        ...people
          .filter((p) => p.degree === 1)
          .map((p) => ({ id: p.id, text: `${p.name} · ${p.title}`, className: 'label label--person' })),
        ...companies.map((c) => ({ id: c.id, text: c.name, className: 'label label--company' })),
      ].map(({ id, text, className }) => (
        <span
          key={id}
          className={className + (isLit(id) ? '' : ' label--dim')}
          style={{ left: labelAnchors[id].cx, top: labelAnchors[id].top }}
        >
          {text}
        </span>
      ))}

      {hoverId && hoverId !== selectedId && hoverId !== me.id && (() => {
        const person = people.find((p) => p.id === hoverId)
        const company = companies.find((c) => c.id === hoverId)
        const node = person ?? company
        if (!node) return null
        const half = person ? PERSON_SIZE[person.degree] / 2 : COMPANY_SIZE / 2
        const flip = node.x + half + HOVER_GAP + HOVER_WIDTH > CANVAS_WIDTH
        const left = flip ? node.x - half - HOVER_GAP - HOVER_WIDTH : node.x + half + HOVER_GAP
        const top = Math.min(Math.max(node.y, HOVER_HEIGHT / 2), CANVAS_HEIGHT - HOVER_HEIGHT / 2)
        const full = person ? profiles[person.id] : null
        return (
          <div
            className="hovercard"
            style={{ left, top, width: HOVER_WIDTH }}
            onMouseEnter={() => openHover(hoverId)}
            onMouseLeave={closeHover}
          >
            {person && full ? (
              <div className="hovercard__avatar">
                {full.fullName.split(' ')[0][0] + full.fullName.split(' ').at(-1)![0]}
              </div>
            ) : (
              <CompanyAvatar companyId={company!.id} name={company!.name} size={63} />
            )}
            <h3 className="hovercard__name">{person && full ? full.fullName : company!.name}</h3>
            <p className="hovercard__role">
              {person && full
                ? (full.headline ?? `${person.title} @ ${full.employer}`)
                : companyProfiles[company!.id].summary}
            </p>
            <div className="hovercard__actions">
              <button
                type="button"
                className="hovercard__view"
                onClick={() => {
                  setHoverId(null)
                  onSelect(hoverId)
                }}
              >
                <PixelIcon name="book-open" size={12.25} />
                View profile
              </button>
              {person && <img src={shareIcon} alt="" width={21} height={21} />}
            </div>
          </div>
        )
      })()}

      <button
        {...nodeProps(me.id, 'node--you')}
        style={{ left: me.x, top: me.y, width: YOU_SIZE, height: YOU_SIZE }}
        aria-label="You"
      />

      {people.map((p) => (
        <button
          key={p.id}
          {...nodeProps(p.id, `node--person node--degree-${p.degree}`)}
          style={{
            left: p.x,
            top: p.y,
            width: PERSON_SIZE[p.degree],
            height: PERSON_SIZE[p.degree],
            ['--halo' as string]: `${PERSON_HALO[p.degree]}px`,
          }}
          aria-label={`${p.name}, ${p.title}, ${p.degree === 1 ? '1st' : p.degree === 2 ? '2nd' : '3rd'} degree`}
        />
      ))}

      {companies.map((c) => (
        <button
          key={c.id}
          {...nodeProps(c.id, 'node--company')}
          style={{ left: c.x, top: c.y, width: COMPANY_SIZE, height: COMPANY_SIZE }}
          aria-label={c.openJobs > 0 ? `${c.name}, ${c.openJobs} open jobs` : c.name}
        >
          <img className="node__icon" src={COMPANY_ICONS[c.id]} alt="" />
          {c.openJobs > 0 && <span className="node__badge">{c.openJobs}</span>}
        </button>
      ))}
    </div>
  )
}

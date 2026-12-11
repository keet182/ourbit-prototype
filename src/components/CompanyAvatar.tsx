import iconFlame from '../assets/icon-flame.svg'
import iconGhost from '../assets/icon-ghost.svg'
import iconLeaf from '../assets/icon-leaf.svg'
import iconStar from '../assets/icon-star.svg'
import { initials } from '../data/jobs'

// Same logos as the company nodes on the map.
const LOGOS: Record<string, string> = { gigi: iconStar, par: iconLeaf, nw: iconGhost, bl: iconFlame }

// Yellow square with the company logo (initials for employers that aren't on the map).
export function CompanyAvatar({ companyId, name, size }: { companyId?: string; name: string; size: number }) {
  const logo = companyId ? LOGOS[companyId] : undefined
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 'none',
        width: size,
        height: size,
        background: 'var(--company)',
        color: 'var(--navy)',
        fontFamily: "'Martian Mono', monospace",
        fontSize: size * 0.45,
        fontWeight: 600,
      }}
    >
      {logo ? <img src={logo} alt="" style={{ height: size * 0.57 }} /> : initials(name)}
    </span>
  )
}

import { useState } from 'react'
import chevronDown from '../assets/chevron-down.svg'
import chevronUp from '../assets/chevron-up.svg'
import { CREATIVE_FIELDS, type CreativeField } from '../data/network'
import { PixelIcon, type PixelIconName } from './PixelIcon'
import './FilterPanel.css'

interface Props {
  selectedFields: ReadonlySet<CreativeField>
  onToggleField: (field: CreativeField) => void
}

// Shown in the design under "Creative fields". Not functional yet.
const ADD_FILTERS: { label: string; icon: PixelIconName }[] = [
  { label: 'Add a University', icon: 'university' },
  { label: 'Add a Company', icon: 'briefcase' },
  { label: 'Add a Location', icon: 'map-pin' },
]

export function FilterPanel({ selectedFields, onToggleField }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <aside className="filters">
      <div className={open ? 'filters__group filters__group--open' : 'filters__group'}>
        <button
          className="filters__header"
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span>Creative fields</span>
          <img src={open ? chevronUp : chevronDown} alt="" width={28} height={28} />
        </button>
        {open &&
          CREATIVE_FIELDS.map((field) => {
            const checked = selectedFields.has(field)
            return (
              <label key={field} className="filters__option">
                <input
                  className="filters__checkbox"
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleField(field)}
                />
                <PixelIcon name={checked ? 'checkbox-on' : 'checkbox'} size={21} />
                <span>{field}</span>
              </label>
            )
          })}
      </div>

      {ADD_FILTERS.map(({ label, icon }) => (
        <button key={label} className="filters__add" type="button">
          <PixelIcon name={icon} size={21} />
          <span>{label}</span>
        </button>
      ))}
    </aside>
  )
}

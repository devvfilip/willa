'use client'

import { useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

export function ExpandList({ items, limit = 5 }: { items: string[]; limit?: number }) {
  const [open, setOpen] = useState(false)
  const shown = open ? items : items.slice(0, limit)
  const hidden = items.length - limit
  return (
    <>
      <ul>{shown.map((item) => <li key={item}><Check size={15} /> {item}</li>)}</ul>
      {hidden > 0 && (
        <button type="button" className="rd-more" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? 'Pokaż mniej' : `Pokaż więcej (${hidden})`} <ChevronDown size={14} className={open ? 'is-open' : ''} />
        </button>
      )}
    </>
  )
}

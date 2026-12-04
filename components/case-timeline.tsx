'use client'

import { useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react'

type CaseTimelineItem = {
  date: string
  text: ReactNode
}

export function CaseTimeline({ items }: { items: CaseTimelineItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="timeline" aria-label="Case study timeline">
      <div className="timeline-line" />
      {items.map((item, index) => {
        const isActive = index === activeIndex
        const selectItem = () => setActiveIndex(index)

        return (
          <div
            key={item.date}
            className={isActive ? 'timeline-item active' : 'timeline-item'}
            role="button"
            tabIndex={0}
            aria-pressed={isActive}
            onClick={(event: MouseEvent<HTMLDivElement>) => {
              if (!(event.target as HTMLElement).closest('a')) selectItem()
            }}
            onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
              if (event.target !== event.currentTarget) return
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                selectItem()
              }
            }}
          >
            <span className="timeline-dot" />
            <div>
              <small>{item.date}</small>
              <p>{item.text}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

'use client'

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FocusEvent, type KeyboardEvent, type TouchEvent, type TransitionEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export type ResearchTheme = {
  id: string
  title: string
  cites: string[]
  verdict: string
  parts: { label: string; text: string }[]
}

type ThemeCarouselProps = {
  themes: ResearchTheme[]
  onSourceSelect: (sourceId: string) => void
}

const AUTOPLAY_INTERVAL_MS = 7000
const SWIPE_THRESHOLD_PX = 40

export function ThemeCarousel({ themes, onSourceSelect }: ThemeCarouselProps) {
  const themeCount = themes.length
  const trailingClonePosition = themeCount + 1
  // Position 0 and the trailing position are clones of the last and first themes, so the loop can slide past either end and then snap back without a visible jump.
  const slides = [themes[themeCount - 1], ...themes, themes[0]]

  const [position, setPosition] = useState(1)
  const [isTrackAnimated, setIsTrackAnimated] = useState(true)
  const [isAutoplayEnabled, setIsAutoplayEnabled] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const [hasFocusWithin, setHasFocusWithin] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)
  const isMovingRef = useRef(false)
  const swipeStartXRef = useRef<number | null>(null)

  const activeThemeIndex = (((position - 1) % themeCount) + themeCount) % themeCount

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotionPreference = () => setPrefersReducedMotion(motionQuery.matches)
    syncMotionPreference()
    motionQuery.addEventListener('change', syncMotionPreference)
    return () => motionQuery.removeEventListener('change', syncMotionPreference)
  }, [])

  useEffect(() => {
    const isPaused = isHovered || hasFocusWithin
    if (!isAutoplayEnabled || isPaused || prefersReducedMotion) return
    const timer = window.setInterval(() => {
      if (isMovingRef.current) return
      isMovingRef.current = true
      setPosition(position + 1)
    }, AUTOPLAY_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [isAutoplayEnabled, isHovered, hasFocusWithin, prefersReducedMotion, position])

  // Re-enable the slide transition only after the snapped position has been committed without one.
  useLayoutEffect(() => {
    if (isTrackAnimated) return
    void trackRef.current?.offsetWidth
    setIsTrackAnimated(true)
  }, [isTrackAnimated])

  const moveTo = (target: number) => {
    if (isMovingRef.current || target === position) return
    isMovingRef.current = true
    setPosition(target)
  }

  const goManually = (target: number) => {
    setIsAutoplayEnabled(false)
    moveTo(target)
  }

  const jumpTo = (target: number) => {
    setIsTrackAnimated(false)
    setPosition(target)
  }

  const handleTrackTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') return
    isMovingRef.current = false
    if (position === 0) jumpTo(themeCount)
    else if (position === trailingClonePosition) jumpTo(1)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goManually(position - 1)
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goManually(position + 1)
    }
  }

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHasFocusWithin(false)
  }

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    swipeStartXRef.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = swipeStartXRef.current
    swipeStartXRef.current = null
    const endX = event.changedTouches[0]?.clientX
    if (startX === null || endX === undefined) return
    const distance = endX - startX
    if (Math.abs(distance) < SWIPE_THRESHOLD_PX) return
    goManually(distance < 0 ? position + 1 : position - 1)
  }

  const handleSlideClick = (slidePosition: number) => {
    if (slidePosition !== position) goManually(slidePosition)
  }

  return (
    <div
      className="theme-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Research themes"
      onKeyDown={handleKeyDown}
      onFocus={() => setHasFocusWithin(true)}
      onBlur={handleBlur}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="theme-viewport" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <div
          ref={trackRef}
          className="theme-track"
          style={{ '--slide-index': position, transition: isTrackAnimated ? undefined : 'none' } as CSSProperties}
          onTransitionEnd={handleTrackTransitionEnd}
        >
          {slides.map((theme, slidePosition) => {
            const isClone = slidePosition === 0 || slidePosition === trailingClonePosition
            const isActive = slidePosition === position
            const linkTabIndex = isActive && !isClone ? undefined : -1
            return (
              <div
                key={`${theme.id}-${slidePosition}`}
                className={isActive ? 'theme-slide is-active' : 'theme-slide'}
                role="group"
                aria-roledescription="slide"
                aria-label={`Theme ${theme.id} of ${themeCount}`}
                aria-hidden={isClone || undefined}
                onClick={() => handleSlideClick(slidePosition)}
              >
                <article className="theme-card">
                  <div className="theme-head">
                    <span className="theme-number">{theme.id}</span>
                    <span className="verdict-tag">{theme.verdict}</span>
                  </div>
                  <h3 className="theme-title">{theme.title}</h3>
                  <p className="theme-cites">
                    Sources{' '}
                    {theme.cites.map((citeId, index) => (
                      <span key={citeId}>
                        {index > 0 && ', '}
                        <a href={`#source-${citeId}`} tabIndex={linkTabIndex} onClick={() => onSourceSelect(citeId)}>[{citeId}]</a>
                      </span>
                    ))}
                  </p>
                  <dl className="theme-parts">
                    {theme.parts.map((part) => (
                      <div key={part.label}>
                        <dt>{part.label}</dt>
                        <dd>{part.text}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              </div>
            )
          })}
        </div>
      </div>

      <div className="theme-controls">
        <button type="button" className="theme-arrow" aria-label="Previous theme" onClick={() => goManually(position - 1)}>
          <ChevronLeft size={18} />
        </button>
        <div className="theme-dots">
          {themes.map((theme, themeIndex) => (
            <button
              key={theme.id}
              type="button"
              className="theme-dot"
              aria-label={`Show theme ${theme.id}`}
              aria-current={themeIndex === activeThemeIndex ? 'true' : undefined}
              onClick={() => goManually(themeIndex + 1)}
            >
              {theme.id}
            </button>
          ))}
        </div>
        <button type="button" className="theme-arrow" aria-label="Next theme" onClick={() => goManually(position + 1)}>
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  )
}

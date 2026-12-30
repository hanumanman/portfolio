"use client"

import { useEffect, useState } from "react"

const NAVIGATION_OFFSET = 100
const BOTTOM_THRESHOLD = 200
// Observation band: starts NAVIGATION_OFFSET below the viewport top and ends at 30% of viewport height
const ROOT_MARGIN = `-${NAVIGATION_OFFSET}px 0px -70% 0px`
const SCROLL_OPTIONS = { passive: true } as const

/**
 * Custom hook to track the currently active section with IntersectionObserver.
 * Handles the bottom-of-page edge case so the last section becomes active near page end.
 */
export function useActiveSection(): string {
  const [activeSection, setActiveSection] = useState<string>("")

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[id]")
    )
    if (sections.length === 0) return

    const lastSection = sections[sections.length - 1]
    const lastSectionId = lastSection.id

    let currentId = ""
    let frameId = 0
    const intersecting = new Map<string, IntersectionObserverEntry>()

    const setActive = (id: string): void => {
      if (id === currentId) return
      currentId = id
      setActiveSection(id)
    }

    const isNearPageBottom = (): boolean => {
      return (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - BOTTOM_THRESHOLD
      )
    }

    const resolveFromIntersection = (): string => {
      let activeId = ""
      let topmost = Number.POSITIVE_INFINITY

      intersecting.forEach((entry, id) => {
        const top = entry.boundingClientRect.top
        if (top < topmost) {
          topmost = top
          activeId = id
        }
      })

      return activeId
    }

    const updateActive = (): void => {
      if (isNearPageBottom()) {
        setActive(lastSectionId)
        return
      }

      const intersectionActive = resolveFromIntersection()
      if (intersectionActive) {
        setActive(intersectionActive)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id
          if (entry.isIntersecting) {
            intersecting.set(id, entry)
          } else {
            intersecting.delete(id)
          }
        }
        updateActive()
      },
      { rootMargin: ROOT_MARGIN, threshold: 0 }
    )

    for (const section of sections) {
      observer.observe(section)
    }

    const onScroll = (): void => {
      if (frameId !== 0) return
      frameId = window.requestAnimationFrame(() => {
        frameId = 0
        updateActive()
      })
    }

    window.addEventListener("scroll", onScroll, SCROLL_OPTIONS)

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", onScroll)
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [])

  return activeSection
}

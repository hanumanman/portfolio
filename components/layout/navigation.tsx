"use client"

import { navigationItems } from "@/lib/data/portfolio-data"
import { useActiveSection } from "@/lib/hooks/use-active-section"

export function Navigation() {
  const activeSection = useActiveSection()

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <div className="container mx-auto px-4 py-2 md:px-6 md:py-4">
        <div className="flex md:justify-center items-center">
          <div className="flex items-center gap-2 md:gap-6 overflow-x-auto whitespace-nowrap max-w-full">
            {navigationItems.map(item => {
              const itemId = item.toLowerCase()
              return (
                <a
                  key={item}
                  href={`#${itemId}`}
                  className={`
                  text-slate-300 hover:text-white hover:text-gradient cursor-pointer
                  inline-flex items-center min-h-6 px-2 py-1.5 rounded
                  ${activeSection === itemId && "text-gradient"}
                `}
                >
                  {item}
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}

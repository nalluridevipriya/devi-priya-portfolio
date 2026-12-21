"use client"

import { useEffect, useRef, useState } from "react"

import { SiteLogo } from "@/components/portfolio/site-logo"
import { SiteNav } from "@/components/portfolio/site-nav"
import { cn } from "@/lib/utils"

export function SiteHeader({ availability }: { availability: string }) {
  const headerRef = useRef<HTMLElement>(null)
  const lastScrollY = useRef(0)
  const [visible, setVisible] = useState(true)
  const [headerHeight, setHeaderHeight] = useState(0)

  useEffect(() => {
    const header = headerRef.current
    if (!header) {
      return
    }

    const updateHeight = () => {
      setHeaderHeight(header.offsetHeight)
    }

    updateHeight()

    const resizeObserver = new ResizeObserver(updateHeight)
    resizeObserver.observe(header)

    return () => resizeObserver.disconnect()
  }, [])

  useEffect(() => {
    lastScrollY.current = window.scrollY

    const onScroll = () => {
      const currentScrollY = window.scrollY
      const scrollDelta = currentScrollY - lastScrollY.current

      if (currentScrollY <= 8) {
        setVisible(true)
      } else if (scrollDelta > 6) {
        setVisible(false)
      } else if (scrollDelta < -6) {
        setVisible(true)
      }

      lastScrollY.current = currentScrollY
    }

    window.addEventListener("scroll", onScroll, { passive: true })

    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "site-header fixed inset-x-0 top-0 z-40 border-b border-border/45 bg-background/92 backdrop-blur-md transition-transform duration-300 ease-out will-change-transform",
          visible ? "translate-y-0" : "-translate-y-full"
        )}
      >
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between gap-3 py-4 sm:py-5">
            <SiteLogo />
            <SiteNav availability={availability} />
          </div>
        </div>
      </header>

      <div
        aria-hidden
        className="header-spacer h-[68px] sm:h-[83px]"
        style={{ height: headerHeight > 0 ? `${headerHeight}px` : undefined }}
      />
    </>
  )
}

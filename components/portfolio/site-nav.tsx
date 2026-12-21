"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { RiArrowRightUpLine } from "@remixicon/react"

import { cn } from "@/lib/utils"

const navigation = [
  { label: "Projects", href: "/work" },
  { label: "About", href: "/#about" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "#contact" },
] as const

function isNavItemActive(
  label: (typeof navigation)[number]["label"],
  pathname: string,
  homeSection: string | null
) {
  switch (label) {
    case "Projects":
      return pathname.startsWith("/work")
    case "Resume":
      return pathname.startsWith("/resume")
    case "About":
      return pathname === "/" && homeSection === "about"
    case "Contact":
      return pathname === "/" && homeSection === "contact"
    default:
      return false
  }
}

export function SiteNav({ availability }: { availability: string }) {
  const pathname = usePathname()
  const [homeSection, setHomeSection] = useState<string | null>(null)
  const activeHomeSection = pathname === "/" ? homeSection : null

  const scrollToContact = () => {
    const contactEl = document.getElementById("contact")

    if (!contactEl) {
      window.location.hash = "contact"
      return
    }

    const headerHeight =
      document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0
    const targetTop =
      contactEl.getBoundingClientRect().top + window.scrollY - headerHeight - 24

    window.history.pushState(
      null,
      "",
      `${window.location.pathname}${window.location.search}#contact`
    )
    window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" })
  }

  useEffect(() => {
    if (pathname !== "/") {
      return
    }

    const aboutEl = document.getElementById("about")
    const contactEl = document.getElementById("contact")
    const sectionElements = [aboutEl, contactEl].filter(
      Boolean
    ) as HTMLElement[]

    const updateActiveSection = () => {
      const viewportHeight = window.innerHeight
      const bestMatch = sectionElements
        .map((element) => {
          const rect = element.getBoundingClientRect()
          const visibleHeight = Math.max(
            0,
            Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0)
          )
          const ratio = visibleHeight / Math.min(rect.height, viewportHeight)

          return [element.id, ratio] as const
        })
        .filter(([, ratio]) => ratio >= 0.3)
        .sort((a, b) => b[1] - a[1])[0]

      setHomeSection(bestMatch?.[0] ?? null)
    }

    let scrollFrame = 0
    const syncFromScroll = () => {
      if (scrollFrame) {
        return
      }

      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0
        updateActiveSection()
      })
    }

    const syncFromHash = () => {
      requestAnimationFrame(updateActiveSection)
    }

    if (sectionElements.length === 0) {
      return
    }

    syncFromHash()
    window.addEventListener("hashchange", syncFromHash)
    window.addEventListener("scroll", syncFromScroll, { passive: true })
    document.addEventListener("scroll", syncFromScroll, {
      passive: true,
      capture: true,
    })
    const activeSectionInterval = window.setInterval(updateActiveSection, 250)

    const observer = new IntersectionObserver(() => updateActiveSection(), {
      rootMargin: "-35% 0px -45% 0px",
      threshold: [0, 0.2, 0.4, 0.6, 0.8, 1],
    })

    sectionElements.forEach((element) => observer.observe(element))

    return () => {
      if (scrollFrame) {
        cancelAnimationFrame(scrollFrame)
      }

      window.removeEventListener("hashchange", syncFromHash)
      window.removeEventListener("scroll", syncFromScroll)
      document.removeEventListener("scroll", syncFromScroll, { capture: true })
      window.clearInterval(activeSectionInterval)
      observer.disconnect()
    }
  }, [pathname])

  return (
    <nav className="flex items-center gap-3 text-[0.8125rem] font-semibold max-[350px]:gap-2 max-[350px]:text-xs sm:gap-7 sm:text-[0.9375rem] lg:gap-9">
      <span className="mr-5 hidden items-center gap-2.5 text-sm font-medium lg:flex">
        <span className="size-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15" />
        {availability}
      </span>
      {navigation.map((item) => {
        const isActive = isNavItemActive(
          item.label,
          pathname,
          activeHomeSection
        )
        const isContact = item.label === "Contact"

        return (
          <Link
            key={item.label}
            href={item.href}
            onClick={
              isContact
                ? (event) => {
                    event.preventDefault()
                    scrollToContact()
                  }
                : undefined
            }
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "inline-flex items-center gap-2 py-2 transition-colors focus-visible:outline-2",
              isContact
                ? "rounded-full bg-primary px-3 font-bold text-primary-foreground hover:bg-primary/90 sm:px-5 sm:py-2.5"
                : isActive
                  ? "text-primary"
                  : "hover:text-primary"
            )}
          >
            {item.label}
            {isContact && (
              <RiArrowRightUpLine
                className="hidden size-4 sm:block"
                aria-hidden="true"
              />
            )}
          </Link>
        )
      })}
    </nav>
  )
}

"use client"

import Image from "next/image"
import { PrototypeImage } from "./prototype-image"
import Link from "next/link"
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react"
import {
  RiAddLine,
  RiArrowLeftLine,
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiFolder3Fill,
} from "@remixicon/react"

import type { PortfolioProject } from "@/lib/content/portfolio"
import styles from "./project-explorer.module.css"

type Project = Pick<PortfolioProject, "slug" | "title" | "tagline">
type Gallery = {
  background: string
  mobile?: boolean
  screens: [file: string, caption: string][]
}

const galleries: Record<string, Gallery> = {
  "out-of-reflection": {
    background: "#fff0c7",
    screens: [
      ["out-of-reflection/room.png", "The room and its reflection"],
      ["out-of-reflection/hint.png", "A clue about the coffee table"],
      ["out-of-reflection/progress.png", "First discovery"],
    ],
  },
  labrary: {
    background: "#def1fb",
    mobile: true,
    screens: [
      ["labrary/home.webp", "Equipment checkout and return"],
      ["labrary/inventory.webp", "Equipment availability"],
      ["labrary/volunteer.webp", "Volunteer information"],
    ],
  },
  "healthcare-management-app": {
    background: "#dcebf8",
    mobile: true,
    screens: [
      [
        "healthcare-management-app/app-screens/home-start.png",
        "Patient dashboard",
      ],
      ["healthcare-management-app/app-screens/lab-report.png", "Lab report"],
      [
        "healthcare-management-app/app-screens/prescription-list.png",
        "Prescription list",
      ],
    ],
  },
  "admin-dashboard-and-ad-management": {
    background: "#e9e1f7",
    screens: [
      ["litteen-social/study/dashboard.webp", "Admin dashboard"],
      ["litteen-social/study/campaigns.webp", "Ad campaigns"],
      ["litteen-social/study/performance.webp", "Campaign performance"],
    ],
  },
  "arizona-science-center": {
    background: "#fae4d5",
    screens: [
      ["arizona-science-center/study/home.webp", "Homepage"],
      ["arizona-science-center/study/featured.webp", "Featured exhibit"],
      ["arizona-science-center/study/selection.webp", "Ticket selection"],
    ],
  },
  "music-festival": {
    background: "#d3ece3",
    screens: [
      ["music-festival/admin/dashboard.webp", "Festival dashboard"],
      ["music-festival/admin/event-detail.webp", "Event details"],
      ["music-festival/admin/act-detail.webp", "Musical act details"],
    ],
  },
  "wildbloom-attendee-app": {
    background: "#f7dfe5",
    mobile: true,
    screens: [
      ["music-festival/attendee/home.webp", "Festival home"],
      ["music-festival/attendee/buy.webp", "Ticket selection"],
      ["music-festival/attendee/vip-ticket.svg", "Virtual ticket"],
    ],
  },
}

const useDeviceFrames = true

function deviceProps({ background, mobile }: Gallery) {
  return {
    className: styles.stage,
    "data-device": useDeviceFrames ? (mobile ? "phones" : "laptop") : undefined,
    style: { "--tint": background } as CSSProperties,
  }
}

export function ProjectMockup({ slug }: { slug: string }) {
  return (
    <div {...deviceProps(galleries[slug])} aria-hidden="true" data-static>
      <DeviceScreens slug={slug} />
    </div>
  )
}

function DeviceScreens({ slug, index }: { slug: string; index?: number }) {
  const { mobile, screens } = galleries[slug]
  const active = index ?? 0
  return (
    <>
      {useDeviceFrames && !mobile && (
        <>
          <span className={styles.camera} aria-hidden="true" />
          <span className={styles.notch} aria-hidden="true" />
        </>
      )}
      {mobile ? (
        screens.map(([src, alt], position) => (
          <span
            className={styles.phone}
            key={src}
            data-position={(position - active + screens.length) % screens.length}
          >
            <PrototypeImage
              src={`/work/${src}`}
              alt={alt}
              width={720}
              height={1600}
              draggable={false}
              sizes="(max-width: 850px) 26vw, 195px"
              className="h-auto w-full"
            />
          </span>
        ))
      ) : (
        (index === undefined ? screens.slice(0, 1) : screens).map(([src, alt], position) => (
          <span
            key={src}
            className={styles.desktop}
            aria-hidden={position !== active}
          >
            <Image
              src={`/work/${src}`}
              alt={alt}
              width={1440}
              height={960}
              draggable={false}
              sizes="(max-width: 850px) 85vw, 620px"
              className="h-auto w-full"
            />
          </span>
        ))
      )}
    </>
  )
}

function rememberFolder(slug: string) {
  // Save the list position without adding another step to browser history.
  window.history.replaceState(
    { ...window.history.state, projectFolder: { slug, top: window.scrollY } },
    ""
  )
}

function Preview({ project }: { project: Project }) {
  const [index, setIndex] = useState(0)
  const { screens } = galleries[project.slug]
  const count = screens.length
  const [, caption] = screens[index]
  const start = useRef<{ x: number; y: number } | null>(null)
  const dragged = useRef(false)

  function move(direction: number) {
    setIndex((current) => (current + direction + count) % count)
  }

  return (
    <figure className={styles.preview} aria-label={project.title}>
      <Link
        href={`/work/${project.slug}`}
        onNavigate={() => rememberFolder(project.slug)}
        aria-label={`View case study: ${project.title}`}
        {...deviceProps(galleries[project.slug])}
        draggable={false}
        onPointerDown={(event) => {
          dragged.current = false
          start.current = event.isPrimary && event.button === 0
            ? { x: event.clientX, y: event.clientY }
            : null
          if (start.current) event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerCancel={() => {
          start.current = null
        }}
        onPointerUp={(event) => {
          if (!start.current) return
          const dx = event.clientX - start.current.x
          const dy = event.clientY - start.current.y
          start.current = null
          dragged.current = Math.hypot(dx, dy) > 10
          if (Math.abs(dx) > Math.max(40, Math.abs(dy) * 1.5)) {
            move(dx < 0 ? 1 : -1)
          }
        }}
        onClick={(event) => {
          if (dragged.current && event.detail) event.preventDefault()
        }}
      >
        <DeviceScreens slug={project.slug} index={index} />
      </Link>
      <figcaption className={styles.controls}>
        <span aria-live="polite" aria-atomic="true">
          <span className={styles.counter}>
            {index + 1} / {count}
          </span>
          {caption}
        </span>
        <button
          type="button"
          aria-label="Previous screen"
          title="Previous screen"
          onClick={() => move(-1)}
        >
          <RiArrowLeftLine size={18} />
        </button>
        <button
          type="button"
          aria-label="Next screen"
          title="Next screen"
          onClick={() => move(1)}
        >
          <RiArrowRightLine size={18} />
        </button>
      </figcaption>
    </figure>
  )
}

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState(0)
  const activeEntry = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const folder = window.history.state?.projectFolder
    if (!folder) return

    const index = projects.findIndex((project) => project.slug === folder.slug)
    if (index < 0) return

    // Restore once the router has finished positioning the page.
    const frame = requestAnimationFrame(() => {
      setSelected(index)
      window.scrollTo({ top: folder.top, behavior: "instant" })
    })
    return () => cancelAnimationFrame(frame)
  }, [projects])

  function selectProject(index: number) {
    if (selected === index) return
    setSelected(index)
    // The previous row collapses above the new selection on mobile.
    if (window.matchMedia("(max-width: 850px)").matches) {
      requestAnimationFrame(() =>
        activeEntry.current?.scrollIntoView({ block: "nearest" })
      )
    }
  }

  return (
    <div
      className={styles.index}
      style={{ "--rows": projects.length } as CSSProperties}
    >
      {projects.map((project, i) => {
        const active = selected === i
        return (
          <div
            key={project.slug}
            ref={active ? activeEntry : null}
            className={styles.entry}
          >
            <div className={styles.row}>
              <h3>
                <button
                  type="button"
                  aria-expanded={active}
                  aria-disabled={active}
                  onClick={() => selectProject(i)}
                >
                  <span className={styles.folder} aria-hidden="true">
                    <RiFolder3Fill />
                    <span>{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  {project.title}
                  {!active && <RiAddLine aria-hidden="true" size={21} />}
                </button>
              </h3>
              {active && (
                <div className={styles.detail}>
                  <p>{project.tagline}</p>
                  <Link
                    href={`/work/${project.slug}`}
                    onNavigate={() => rememberFolder(project.slug)}
                  >
                    View case study{" "}
                    <RiArrowRightUpLine size={18} aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
            {active && <Preview project={project} />}
          </div>
        )
      })}
    </div>
  )
}

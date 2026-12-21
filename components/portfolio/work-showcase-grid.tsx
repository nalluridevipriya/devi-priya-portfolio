import Image from "next/image"
import { PrototypeImage } from "./prototype-image"
import Link from "next/link"
import {
  RiArrowRightUpLine,
  RiAtomLine,
  RiDashboardLine,
  RiFlaskLine,
  RiHeartPulseLine,
  RiMusic2Line,
  RiTicketLine,
} from "@remixicon/react"

import type { PortfolioProject } from "@/lib/content/portfolio"
import { FestivalArtwork } from "./festival-artwork"
import { ProjectExplorer, ProjectMockup } from "./project-explorer"
import { WorkView } from "./work-view"
import styles from "./work-showcase.module.css"

const folderIcons = {
  health: RiHeartPulseLine,
  admin: RiDashboardLine,
  museum: RiAtomLine,
  festival: RiMusic2Line,
  attendee: RiTicketLine,
  labrary: RiFlaskLine,
}

type WorkShowcaseGridProps = {
  caseStudies: PortfolioProject[]
  heading?: string
  explorerOnly?: boolean
}

function ProjectArtwork({
  project,
  folder,
}: {
  project: PortfolioProject
  folder: boolean
}) {
  const { slug } = project
  const mobileScreens =
    slug === "labrary"
      ? ["inventory", "home", "volunteer"].map((name) => `/work/labrary/${name}.webp`)
      : slug === "healthcare-management-app"
        ? ["prescription-list", "home-start", "lab-report"].map(
            (name) => `/work/healthcare-management-app/app-screens/${name}.png`
          )
        : null
  const admin = slug === "admin-dashboard-and-ad-management"
  const theme = "experience" in project
    ? project.experience === "attendee"
      ? "attendee"
      : "festival"
    : mobileScreens
      ? slug === "labrary" ? "labrary" : "health"
      : admin
        ? "admin"
        : "museum"
  const FolderIcon = folderIcons[theme]

  return (
    <div
      className={`${styles.artwork} ${styles[theme]} ${folder ? styles.folder : ""}`}
      aria-hidden="true"
    >
      {folder && <span className={styles.sheets} />}
      <div className={styles.preview}>
        {"experience" in project ? (
          <FestivalArtwork project={project} />
        ) : mobileScreens ? (
          mobileScreens.map((screen) => (
            <div className={styles.phone} key={screen}>
              <PrototypeImage
                src={screen}
                fill
                alt=""
                sizes="(max-width: 700px) 28vw, 190px"
                className="object-cover object-top"
              />
            </div>
          ))
        ) : (
          <div className={styles.desktop}>
            <Image
              src={
                admin
                  ? "/work/litteen-social/screen-dashboard.png"
                  : "/work/arizona-science-center/homepage-after.png"
              }
              alt=""
              fill
              className="object-cover object-top"
              sizes="(max-width: 700px) 88vw, 530px"
            />
          </div>
        )}
      </div>
      {folder && (
        <div className={styles.cover}>
          <FolderIcon aria-hidden="true" />
        </div>
      )}
    </div>
  )
}

export function WorkShowcaseGrid({
  caseStudies,
  heading,
  explorerOnly = false,
}: WorkShowcaseGridProps) {
  const explorer = heading && (
    <ProjectExplorer
      projects={caseStudies.map(({ slug, title, tagline }) => ({
        slug,
        title,
        tagline,
      }))}
    />
  )

  if (explorerOnly && heading) {
    return (
      <div className={styles.explorer}>
        <div className={styles.toolbar}>
          <h2 className={styles.heading}>{heading}</h2>
        </div>
        {explorer}
      </div>
    )
  }

  return (
    <WorkView heading={heading} explorer={explorer}>
      {caseStudies.map((project) => (
        <Link
          key={project.slug}
          href={`/work/${project.slug}`}
          className={styles.project}
        >
          {heading ? (
            <ProjectArtwork project={project} folder />
          ) : (
            <div className={styles.artwork}>
              <ProjectMockup slug={project.slug} />
            </div>
          )}
          <div>
            <h3 className={styles.title}>{project.title}</h3>
            <p className={styles.description}>{project.tagline}</p>
          </div>
          <RiArrowRightUpLine className={styles.arrow} aria-hidden="true" />
        </Link>
      ))}
    </WorkView>
  )
}

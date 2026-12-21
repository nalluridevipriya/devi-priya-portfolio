import {
  RiArrowRightUpLine,
  RiCalendarEventLine,
  RiFileExcel2Line,
  RiImageAddLine,
  RiMailSendLine,
  RiMusic2Line,
  RiStore2Line,
  RiTimeLine,
} from "@remixicon/react"

import type { FestivalProject, ScreenDesign } from "@/lib/content/portfolio"
import { Button } from "@/components/ui/button"
import { FestivalScreenGallery } from "./festival-screen-gallery"
import { StudyImage } from "./study-image"
import styles from "./visual-study.module.css"
import admin from "./festival-admin.module.css"

function screen(
  name: string,
  alt: string,
  height: number,
  width = 1440
): ScreenDesign {
  return { src: `/work/music-festival/admin/${name}.webp`, alt, width, height }
}

const photoJourney = [
  {
    icon: RiImageAddLine,
    title: "Prepare the photo",
    detail:
      "An act sends a replacement. Staff resize the file for the website.",
  },
  {
    icon: RiFileExcel2Line,
    title: "Track the upload",
    detail:
      "Storage shows filenames instead of thumbnails, so the content manager keeps a separate spreadsheet.",
  },
  {
    icon: RiMailSendLine,
    title: "Request the change",
    detail:
      "The content manager emails a developer the image link, the affected pages and what to replace.",
  },
  {
    icon: RiTimeLine,
    title: "Wait and verify",
    detail:
      "After the developer confirms the update, staff check the live page and let the act know.",
  },
]

const records = [
  {
    icon: RiCalendarEventLine,
    title: "Events",
    screens: [
      screen(
        "event-setup",
        "Add event wireframe with required fields, lineup and media",
        1362
      ),
      screen(
        "event-confirm",
        "Confirmation of the Phoenix event before creation",
        513,
        614
      ),
      screen(
        "event-detail",
        "Las Vegas event details with vendors and musical acts",
        1588
      ),
    ],
    list: screen(
      "event-list",
      "Event table with venue, dates, coordinator, acts and publishing status",
      431,
      1120
    ),
    question: "What can staff set up before the lineup is ready?",
    detail:
      "A city, coordinator and date range are enough to create an event. Staff can add existing vendors, musical acts and media later. Changes to those first three fields need confirmation.",
    lookup:
      "The event list pairs each city and its dates with the acts booked there.",
  },
  {
    icon: RiStore2Line,
    title: "Vendors",
    screens: [
      screen(
        "vendor-cities",
        "Associated event switches for Phoenix, Las Vegas and San Diego",
        461,
        594
      ),
      screen(
        "vendor-setup",
        "Vendor setup with separate business and billing contacts",
        2187
      ),
      screen(
        "vendor-publish",
        "Vendor publishing preview with associated events",
        1212
      ),
    ],
    list: screen(
      "vendor-list",
      "Vendor table showing payment and publishing status",
      548,
      1124
    ),
    question: "Which cities is this vendor joining?",
    detail:
      "A vendor can work at one stop or several. Staff need to link the same vendor to selected events, keep business and billing contacts separate, and add a logo when available.",
    lookup:
      "If a vendor withdraws entirely, staff need a way to hide the listing across events without editing each event separately.",
  },
  {
    icon: RiMusic2Line,
    title: "Musical acts",
    screens: [
      screen(
        "act-detail",
        "Artist profile with event switches and social links",
        1762
      ),
      screen(
        "act-setup",
        "Musical act setup with contact, event and media fields",
        1945
      ),
      screen(
        "act-images",
        "Artist media controls for a hero image, additional images and video",
        335,
        985
      ),
      screen(
        "act-publish",
        "Artist publishing preview with biography and associated events",
        1255
      ),
    ],
    list: screen(
      "act-list",
      "Musical act table with bookings and publishing status",
      319,
      1120
    ),
    question: "When is an artist profile ready to publish?",
    detail:
      "Staff can create a profile before photos arrive, but need images to publish it. Thumbnail previews let them choose the first three photos for the app without relying on filenames.",
    lookup:
      "The act list links each artist to their profile and shows every event where they are booked.",
  },
]

export function FestivalAdminBrief({ project }: { project: FestivalProject }) {
  return (
    <article className={styles.study}>
      <header className={styles.hero}>
        <div>
          <h1>{project.title}</h1>
          <p>{project.tagline}</p>
          <p>{project.summary}</p>
          {project.figmaLinks.map(({ href, label }) => (
            <Button asChild key={href} size="lg" className="mt-6">
              <a href={href} target="_blank" rel="noreferrer">
                {label}
                <RiArrowRightUpLine aria-hidden="true" />
              </a>
            </Button>
          ))}
        </div>
        <div className={`${styles.desktop} ${admin.cover}`}>
          <StudyImage
            image={screen(
              "dashboard",
              "Wildbloom dashboard with status counts, creation shortcuts and recent records",
              1024
            )}
            priority
            sizes="(max-width: 760px) 90vw, 620px"
          />
        </div>
      </header>
      <section id="admin-research" className="scroll-mt-24 space-y-8">
        <header className={styles.heading}>
          <span>Admin tool research</span>
          <h2>Why could one photo change take days?</h2>
          <p>
            The event manager wanted to replace an artist photo without asking a
            developer. I traced the handoffs using the persona, journey map,
            meeting notes and content manager interview supplied for this course
            project.
          </p>
        </header>
        <figure className="space-y-5">
          <figcaption className="font-semibold text-primary">
            How the team updated the website
          </figcaption>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {photoJourney.map(({ icon: Icon, title, detail }, index) => (
              <li key={title} className="space-y-2">
                <div
                  className="flex items-center gap-3 text-primary"
                  aria-hidden="true"
                >
                  <Icon size={26} />
                  <span className="h-px flex-1 bg-primary/25" />
                  <span className="font-semibold">0{index + 1}</span>
                </div>
                <h3 className="font-heading text-xl">{title}</h3>
                <p className="leading-7 text-muted-foreground">{detail}</p>
              </li>
            ))}
          </ol>
        </figure>
        <blockquote className="border-l-4 border-[var(--sunshine)] pl-5">
          <p className="font-heading text-xl leading-relaxed sm:text-2xl">
            “Usually within the next day or two.”
          </p>
          <footer className="mt-2 text-sm text-muted-foreground">
            The content manager on turnaround time. A Friday correction could
            wait until Monday or Tuesday.
          </footer>
        </blockquote>
      </section>

      <section>
        <div className={`${styles.pair} items-center`}>
          <header className={styles.heading}>
            <span>Dashboard priorities</span>
            <h2>What should be one click away?</h2>
            <p>
              The content manager wanted quick access to three tasks on a
              laptop: create an event, vendor or act; open any of the five
              upcoming events; and revisit the five most recent additions to
              correct mistakes. In that order.
            </p>
          </header>
          <div className={styles.dashboards}>
            <StudyImage
              image={screen(
                "actions",
                "Dashboard shortcuts to add an event, musical act or vendor",
                169,
                700
              )}
            />
            <StudyImage
              image={screen(
                "recent",
                "Recently added event, vendor and artist shortcuts",
                188,
                1134
              )}
            />
          </div>
        </div>
        {records.map(
          ({ icon: Icon, title, question, detail, lookup, screens, list }) => (
            <div key={title} className={`${styles.pair} ${admin.record}`}>
              <div>
                <h3 className="flex items-center gap-3">
                  <Icon className="text-primary" aria-hidden="true" />
                  {title}
                </h3>
                <p className={styles.note}>
                  <strong>{question}</strong>
                </p>
                <p>{detail}</p>
                <p>{lookup}</p>
                <StudyImage image={list} className={admin.list} />
              </div>
              <FestivalScreenGallery title={title} screens={screens} />
            </div>
          )
        )}
        <p className="max-w-3xl border-t border-border pt-8 leading-7 text-muted-foreground">
          <strong className="text-foreground">Phase one:</strong> The brief
          focused on creating and editing records for the attendee app. Staff
          wanted separate publishing controls for the app and website.
          Connecting the public website and processing vendor payments were
          outside this phase.
        </p>
      </section>
    </article>
  )
}

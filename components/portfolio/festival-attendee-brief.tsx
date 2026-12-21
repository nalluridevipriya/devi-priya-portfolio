import {
  RiArrowRightUpLine,
  RiCalendarEventLine,
  RiHeadphoneLine,
  RiHeartLine,
  RiImageLine,
  RiMap2Line,
  RiMapPinLine,
  RiNotification3Line,
  RiStore2Line,
  RiTicket2Line,
  RiUserAddLine,
  RiWallet3Line,
} from "@remixicon/react"

import { FestivalTicketComparison } from "./festival-ticket-comparison"
import type { FestivalProject, ScreenDesign } from "@/lib/content/portfolio"
import { Button } from "@/components/ui/button"
import { AttendeeDetails, AttendeeScreens } from "./attendee-screens"
import { StudyImage } from "./study-image"
import styles from "./visual-study.module.css"
import app from "./festival-attendee.module.css"

function screen(
  name: string,
  alt: string,
  height = 1912,
  width = 880
): ScreenDesign {
  return {
    src: `/work/music-festival/attendee/${name}.webp`,
    alt,
    height,
    width,
  }
}

function component(
  name: string,
  alt: string,
  width: number,
  height: number
): ScreenDesign {
  return {
    src: `/work/music-festival/attendee/components/${name}.svg`,
    alt,
    width,
    height,
  }
}

const home = screen(
  "home",
  "Wildbloom home with concert photography and Buy Tickets"
)
const phoenix = screen(
  "event",
  "Phoenix event, lineup by day and stage, and local vendors",
  4214
)
const ticket: ScreenDesign = {
  src: "/work/music-festival/attendee/vip-ticket.svg",
  alt: "Wildbloom Phoenix entry ticket for one VIP Festival Pass, order #32270",
  width: 880,
  height: 1912,
}
const passes: [ScreenDesign, ScreenDesign] = [
  screen("day", "Saturday ticket prototype with seating options"),
  screen("buy", "Full festival pass prototype with VIP and Lawn 1 options"),
]

const priorities = [
  {
    icon: RiStore2Line,
    color: "bg-[#ffdae5] -rotate-6",
    title: "A day out with friends",
    detail:
      "One attendee spends more time at vendor stalls than at the stages. Long food lines cut into that time. For her, knowing what to do between sets matters as much as knowing who’s playing.",
  },
  {
    icon: RiHeadphoneLine,
    color: "bg-[#c9f5df] rotate-6",
    title: "A day built around a band",
    detail:
      "The other attendee picks a day based on the artists. A festival poster might list a favorite band, but he still needs the day, set time and stage before he can choose a ticket.",
  },
]

const journey = [
  {
    icon: RiUserAddLine,
    slides: [
      [screen("signup", "Create account prototype")],
      [screen("verify", "Verification by email prototype")],
      [screen("confirmation", "Successful account creation")],
    ],
    components: [
      [component("fields", "Email and phone validation states", 410, 515)],
      [component("password", "Password requirements and validation", 410, 504)],
    ],
    title: "Create an account",
    detail:
      "New attendees need a password and a six-digit code sent by email or text. Account confirmation comes before the home screen.",
  },
  {
    icon: RiMapPinLine,
    slides: [[screen("home-scroll", home.alt, 5862)]],
    components: [
      [
        component(
          "navigation",
          "Bottom navigation with each destination selected",
          480,
          388
        ),
      ],
    ],
    title: "Find a city",
    detail:
      "Phoenix opens the season. The home screen gives its tickets priority over the five-city season pass, with the full calendar and festival highlights below.",
  },
  {
    icon: RiCalendarEventLine,
    slides: [[screen("event-scroll", phoenix.alt, 6638)]],
    lineup: component(
      "lineup",
      "Friday, Saturday and Sunday lineups with stage times",
      1280,
      604
    ),
    title: "Choose a day",
    detail:
      "The Phoenix page needs to pair each day’s two-stage schedule with local food trucks, merchandise, photo booths, boutiques and wellness tents.",
  },
  {
    icon: RiTicket2Line,
    slides: [
      [
        screen("order", "Order confirmation with the five-digit order number"),
        ticket,
      ],
    ],
    components: [
      [
        component("payments", "Payment method selection states", 598, 214),
        component("ticket", "Ticket quantity steppers and pass tabs", 527, 214),
      ],
    ],
    title: "Buy a ticket and enter",
    detail:
      "After checkout, the five-digit order number confirms the purchase. At the gate, the attendee needs a different view: the city, dates and a scannable barcode.",
  },
] satisfies {
  icon: typeof RiUserAddLine
  title: string
  detail: string
  slides: ScreenDesign[][]
  components?: ScreenDesign[][]
  lineup?: ScreenDesign
}[]

const featureIdeas = [
  {
    icon: RiHeartLine,
    color: "bg-[#a5dbff]",
    title: "Saved events",
    detail: "Attendees could favorite an event and find it again on the home screen.",
  },
  {
    icon: RiNotification3Line,
    color: "bg-[#a5dbff]",
    title: "Artist alerts",
    detail: "Fans could follow an act they saw at a festival and get notified about upcoming shows.",
  },
  {
    icon: RiWallet3Line,
    color: "bg-[#ffe49c]",
    title: "Apple Wallet",
    detail: "Ticket holders could add their pass to Apple Wallet for quick access at the gate.",
  },
  {
    icon: RiMap2Line,
    color: "bg-[#d4bdff]",
    title: "Festival map",
    detail: "A map would help attendees find their way between stages, food vendors and exits.",
  },
  {
    icon: RiImageLine,
    color: "bg-[#d4bdff]",
    title: "Shared photos",
    detail: "Attendees could share festival photos and see the moments others captured.",
  },
]

export function FestivalAttendeeBrief({
  project,
}: {
  project: FestivalProject
}) {
  return (
    <article className={styles.study}>
      <header className={styles.hero}>
        <div>
          <h1>{project.title}</h1>
          <p>{project.tagline}</p>
          <p>{project.summary}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.figmaLinks.map(({ href, label }, index) => (
              <Button
                key={href}
                asChild
                size="lg"
                variant={index === 0 ? "default" : "outline"}
              >
                <a href={href} target="_blank" rel="noreferrer">
                  {label}
                  <RiArrowRightUpLine aria-hidden="true" />
                </a>
              </Button>
            ))}
          </div>
        </div>
        <div className={`${styles.fan} ${app.cover}`}>
          {[home, phoenix, ticket].map((image) => (
            <StudyImage
              key={image.src}
              image={image}
              priority
              unoptimized
              className={styles.phone}
              sizes="(max-width: 520px) 30vw, 200px"
            />
          ))}
        </div>
      </header>
      <section id="attendee-research" className="scroll-mt-24 space-y-7">
        <header className={styles.heading}>
          <span>Attendee personas</span>
          <h2>What makes a festival day worth the ticket?</h2>
          <p>
            The two personas in the course brief would plan the same weekend
            very differently. I used that contrast to think about what should be
            visible before someone buys a ticket.
          </p>
        </header>
        <ul className="grid gap-8 md:grid-cols-2 lg:gap-16">
          {priorities.map(({ icon: Icon, color, title, detail }) => (
            <li key={title} className="flex flex-col gap-4 sm:flex-row">
              <span
                aria-hidden="true"
                className={`grid size-12 shrink-0 place-items-center rounded-lg border-2 border-foreground shadow-[2px_2px_var(--foreground)] ${color}`}
              >
                <Icon size={26} />
              </span>
              <div className="space-y-2">
                <h3 className="font-heading text-xl">{title}</h3>
                <p className="leading-7 text-muted-foreground">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-7">
        <header className={styles.heading}>
          <span>Mobile app brief</span>
          <h2>From sign-up to the festival gates</h2>
        </header>
        <ol>
          {journey.map(
            (
              { icon: Icon, title, detail, slides, components, lineup },
              index
            ) => (
              <li
                key={title}
                className={`${styles.pair} ${app.step} ${lineup ? app.lineup : ""}`}
              >
                <div>
                  <div
                    className="mb-3 flex items-center gap-3 text-primary"
                    aria-hidden="true"
                  >
                    <Icon size={26} />
                    <span className="h-px flex-1 bg-primary/25" />
                    <span className="font-semibold">0{index + 1}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                  {components && <AttendeeDetails slides={components} />}
                </div>
                <AttendeeScreens slides={slides} title={title} />
                {lineup && (
                  <div className={app.artwork}>
                    <StudyImage image={lineup} unoptimized />
                  </div>
                )}
              </li>
            )
          )}
        </ol>
      </section>

      <section className={app.tickets}>
        <FestivalTicketComparison screens={passes}>
          <div className="space-y-5">
            <header className={styles.heading}>
              <span>Ticket selection</span>
              <h2>One day or all three?</h2>
              <p>
                For Phoenix, the length of the visit changes which sections are
                available. Someone choosing Lawn 2 for Saturday can’t keep that
                section if they switch to a three-day pass.
              </p>
            </header>
            <p className="leading-7 text-muted-foreground">
              That makes duration the first decision. Once attendees know which
              days they want, they can compare eligible sections and prices
              before entering billing details. Each order allows one or two
              tickets.
            </p>
          </div>
        </FestivalTicketComparison>
      </section>

      <section>
        <div className="border-l-4 border-[var(--sunshine)] pl-5">
          <header className={styles.heading}>
            <span>What I’d test next</span>
            <h2>Could someone get in with a weak signal?</h2>
            <p>
              One persona saves screenshots of schedules and tickets because
              cell service is unreliable. I’d ask attendees to find their
              barcode and the next set time with a poor connection, then check
              where they still need a screenshot.
            </p>
          </header>
        </div>
      </section>
      <section id="future-features" className="scroll-mt-24 space-y-7">
        <header className={styles.heading}>
          <span>Future features</span>
          <h2>What I’d like to add next</h2>
        </header>
        <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-5">
          {featureIdeas.map(({ icon: Icon, color, title, detail }) => (
            <li key={title}>
              <span
                aria-hidden="true"
                className={`mb-4 grid size-12 place-items-center rounded-lg border-2 border-foreground shadow-[2px_2px_var(--foreground)] ${color}`}
              >
                <Icon size={26} />
              </span>
              <h3>{title}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}

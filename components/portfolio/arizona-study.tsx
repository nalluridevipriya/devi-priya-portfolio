import type { CaseStudy, ScreenDesign } from "@/lib/content/portfolio"
import { BeforeAfterPanel } from "./before-after-panel"
import { QuantitativeResearchSection } from "./quantitative-research-section"
import { StudyImage } from "./study-image"
import { VisualStudy } from "./visual-study"
import styles from "./visual-study.module.css"

function detail(
  name: string,
  alt: string,
  width: number,
  height: number
): ScreenDesign {
  return {
    src: `/work/arizona-science-center/study/${name}.webp`,
    alt,
    width,
    height,
  }
}

const homepage = detail(
  "home",
  "Redesigned Arizona Science Center homepage featuring Nebula Nights",
  1113,
  735
)
const root = "/work/arizona-science-center"

function NavigationComparison() {
  return (
    <StudyImage
      image={{
        alt: "Navigation comparison. Visit, Experience, Learn and Support became At the Center, Experiences, Programs, Get Involved and Marketplace.",
        width: 1113,
        height: 370,
      }}
      className="rounded-lg bg-[#eee7f8] px-4 pt-4 pb-12 sm:px-6 sm:pt-6"
    >
      <div className="grid gap-4 text-left text-sm font-semibold">
        <div>
          Existing navigation
          <svg className="mt-2 w-full rounded" viewBox="0 0 2822 430" aria-hidden="true">
            <image href={`${root}/homepage-existing.png`} width="2822" height="8192" />
          </svg>
        </div>
        <div>
          Redesigned navigation
          <svg className="mt-2 w-full rounded" viewBox="0 0 1113 76" aria-hidden="true">
            <image href={`${root}/homepage-after.png`} width="1113" height="2400" />
          </svg>
        </div>
      </div>
    </StudyImage>
  )
}

const selection = detail(
  "selection",
  "Date picker, ticket quantities and checkout total",
  1800,
  1143
)
const payment = {
  src: `${root}/ticket-payment-redesign.png`,
  alt: "Checkout summary with adult and child tickets, two showtimes, total, refund policy and payment button",
  width: 2880,
  height: 3736,
}

// Show the matching ticket types at each step. Zoom opens the complete screen.
function TicketPurchase() {
  return (
    <div className={styles.ticketPurchase}>
      {[
        { image: selection, label: "1. Select tickets", box: "58 456 1188 295" },
        { image: payment, label: "2. Review and pay", box: "662 2700 1556 650" },
      ].map(({ image, label, box }) => (
        <StudyImage key={image.src} image={image}>
          <span className="block text-left text-sm font-semibold">{label}</span>
          <svg className="w-full rounded-md shadow-sm" viewBox={box} aria-hidden="true">
            <image href={image.src} width={image.width} height={image.height} />
          </svg>
        </StudyImage>
      ))}
    </div>
  )
}

const processImages = [
  detail(
    "old-tickets",
    "Original ticket page with admission and membership pass descriptions",
    1800,
    909
  ),
  <NavigationComparison key="navigation" />,
  selection,
  detail(
    "levels",
    "Level 1 exhibition cards for All About Me and the W.O.N.D.E.R. Center",
    1220,
    690
  ),
  detail(
    "checkout",
    "Checkout progress and instructions for receiving tickets by email",
    1555,
    750
  ),
]
const decisionImages = [
  detail(
    "explore",
    "Explore menu with amenities, accessibility, parking and directions",
    448,
    264
  ),
  detail(
    "inclusions",
    "Included exhibits, live demonstrations and theater screenings",
    1800,
    835
  ),
  <TicketPurchase key="purchase" />,
  detail(
    "learning",
    "Learning Lab exhibit details and What to Expect panel",
    1800,
    646
  ),
]

export function ArizonaStudy({ study }: { study: CaseStudy }) {
  return (
    <VisualStudy
      study={study}
      hero={
        <div className={styles.desktop}>
          <StudyImage
            image={homepage}
            priority
            sizes="(max-width: 760px) 90vw, 620px"
          />
        </div>
      }
      afterOverview={
        <>
          {study.quantitativeResearch && (
            <QuantitativeResearchSection
              research={study.quantitativeResearch}
              className={styles.research}
            />
          )}
          <section className={styles.comparisons}>
            <header className={styles.heading}>
              <span>Before &amp; after</span>
            </header>
            {study.outcomeComparisons?.map(
              ({ title, beforeAfter, ...links }) => (
                <div key={title}>
                  <h2>{title}</h2>
                  <BeforeAfterPanel
                    {...beforeAfter}
                    {...links}
                    showTopDivider={false}
                  />
                </div>
              )
            )}
          </section>
        </>
      }
      processImages={processImages}
      decisionImages={decisionImages}
      featuredDecision={
        <div className={styles.confirmation}>
          <StudyImage
            image={detail(
              "success",
              "Ticket confirmation with visit date, showtimes and booking code",
              1562,
              950
            )}
          />
        </div>
      }
      outcomeImages={
        <div className={styles.dashboards}>
          <StudyImage
            image={detail(
              "categories",
              "Homepage categories for exhibitions, films, planetarium and events",
              1013,
              547
            )}
          />
          <StudyImage
            image={detail(
              "featured",
              "CaveScape featured exhibit with dates and video",
              1800,
              1450
            )}
          />
        </div>
      }
    />
  )
}

import { RiArrowDownLine } from "@remixicon/react"
import type { CaseStudy, ScreenDesign } from "@/lib/content/portfolio"
import { StudyImage } from "./study-image"
import { VisualStudy } from "./visual-study"
import styles from "./visual-study.module.css"
import flow from "./admin-flows.module.css"

function asset(
  name: string,
  alt: string,
  width: number,
  height: number
): ScreenDesign {
  return { src: `/work/litteen-social/study/${name}.webp`, alt, width, height }
}

const dashboard = asset(
  "dashboard",
  "Teen Safe dashboard with critical alerts, recent activity and moderation totals",
  1728,
  1117
)
const campaigns = asset(
  "campaigns",
  "Ad manager dashboard with pending approvals and campaign status filters",
  2048,
  1324
)
const security = asset(
  "security",
  "Security alert review with a recommended action and three moderation choices",
  844,
  769
)
const performance = asset(
  "performance",
  "Campaign performance overview with daily spend and engagement trends",
  2048,
  1324
)
const queue = asset(
  "queue",
  "Critical alert queue with priority labels and preview controls",
  865,
  371
)
const processImages = [
  asset(
    "journey",
    "Journey map of the moderator's review and escalation tasks",
    2048,
    1376
  ),
  asset(
    "wireframe",
    "Dashboard wireframe showing the hierarchy of alerts and activity",
    1440,
    1060
  ),
  asset(
    "setup",
    "New campaign form with audience, budget, schedule and creative settings",
    1020,
    1934
  ),
  campaigns,
  security,
]
const moderation = asset(
  "moderation",
  "Content moderation queue with flagged posts and status labels",
  2048,
  1324
)

function FilterComparison() {
  return (
    <div className={styles.filterComparison}>
      {[
        {
          screen: moderation,
          label: "Moderation by priority",
          box: "324 347 555 88",
          alt: "Content filters with All Content selected and options for Critical, High Priority, Medium and AI Flagged",
        },
        {
          screen: campaigns,
          label: "Campaigns by status",
          box: "318 727 632 92",
          alt: "Campaign filters with All selected and counts for Active, Paused, Pending and Ended",
        },
      ].map(({ screen, label, box, alt }) => (
        <StudyImage key={screen.src} image={{ ...screen, alt }}>
          <span className="block text-left text-sm font-semibold">{label}</span>
          <svg className="w-full rounded-md shadow-sm" viewBox={box} aria-hidden="true">
            <image href={screen.src} width={screen.width} height={screen.height} />
          </svg>
        </StudyImage>
      ))}
    </div>
  )
}

const decisionImages = [
  asset(
    "indicators",
    "Content review signals, AI confidence and summary",
    576,
    366
  ),
  queue,
  asset(
    "targeting",
    "Campaign targeting, budget and schedule panels",
    1134,
    596
  ),
  <FilterComparison key="filters" />,
]

// Show the active part of each export inline. The zoom viewer retains the
// original board with the full desktop context.
function ScreenDetail({
  image,
  viewBox,
  mobileViews,
}: {
  image: ScreenDesign
  viewBox: string
  mobileViews?: string[]
}) {
  const source = (
    <image href={image.src} width={image.width} height={image.height} />
  )
  return (
    <span className={flow.detail} aria-hidden="true">
      <RiArrowDownLine className={flow.next} />
      <svg
        viewBox={viewBox}
        overflow="hidden"
        className={mobileViews && flow.wide}
      >
        {source}
      </svg>
      {mobileViews?.map((box) => (
        <svg key={box} viewBox={box} overflow="hidden" className={flow.narrow}>
          {source}
        </svg>
      ))}
    </span>
  )
}

function ModerationFlow({ image }: { image: ScreenDesign }) {
  return (
    <StudyImage image={image} className={flow.moderation}>
      <ScreenDetail image={queue} viewBox="0 0 865 371" />
      <ScreenDetail
        image={security}
        viewBox="38 13 768 693"
        mobileViews={[
          "42 14 380 81",
          "42 96 380 316",
          "412 96 380 190",
          "42 424 380 52",
          "38 489 768 217",
        ]}
      />
      <ScreenDetail image={image} viewBox="3280 4356 1440 732" />
      <svg className={flow.paths} viewBox="0 0 1200 560" aria-hidden="true">
        <path d="M527 117 C596 117 588 66 637 66 M626 56 L637 66 626 76" />
        <path d="M663 451 C600 451 626 359 563 359 M574 349 L563 359 574 369" />
        <circle cx="527" cy="117" r="5" />
        <circle cx="663" cy="451" r="5" />
      </svg>
    </StudyImage>
  )
}

function CampaignFlow({ image }: { image: ScreenDesign }) {
  return (
    <StudyImage image={image} className={flow.campaign}>
      <ScreenDetail image={campaigns} viewBox="310 726 1730 334" />
      <ScreenDetail image={performance} viewBox="310 90 1730 914" />
      <ScreenDetail image={image} viewBox="2400 2998 2880 1370" />
      <svg className={flow.paths} viewBox="0 0 1200 550" aria-hidden="true">
        <path d="M190 102 C80 102 40 158 40 226 M30 215 L40 226 50 215" />
        <path d="M109 285 H224 Q250 285 250 259 V221 Q250 195 276 195 H700 Q726 195 726 226 M716 215 L726 226 736 215" />
        <circle cx="190" cy="102" r="5" />
        <circle cx="109" cy="285" r="5" />
      </svg>
    </StudyImage>
  )
}

export function AdminStudy({ study }: { study: CaseStudy }) {
  return (
    <VisualStudy
      study={study}
      hero={
        <div className={styles.desktop}>
          <StudyImage
            image={dashboard}
            priority
            sizes="(max-width: 760px) 90vw, 620px"
          />
        </div>
      }
      processImages={processImages}
      prototypePreview={
        study.screenDesigns?.[0] && (
          <ModerationFlow image={study.screenDesigns[0]} />
        )
      }
      supportingPreview={(image) => <CampaignFlow image={image} />}
      decisionImages={decisionImages}
      featuredDecision={
        <div className={styles.reviews}>
          <StudyImage
            image={asset(
              "review",
              "Flagged post, user information and supporting context in the content review dialog",
              1352,
              1071
            )}
          />
          <StudyImage
            image={asset(
              "approval",
              "Campaign approval dialog with ad preview and performance estimates",
              948,
              765
            )}
          />
        </div>
      }
      outcomeImages={
        <div className={styles.dashboards}>
          <StudyImage image={moderation} />
          <StudyImage image={performance} />
        </div>
      }
    />
  )
}

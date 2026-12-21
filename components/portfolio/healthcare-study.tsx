import { RiGroupLine, RiStethoscopeLine } from "@remixicon/react"
import { VisualStudy } from "./visual-study"
import type { CaseStudy, ScreenDesign } from "@/lib/content/portfolio"
import { PrototypeLayer } from "./prototype-image"
import { StudyImage } from "./study-image"
import styles from "./visual-study.module.css"

const root = "/work/healthcare-management-app"

function screen(name: string, alt: string, height = 1600): ScreenDesign {
  return { src: `${root}/app-screens/${name}.png`, alt, width: 720, height }
}

function artifact(
  name: string,
  alt: string,
  width: number,
  height: number
): ScreenDesign {
  return { src: `${root}/study/${name}.png`, alt, width, height }
}

const home = screen(
  "home-start",
  "Home dashboard with medication and lab reminders",
  1934
)
const medicines = screen("medicine-list", "Daily medicine schedule", 3614)
const reminders = artifact(
  "reminders",
  "Early checklist dashboard and reminder forms from the usability study",
  2048,
  1292
)

// Summarized from the two roles in IND 598 personas.fig.
function CarePersonas() {
  return (
    <figure className="rounded-lg bg-[#eee7f8] p-5 text-[#211b26] sm:p-7">
      <figcaption className="mb-4 text-xs font-bold uppercase tracking-wider text-[#593d60]">
        Persona summaries
      </figcaption>
      <dl className="grid gap-5">
        {[
          {
            Icon: RiGroupLine,
            role: "Primary caregiver",
            task: "Keep each child’s records together and track which doses have already been given.",
          },
          {
            Icon: RiStethoscopeLine,
            role: "Medical assistant",
            task: "Check current medicines, allergies and recent reports before the clinician enters the room.",
          },
        ].map(({ Icon, role, task }) => (
          <div key={role} className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
            <span className="row-span-2 rounded-full bg-white p-2.5 self-start text-[#593d60]">
              <Icon aria-hidden="true" />
            </span>
            <dt className="font-bold">{role}</dt>
            <dd className="!mt-0 text-sm !text-[#49434d]">{task}</dd>
          </div>
        ))}
      </dl>
    </figure>
  )
}

function MedicationComparison() {
  return (
    <figure className="rounded-lg bg-[var(--wash)] px-[6%] py-5 text-[#35243f]">
      <div className="grid grid-cols-2 gap-[6%]">
        <div>
          <div className="mb-3 text-center text-sm font-bold">Early wireframe</div>
          <StudyImage image={reminders} className={styles.phone}>
            <svg viewBox="0 0 634 1292" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
              <image href={reminders.src} width="2048" height="1292" />
            </svg>
          </StudyImage>
        </div>
        <div>
          <div className="mb-3 text-center text-sm font-bold">Figma prototype</div>
          <StudyImage image={medicines} className={styles.phone} />
        </div>
      </div>
      <figcaption className="mt-5 text-sm">
        Medicine list detail. The prototype groups doses by date and shows
        the time and pills on the next dose card.
      </figcaption>
    </figure>
  )
}

const hero = [
  screen("prescription-list", "Prescription list with verified records"),
  home,
  screen("lab-report", "Lab report with test status and doctor's notes"),
]

const processImages = [
  artifact(
    "affinity",
    "Interview affinity map grouped by activities, environments, interactions, objects and users",
    2048,
    1765
  ),
  <CarePersonas key="personas" />,
  artifact(
    "storyboard",
    "Storyboard of a caregiver setting up a medication reminder",
    2048,
    1143
  ),
  artifact(
    "appointments",
    "Appointment list, details and records wireframes",
    1644,
    1030
  ),
  <MedicationComparison key="comparison" />,
]

const sharing = artifact(
  "sharing",
  "Profile sharing controls for individual record categories",
  610,
  705
)

const decisionImages = [
  artifact("documents", "Document categories and appointment cards", 605, 894),
  artifact("test-status", "In-progress and completed lab test cards", 708, 472),
  // Profile and Account Settings excerpts from Figure 9 of the project report.
  artifact(
    "profile-controls",
    "Profile actions and account settings for privacy, sharing and permissions",
    576,
    496
  ),
  artifact(
    "discreet",
    "Storyboard showing a discreet reminder in public",
    1024,
    523
  ),
]

const system = artifact(
  "design-system",
  "Figma design system: color palette, DM Sans and DM Serif Display type scales, and spacing from 8 to 24 pixels",
  2058,
  2090
)
const dose = artifact(
  "dose",
  "Medication reminder card with time and dosage illustrations",
  704,
  482
)
const navigation = artifact(
  "navigation",
  "Home, Medicines, Timeline and Profiles navigation bar",
  720,
  146
)

// Viewports into the original Figma exports, in source pixels.
const buttonSamples = [
  { source: home, viewBox: "62 510 596 84", height: 79, y: 24 },
  { source: sharing, viewBox: "27 609 560 73", height: 73, y: 123 },
  { source: decisionImages[0], viewBox: "44 526 519 71", height: 77, y: 216 },
  { source: home, viewBox: "30 1570 660 104", height: 88, y: 313 },
]

function ButtonSamples() {
  return (
    <StudyImage
      image={{
        alt: "View Details, Save and Share, appointment details and SOS buttons",
        width: 620,
        height: 425,
      }}
    >
      <svg
        viewBox="0 0 620 425"
        className="block w-full bg-white"
        aria-hidden="true"
      >
        {buttonSamples.map(({ source, viewBox, height, y }) => (
          <svg
            key={viewBox}
            x="30"
            y={y}
            width="560"
            height={height}
            viewBox={viewBox}
            preserveAspectRatio="none"
            overflow="hidden"
          >
            <image
              href={source.src}
              width={source.width}
              height={source.height}
            />
          </svg>
        ))}
      </svg>
    </StudyImage>
  )
}

// Desktop: 390 x 804 frames with the two side phones 300 units lower.
// Portrait: center the report above Home and All Lab Tests with a 56-unit gap.
const routes = [
  {
    desktop: "M195 931 V936 Q195 948 207 948 H385 C555 948 660 838 880 838",
    mobile:
      "M195 1491 V1496 Q195 1508 207 1508 H388 C456 1508 430 1398 491 1398",
  },
  {
    desktop: "M922 462 C837 462 871 402 820 402",
    mobile: "M829 1022 H867 Q886 1022 886 998 V884 C886 791 740 710 625 710",
  },
  {
    desktop: "M343 645 C445 645 380 531 446 531",
    mobile: "M343 1205 H390 Q414 1205 414 1181 V906 C414 857 375 844 375 797",
  },
]

function FlowArrows({ stacked }: { stacked: boolean }) {
  const id = stacked ? "lab-down" : "lab-across"
  return (
    <svg
      aria-hidden="true"
      className={stacked ? styles.stackedRoutes : styles.rowRoutes}
      viewBox={stacked ? "0 0 876 1664" : "0 0 1266 1104"}
      fill="none"
      stroke="currentColor"
      strokeWidth={stacked ? 5 : 3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <marker
          id={`${id}-start`}
          markerWidth="5"
          markerHeight="5"
          refX="2.5"
          refY="2.5"
        >
          <circle
            cx="2.5"
            cy="2.5"
            r="1.8"
            fill="currentColor"
            stroke="white"
            strokeWidth=".65"
          />
        </marker>
        <marker
          id={id}
          markerWidth="7"
          markerHeight="7"
          refX="5"
          refY="3.5"
          orient="auto"
        >
          <path d="M2 1 L5 3.5 L2 6" strokeWidth="1.2" />
        </marker>
      </defs>
      {routes.map(({ desktop, mobile }) => (
        <path
          key={desktop}
          d={stacked ? mobile : desktop}
          markerStart={`url(#${id}-start)`}
          markerEnd={`url(#${id})`}
        />
      ))}
    </svg>
  )
}

function PrototypePhones({ flow }: { flow: ScreenDesign }) {
  // The diagram's connectors are baked into the PNG. Use the matching
  // dashboard cards where a connector crosses the first two test results.
  const dashboard = `${root}/healthcare-phone-mockup-v2.png`
  return (
    <StudyImage
      image={{
        ...flow,
        alt: "From Home, Lab Tests opens All Lab Tests. The thyroid test on either screen opens the lab report.",
      }}
      className={styles.prototypePhones}
    >
      {["home", "tests", "report"].map((step) => (
        <svg
          key={step}
          data-step={step}
          viewBox="106 68 780 1608"
          aria-hidden="true"
        >
          <PrototypeLayer src={dashboard} />
          {step !== "home" && (
            <svg
              x="144"
              y="102"
              width="704"
              height="1536"
              overflow="hidden"
              style={{ borderRadius: "14% / 6.4%" }}
            >
              <image
                href={flow.src}
                width={flow.width}
                height={flow.height}
                x={step === "tests" ? -2228 : -1336}
                y={step === "tests" ? -1256 : -346}
              />
              {step === "tests" ? (
                <svg
                  y="192"
                  width="704"
                  height="360"
                  viewBox="144 700 704 360"
                  overflow="hidden"
                >
                  <PrototypeLayer src={dashboard} />
                </svg>
              ) : (
                <rect y="940" width="704" height="500" fill="white" />
              )}
            </svg>
          )}
        </svg>
      ))}
      <FlowArrows stacked={false} />
      <FlowArrows stacked />
    </StudyImage>
  )
}

export function HealthcareStudy({ study }: { study: CaseStudy }) {
  return (
    <VisualStudy
      study={study}
      hero={
        <div className={styles.fan}>
          {hero.map((image) => (
            <StudyImage
              key={image.src}
              image={image}
              className={styles.phone}
              sizes="260px"
              priority
            />
          ))}
        </div>
      }
      processImages={processImages}
      prototypePreview={
        study.screenDesigns?.[0] && (
          <PrototypePhones flow={study.screenDesigns[0]} />
        )
      }
      decisionImages={decisionImages}
      featuredDecision={
        <div className={styles.system}>
          <div>
            <StudyImage image={system} />
            <StudyImage image={navigation} />
          </div>
          <div>
            <StudyImage image={dose} />
            <ButtonSamples />
          </div>
        </div>
      }
      outcomeImages={
        <figure className="rounded-lg bg-[var(--mint)] p-[6%] text-[#213c36]">
          <div className="grid grid-cols-2 items-center gap-[5%]">
            <div>
              <StudyImage image={home} className="overflow-hidden rounded-xl shadow-md" />
            </div>
            <div className="grid gap-3">
              <strong className="text-sm">Sharing controls</strong>
              <StudyImage image={sharing} className="overflow-hidden rounded-lg shadow-sm" />
              <span className="text-sm">Caregivers can choose which records to share.</span>
            </div>
          </div>
          <figcaption className="mt-5 text-sm">
            The dashboard puts SOS below upcoming events. The walkthrough
            participant recognized the button immediately.
          </figcaption>
        </figure>
      }
    />
  )
}

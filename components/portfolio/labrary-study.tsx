import { RiArrowRightUpLine } from "@remixicon/react"

import { Button } from "@/components/ui/button"
import { labrary } from "@/lib/content/portfolio"
import { LabraryComparison } from "./labrary-comparison"
import { StudyImage } from "./study-image"
import styles from "./visual-study.module.css"

const screens = {
  home: "LABrary home with separate checkout and return actions",
  inventory: "Inventory showing equipment out and available",
  volunteer: "Volunteer information and project details before equipment selection",
  return: "Return equipment by searching for a volunteer by name or email",
  history: "History with no checkout or return records yet",
}

function Phone({ name, priority }: { name: keyof typeof screens; priority?: boolean }) {
  return (
    <StudyImage
      className={styles.phone}
      image={{
        src: `/work/labrary/${name}.webp`,
        alt: screens[name],
        width: 388,
        height: 842,
      }}
      priority={priority}
    />
  )
}

export function LabraryStudy() {
  return (
    <article className={styles.study}>
      <header className={styles.hero}>
        <div className={styles.heading}>
          <span>Mobile app proposal</span>
          <h1>{labrary.title}</h1>
          <p>{labrary.summary}</p>
          <p>
            I designed a mobile prototype that puts two choices on the home
            screen: check out equipment or return it.
          </p>
          <Button asChild size="lg" className="mt-6">
            <a href={labrary.prototypeHref} target="_blank" rel="noreferrer">
              View original in Figma
              <RiArrowRightUpLine aria-hidden="true" />
            </a>
          </Button>
        </div>
        <div className={styles.fan} style={{ background: "#def1fb" }}>
          <Phone name="inventory" priority />
          <Phone name="home" priority />
          <Phone name="volunteer" priority />
        </div>
      </header>

      <dl className={styles.facts}>
        <div>
          <dt>My role</dt>
          <dd>Solo UX designer for the app prototype</dd>
        </div>
        <div>
          <dt>Audience</dt>
          <dd>Community volunteers and equipment managers</dd>
        </div>
        <div>
          <dt>Scope</dt>
          <dd>Figma Make prototype with simulated inventory from a spreadsheet</dd>
        </div>
      </dl>

      <section className={`${styles.pair} items-center`}>
        <div className={styles.heading}>
          <span>Checking out equipment</span>
          <h2>Is a water level meter available?</h2>
          <p>
            A volunteer can check inventory before entering any personal
            information. Each row shows how many units are out and how many
            are available to borrow.
          </p>
          <p>
            To borrow a meter, the volunteer starts a checkout from Home,
            enters their contact details and project purpose, then selects
            the equipment.
          </p>
        </div>
        <div className={styles.phones}>
          <Phone name="inventory" />
          <Phone name="volunteer" />
        </div>
      </section>

      <section className={`${styles.pair} items-center`}>
        <div className={styles.heading}>
          <span>Returning equipment</span>
          <h2>Find the loan by volunteer</h2>
          <p>
            When the meter comes back, the person handling the return can
            search for the volunteer by name or email. The return screen only
            looks for active checkouts.
          </p>
          <p>
            History serves a different purpose: looking back at checkouts
            and returns. The screens show how each view looks before the
            first loan.
          </p>
        </div>
        <div className={styles.phones} style={{ background: "var(--wash)" }}>
          <Phone name="return" />
          <Phone name="history" />
        </div>
      </section>

      <section>
        <header className={styles.heading}>
          <span>Community center feedback</span>
          <h2>What the team wanted to know next</h2>
          <p>
            Reviewers wanted volunteers of all ages to understand the first
            step, even if they rarely use mobile apps. They also asked for
            more information to help staff plan equipment loans.
          </p>
        </header>
        <dl className={styles.facts}>
          <div>
            <dt>Where and when?</dt>
            <dd>
              Stock varies by LABrary. Staff requested a location selector
              and a booking calendar with pickup and return dates.
            </dd>
          </div>
          <div>
            <dt>How do I use it?</dt>
            <dd>
              Photos would help volunteers identify the right tool. Reviewers
              also wanted instructions or a video alongside each description.
            </dd>
          </div>
          <div>
            <dt>Who benefits?</dt>
            <dd>
              One checkout might serve an entire class. The team wanted to
              count participants alongside loans by site and demand for each
              item to guide future purchases.
            </dd>
          </div>
        </dl>
      </section>

      <section id="revisions" className="scroll-mt-24">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-5">
          <div className={styles.heading}>
            <span>After the review</span>
            <h2>How the feedback changed LABrary</h2>
          </div>
          <Button asChild size="lg">
            <a href={labrary.revisedHref} target="_blank" rel="noreferrer">
              View revision in Figma
              <RiArrowRightUpLine aria-hidden="true" />
            </a>
          </Button>
        </header>
        <LabraryComparison />
      </section>

      <section>
        <div className={`${styles.heading} ${styles.problem}`}>
          <span>Open question</span>
          <h2>What happens when two people request the last meter?</h2>
          <p>
            The prototype uses simulated inventory. Before connecting it to
            live stock, the team still needs to decide when a request reserves
            a meter and what the second volunteer sees if it’s no longer available.
          </p>
        </div>
      </section>
    </article>
  )
}

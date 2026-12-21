"use client"

import { useState } from "react"
import { ScrollablePhone } from "./attendee-screens"
import { StudyImage } from "./study-image"
import study from "./visual-study.module.css"
import styles from "./labrary-comparison.module.css"

const changes = [
  {
    name: "Home",
    file: "home",
    title: "Which LABrary is lending the equipment?",
    before: "The home screen offered checkout and return without identifying a LABrary.",
    after: "I added a LABrary selector and a site snapshot. Staff can compare checkouts across three locations and see how many items went out and how many people a site reached.",
    original: "Checkout and return actions",
    revised: "LABrary selector, site snapshot and checkouts by location",
    height: 1039,
  },
  {
    name: "Inventory",
    file: "inventory",
    title: "Which tools are in demand?",
    before: "The table showed how many meters were out and how many remained. It couldn’t tell staff how often volunteers requested one.",
    after: "I added a photo, category and request count to each item. Staff can now compare demand with the number of units available at the selected LABrary.",
    original: "Equipment table with out and available counts",
    revised: "Equipment cards with photos, categories, stock and requests",
    height: 842,
  },
  {
    name: "Checkout",
    file: "volunteer",
    title: "One loan can serve a whole class",
    before: "Volunteers described their project and gave a date and time. Staff had no estimate of the group size or when the equipment would come back.",
    after: "I added the borrowing location, expected number of people reached and anticipated return date. The form now distinguishes pickup from return, and the headcount is an estimate.",
    original: "Volunteer details, project purpose, date and time",
    revised: "Borrowing location, expected reach, pickup and anticipated return",
    height: 1109,
  },
  {
    name: "History",
    file: "history",
    title: "A calendar alongside the list",
    before: "The original history screen offered a single view of checkouts and returns.",
    after: "I added a choice between Calendar and List so staff can look at loans by date. Both examples show the empty state before the first checkout.",
    original: "Empty transaction history",
    revised: "Empty history with Calendar and List options",
    height: 842,
  },
]

export function LabraryComparison() {
  const [change, select] = useState(changes[0])
  const revised = {
    src: `/work/labrary/revised-${change.file}.webp`,
    alt: `Revised: ${change.revised}`,
    width: 388,
    height: change.height,
  }

  return (
    <div className={styles.comparison}>
      <div>
        <div className={styles.options} role="group" aria-label="Compare screens">
          {changes.map((item) => (
            <button
              type="button"
              key={item.file}
              aria-pressed={item === change}
              onClick={() => select(item)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <h3>{change.title}</h3>
          <p>{change.before}</p>
          <p>{change.after}</p>
        </div>
      </div>
      <div className={styles.screens} key={change.file}>
        <figure>
          <figcaption>Original</figcaption>
          <StudyImage
            className={study.phone}
            image={{
              src: `/work/labrary/${change.file}.webp`,
              alt: `Original: ${change.original}`,
              width: 388,
              height: 842,
            }}
          />
        </figure>
        <figure>
          <figcaption>Revised</figcaption>
          {change.height > 842 ? (
            <ScrollablePhone image={revised} />
          ) : (
            <StudyImage className={study.phone} image={revised} />
          )}
        </figure>
      </div>
    </div>
  )
}

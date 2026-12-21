"use client"

import { type ReactNode, useState } from "react"
import { RiTicket2Line } from "@remixicon/react"
import type { ScreenDesign } from "@/lib/content/portfolio"
import { AttendeeScreens } from "./attendee-screens"
import styles from "./visual-study.module.css"

const passes = [
  {
    name: "Single day",
    dates: "March 5, 6 or 7, 2027",
    prices: { VIP: "$1,200", "Lawn 1": "$500", "Lawn 2": "$300" },
  },
  {
    name: "Full Festival Pass",
    dates: "March 5–7, 2027",
    prices: { VIP: "$3,000", "Lawn 1": "$1,300" },
  },
]

export function FestivalTicketComparison({
  children,
  screens,
}: {
  children: ReactNode
  screens: [ScreenDesign, ScreenDesign]
}) {
  const [selected, setSelected] = useState(0)
  const pass = passes[selected]

  return (
    <div className={`${styles.pair} items-center`}>
      <div className="space-y-6">
        {children}
        <figure className="min-w-0 overflow-hidden rounded-lg border-2 border-foreground bg-background shadow-[4px_4px_var(--foreground)]">
          <figcaption className="flex items-center gap-3 border-b-2 border-foreground bg-[#ffdae5] px-4 py-3 font-semibold">
            <RiTicket2Line aria-hidden="true" />
            Phoenix ticket options
          </figcaption>
          <div className="space-y-4 p-4 sm:p-6">
            <div
              role="group"
              aria-label="Pass duration"
              className="grid grid-cols-2 rounded-lg bg-primary/10 p-1"
            >
              {passes.map(({ name }, index) => (
                <button
                  type="button"
                  key={name}
                  aria-pressed={selected === index}
                  onClick={() => setSelected(index)}
                  className="min-h-11 cursor-pointer rounded-md px-1 text-sm font-bold hover:text-primary aria-pressed:bg-primary aria-pressed:text-white"
                >
                  {name}
                </button>
              ))}
            </div>
            <div aria-live="polite" aria-atomic="true">
              <p className="flex flex-wrap justify-between gap-1 border-b border-dashed border-foreground/40 pb-3 text-sm text-muted-foreground">
                <span>{pass.dates}</span>
                <span>Per person</span>
              </p>
              <dl className="mt-3 min-h-[calc(3lh+1rem)] space-y-2">
                {Object.entries(pass.prices).map(([section, price]) => (
                  <div key={section} className="flex justify-between gap-2">
                    <dt>{section}</dt>
                    <dd className="font-semibold tabular-nums">
                      {price}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </figure>
      </div>
      <AttendeeScreens slides={[[screens[selected]]]} title={pass.name} />
    </div>
  )
}

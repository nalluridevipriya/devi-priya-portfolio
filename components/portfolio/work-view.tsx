"use client"

import { useState, type ReactNode } from "react"
import {
  RiFolder3Fill,
  RiLayoutGridFill,
  RiLayoutLeftLine,
  RiListUnordered,
} from "@remixicon/react"

import styles from "./work-showcase.module.css"

const layouts = {
  explorer: { icon: RiLayoutLeftLine, label: "Interactive preview" },
  grid: { icon: RiLayoutGridFill, label: "Grid view" },
  list: { icon: RiListUnordered, label: "List view" },
}

export function WorkView({
  heading,
  explorer,
  children,
}: {
  heading?: string
  explorer?: ReactNode
  children: ReactNode
}) {
  const [layout, setLayout] = useState<keyof typeof layouts>(
    explorer ? "explorer" : "grid"
  )
  if (!heading && !explorer) {
    return <div className={styles.grid}>{children}</div>
  }

  const exploring = layout === "explorer"
  return (
    <div
      className={
        exploring ? styles.explorer : heading ? styles.window : undefined
      }
    >
      <div className={styles.toolbar}>
        {heading && (
          <h2 className={styles.heading}>
            {!exploring && <RiFolder3Fill aria-hidden="true" />}
            {heading}
          </h2>
        )}
        <div
          role="group"
          aria-label="Project layout"
          className={styles.switcher}
        >
          {(["explorer", "grid", "list"] as const).map((mode) => {
            if (mode === "explorer" && !explorer) return null
            const { icon: Icon, label } = layouts[mode]
            return (
              <button
                key={mode}
                type="button"
                aria-label={label}
                title={label}
                aria-pressed={layout === mode}
                onClick={() => setLayout(mode)}
              >
                <Icon size={20} aria-hidden="true" />
              </button>
            )
          })}
        </div>
      </div>
      {exploring ? explorer : <div className={styles[layout]}>{children}</div>}
    </div>
  )
}

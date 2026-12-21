"use client"

import { useState, type ReactNode } from "react"
import styles from "./studio-lamp.module.css"

export function StudioLamp({ children }: { children: ReactNode }) {
  const [pinned, setPinned] = useState(false)
  const [preview, setPreview] = useState(false)

  return (
    <figure className={styles.studio}>
      <button
        type="button"
        className={styles.lamp}
        aria-label="Keep desk lamp on"
        aria-pressed={pinned}
        data-lit={pinned || preview}
        onPointerEnter={(event) => setPreview(event.pointerType === "mouse")}
        onPointerLeave={() => setPreview(false)}
        onClick={() => {
          setPreview(false)
          setPinned((current) => !current)
        }}
      >
        {children}
      </button>
      <figcaption>From floor plans to user flows</figcaption>
    </figure>
  )
}

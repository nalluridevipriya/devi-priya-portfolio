"use client"

import { useState } from "react"
import Image from "next/image"
import { RiArrowLeftSLine, RiArrowRightSLine } from "@remixicon/react"

import type { ScreenDesign } from "@/lib/content/portfolio"
import { StudyImage } from "./study-image"
import styles from "./festival-admin.module.css"

export function FestivalScreenGallery({
  title,
  screens,
}: {
  title: string
  screens: ScreenDesign[]
}) {
  const [active, setActive] = useState(0)
  const selected = screens[active]

  function step(direction: number) {
    setActive((index) => (index + direction + screens.length) % screens.length)
  }

  return (
    <div role="group" aria-label={`${title} wireframes`}>
      <div className={styles.stage}>
        <StudyImage
          key={selected.src}
          image={selected}
          className={styles.preview}
        />
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          aria-label="Previous screen"
          title="Previous screen"
          onClick={() => step(-1)}
        >
          <RiArrowLeftSLine aria-hidden="true" />
        </button>
        {screens.map(({ src, alt, width, height }, index) => (
          <button
            type="button"
            className={styles.thumb}
            key={src}
            aria-label={alt}
            title={alt}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            <Image
              src={src}
              alt=""
              width={width}
              height={height}
              sizes="80px"
            />
          </button>
        ))}
        <button
          type="button"
          aria-label="Next screen"
          title="Next screen"
          onClick={() => step(1)}
        >
          <RiArrowRightSLine aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import Image from "next/image"

import type { HeroPhoto, SiteProfile } from "@/lib/content/portfolio"
import styles from "./home-hero.module.css"

type HomeHeroProps = {
  name: SiteProfile["name"]
  photos: HeroPhoto[]
}

function Snapshots({ photos }: Pick<HomeHeroProps, "photos">) {
  const [index, setIndex] = useState(0)
  return (
    <button
      className={styles.stack}
      type="button"
      onClick={() => setIndex((current) => (current + 1) % photos.length)}
      aria-label="Show next photo of Devi"
      title="Next photo"
    >
      <span className={styles.print} key={index}>
        <span className={styles.photo}>
          <Image
            src={photos[index].src}
            alt={photos[index].alt}
            fill
            sizes="220px"
            loading="eager"
            draggable={false}
          />
        </span>
        <span className={styles.caption}>That’s me!</span>
      </span>
      <Image
        src="/hero/daisy.webp"
        alt=""
        width={100}
        height={100}
        className={styles.daisy}
      />
      <span className="sr-only" aria-live="polite">
        {photos[index].alt}
      </span>
    </button>
  )
}

export function HomeHero({ name, photos }: HomeHeroProps) {
  const [first, middle] = name.split(" ")
  return (
    <section className={styles.hero}>
      <div className={styles.intro}>
        <h1 aria-label={`Hi, I’m ${name}`}>
          <span className={styles.greeting}>Hi, I’m</span>
          {first} <em>{middle}</em>
        </h1>
        <p>
          I’m a <strong>UX designer</strong> with a background in spatial
          design.{" "}
          <span>
            I turn complex workflows into clear, intuitive experiences.
          </span>
        </p>
      </div>
      {photos.length > 0 && <Snapshots photos={photos} />}
      <a href="#work" className={styles.computer}>
        <Image
          src="/hero/computer.webp"
          alt=""
          width={520}
          height={520}
          loading="eager"
          draggable={false}
        />
        <span className={styles.annotation}>
          <Image src="/hero/arrow.webp" width={64} height={64} alt="" />
          My files
        </span>
      </a>
      <Image
        className={styles.star}
        src="/hero/star.webp"
        alt=""
        width={76}
        height={76}
      />
    </section>
  )
}

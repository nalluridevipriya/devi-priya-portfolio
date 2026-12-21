import Image from "next/image"

import type { FestivalProject } from "@/lib/content/portfolio"
import styles from "./work-showcase.module.css"

export function FestivalArtwork({ project }: { project: FestivalProject }) {
  if (project.experience === "attendee") {
    return ["event.webp", "home.webp", "vip-ticket.svg"].map((screen) => (
      <div className={styles.phone} key={screen}>
        <Image
          src={`/work/music-festival/attendee/${screen}`}
          fill
          alt=""
          sizes="(max-width: 700px) 28vw, 190px"
          className="object-cover object-top"
        />
      </div>
    ))
  }

  return (
    <div className={styles.desktop}>
      <Image
        src="/work/music-festival/admin/dashboard.webp"
        alt=""
        fill
        className="object-cover object-top"
        sizes="(max-width: 700px) 88vw, 530px"
      />
      <div className={styles.festivalBrand}>
        <Image src="/work/music-festival/wordmark.svg" alt="" fill className="object-contain" />
      </div>
    </div>
  )
}

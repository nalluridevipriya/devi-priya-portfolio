"use client"

import Image from "next/image"
import { useState } from "react"
import { RiArrowLeftRightLine } from "@remixicon/react"

export function AboutScreens() {
  const [wireframe, setWireframe] = useState(false)
  const label = wireframe ? "Show final ticket design" : "Show ticket wireframe"

  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={() => setWireframe(!wireframe)}
      className="group relative block aspect-[4/5] w-full cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-primary"
    >
      {["wire-day", "day"].map((screen) => {
        const front = wireframe === (screen === "wire-day")
        return (
          <span
            key={screen}
            className={`absolute top-1/2 left-1/2 aspect-[46/100] w-[51%] overflow-hidden rounded-[15%/7%] border-[3px] border-foreground bg-white shadow-lg motion-safe:transition-transform motion-safe:duration-500 ${
              front
                ? "z-10 -translate-x-[13%] -translate-y-[46%] rotate-6"
                : "-translate-x-[87%] -translate-y-[55%] -rotate-6 scale-95"
            }`}
          >
            <Image
              src={`/work/music-festival/attendee/${screen}.webp`}
              alt=""
              fill
              sizes="180px"
              className="object-cover object-top"
            />
          </span>
        )
      })}
      <span className="absolute bottom-[6%] left-[15%] grid size-11 place-items-center rounded-full border bg-background text-primary shadow-sm group-hover:bg-primary group-hover:text-white">
        <RiArrowLeftRightLine size={21} aria-hidden="true" />
      </span>
    </button>
  )
}

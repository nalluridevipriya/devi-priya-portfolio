"use client"

import Image from "next/image"
import { useEffect, useId, useRef, useState, type RefObject } from "react"
import {
  RiArrowDownLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiArrowUpLine,
  RiCloseLine,
  RiZoomInLine,
} from "@remixicon/react"

import type { ScreenDesign } from "@/lib/content/portfolio"
import { StudyImage } from "./study-image"
import styles from "./visual-study.module.css"
import app from "./festival-attendee.module.css"

function scrollProgress(view: HTMLDivElement) {
  const max = view.scrollHeight - view.clientHeight
  if (max <= 0) return 0
  // Zoomed browsers round the heights but report fractional scroll offsets.
  return view.scrollTop >= max - 2 ? 1 : Math.max(0, view.scrollTop / max)
}

function PhoneFrame({
  image,
  phone,
  onEnlarge,
}: {
  image: ScreenDesign
  phone: RefObject<HTMLDivElement | null>
  onEnlarge?: () => void
}) {
  const id = useId()
  const [progress, setProgress] = useState(0)
  const atEnd = progress === 1
  const label = atEnd ? "Back to top of preview" : "Scroll down in preview"

  useEffect(() => {
    const view = phone.current!
    function update() {
      setProgress(scrollProgress(view))
    }
    const observer = new ResizeObserver(update)
    observer.observe(view)
    view.addEventListener("scroll", update)
    return () => {
      observer.disconnect()
      view.removeEventListener("scroll", update)
    }
  }, [phone])

  function scrollPreview() {
    const view = phone.current!
    view.scrollTo({
      top: atEnd ? 0 : view.scrollTop + view.clientHeight * 0.8,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    })
  }

  const screen = (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      unoptimized
      draggable={false}
    />
  )

  return (
    <div className={app.preview}>
      <div
        id={id}
        ref={phone}
        className={`${styles.phone} ${app.scrollPhone}`}
        role="region"
        aria-label={`Scrollable preview: ${image.alt}`}
        tabIndex={0}
      >
        {onEnlarge ? (
          <button
            type="button"
            className={styles.image}
            aria-label={`Enlarge: ${image.alt}`}
            aria-haspopup="dialog"
            title="Enlarge phone preview"
            onClick={onEnlarge}
          >
            {screen}
            <span className={styles.expand} aria-hidden="true">
              <RiZoomInLine size={20} />
            </span>
          </button>
        ) : (
          screen
        )}
        <div
          aria-hidden="true"
          className={app.phoneNav}
          style={{ backgroundImage: `url("${image.src}")` }}
        />
      </div>
      <div className={app.scrollCue}>
        <div className={app.track} aria-hidden="true">
          <span style={{ transform: `translateY(${progress * 200}%)` }} />
        </div>
        <button
          type="button"
          title={label}
          aria-label={label}
          aria-controls={id}
          onClick={scrollPreview}
        >
          {atEnd ? <RiArrowUpLine size={20} /> : <RiArrowDownLine size={20} />}
        </button>
      </div>
    </div>
  )
}

// Match the visible section across phone sizes, even when their pixel heights differ.
function syncPosition(from: HTMLDivElement, to: HTMLDivElement) {
  to.scrollTop = scrollProgress(from) * (to.scrollHeight - to.clientHeight)
}

export function ScrollablePhone({ image }: { image: ScreenDesign }) {
  const inline = useRef<HTMLDivElement>(null)
  const enlarged = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  function open() {
    dialog.current!.showModal()
    syncPosition(inline.current!, enlarged.current!)
  }

  function close() {
    syncPosition(enlarged.current!, inline.current!)
    dialog.current!.close()
  }

  return (
    <>
      <PhoneFrame image={image} phone={inline} onEnlarge={open} />
      <dialog
        ref={dialog}
        className={`${styles.viewer} ${app.phoneViewer}`}
        aria-label={image.alt}
        onCancel={(event) => {
          event.preventDefault()
          close()
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
      >
        <PhoneFrame image={image} phone={enlarged} />
        <button
          type="button"
          className={app.close}
          title="Close"
          aria-label="Close"
          onClick={close}
        >
          <RiCloseLine />
        </button>
      </dialog>
    </>
  )
}

function PreviewControls({
  labels,
  index,
  select,
}: {
  labels: string[]
  index: number
  select: (index: number) => void
}) {
  if (labels.length < 2) return null
  return (
    <div className={app.controls}>
      <button
        type="button"
        title="Previous screens"
        aria-label="Previous screens"
        onClick={() => select((index + labels.length - 1) % labels.length)}
      >
        <RiArrowLeftSLine aria-hidden="true" />
      </button>
      {labels.map((label, i) => (
        <button
          key={label}
          type="button"
          title={label}
          aria-label={label}
          aria-pressed={i === index}
          onClick={() => select(i)}
        />
      ))}
      <button
        type="button"
        title="Next screens"
        aria-label="Next screens"
        onClick={() => select((index + 1) % labels.length)}
      >
        <RiArrowRightSLine aria-hidden="true" />
      </button>
    </div>
  )
}

export function AttendeeScreens({
  slides,
  title,
  details = false,
}: {
  slides: ScreenDesign[][]
  title: string
  details?: boolean
}) {
  const [index, setIndex] = useState(0)

  return (
    <div
      role="group"
      aria-label={title}
      className={details ? app.details : app.gallery}
    >
      <div className={details ? app.artwork : app.phones} aria-live="polite">
        {slides[index].map((image) => {
          if (!details && image.height / image.width > 1912 / 880) {
            return <ScrollablePhone key={image.src} image={image} />
          }
          return (
            <StudyImage
              key={image.src}
              image={image}
              unoptimized
              className={details ? undefined : styles.phone}
            />
          )
        })}
      </div>
      <PreviewControls
        labels={slides.map((slide) =>
          slide.map((image) => image.alt).join(", ")
        )}
        index={index}
        select={setIndex}
      />
    </div>
  )
}

export function AttendeeDetails({ slides }: { slides: ScreenDesign[][] }) {
  return <AttendeeScreens slides={slides} title="Component details" details />
}

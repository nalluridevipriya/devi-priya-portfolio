"use client"

import { PrototypeImage } from "./prototype-image"
import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import {
  RiCloseLine,
  RiFullscreenLine,
  RiZoomInLine,
  RiZoomOutLine,
} from "@remixicon/react"

import type { ScreenDesign } from "@/lib/content/portfolio"
import styles from "./visual-study.module.css"

const scales = [1, 1.5, 2, 3, 4, 6, 8]

export function StudyImage({
  image,
  children,
  className,
  priority = false,
  unoptimized = false,
  sizes = "(max-width: 760px) 95vw, 640px",
}: {
  image:
    ScreenDesign | { alt: string; width: number; height: number; src?: never }
  children?: ReactNode
  className?: string
  priority?: boolean
  unoptimized?: boolean
  sizes?: string
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const canvas = useRef<HTMLDivElement>(null)
  const fullImage = useRef<HTMLDivElement>(null)
  const focus = useRef({ x: 0.5, y: 0.5 })
  const [level, setLevel] = useState(0)
  const { src, alt, width, height } = image
  const vector = src?.endsWith(".svg")
  // Keep the original pixels for UI details; resize only large boards and long pages.
  const original =
    unoptimized ||
    vector ||
    src?.endsWith(".webp") ||
    width * height <= 2_400_000
  const fit = `min(100cqw, ${(100 * width) / height}cqh${vector ? "" : `, ${width}px`})`

  // Keep the same part of the artwork in view when the size changes.
  function zoom(next: number, x?: number, y?: number) {
    const rect = fullImage.current!.getBoundingClientRect()
    const view = canvas.current!.getBoundingClientRect()
    focus.current = {
      x: ((x ?? view.left + view.width / 2) - rect.left) / rect.width,
      y: ((y ?? view.top + view.height / 2) - rect.top) / rect.height,
    }
    setLevel(next)
  }

  useLayoutEffect(() => {
    const view = canvas.current!
    const img = fullImage.current!
    view.scrollTo(
      img.offsetWidth * focus.current.x - view.clientWidth / 2,
      img.offsetHeight * focus.current.y - view.clientHeight / 2
    )
  }, [level])

  return (
    <>
      <button
        type="button"
        className={`${styles.image} ${className ?? ""}`}
        aria-label={`Enlarge: ${alt}`}
        aria-haspopup="dialog"
        title="Enlarge image"
        onClick={() => dialog.current?.showModal()}
      >
        {children ??
          (src && (
            <PrototypeImage
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes={original ? undefined : sizes}
              quality={original ? undefined : 95}
              priority={priority}
              unoptimized={original}
            />
          ))}
        <span className={styles.expand} aria-hidden="true">
          <RiZoomInLine size={20} />
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        className={styles.viewer}
        onClose={() => setLevel(0)}
      >
        <div className={styles.tools}>
          <button
            type="button"
            aria-label="Zoom out"
            title="Zoom out"
            disabled={level === 0}
            onClick={() => zoom(level - 1)}
          >
            <RiZoomOutLine />
          </button>
          <output>{scales[level] * 100}%</output>
          <button
            type="button"
            aria-label="Zoom in"
            title="Zoom in"
            disabled={level === scales.length - 1}
            onClick={() => zoom(level + 1)}
          >
            <RiZoomInLine />
          </button>
          <button
            type="button"
            aria-label="Fit to screen"
            title="Fit to screen"
            onClick={() => zoom(0)}
          >
            <RiFullscreenLine />
          </button>
          <button
            type="button"
            aria-label="Close"
            title="Close"
            onClick={() => dialog.current?.close()}
          >
            <RiCloseLine />
          </button>
        </div>
        <div
          ref={canvas}
          className={styles.canvas}
          onClick={(event) => {
            if (event.target === event.currentTarget) dialog.current?.close()
            else if (!level) zoom(2, event.clientX, event.clientY)
          }}
          onPointerDown={(event) => {
            if (
              level &&
              event.pointerType === "mouse" &&
              event.button === 0 &&
              fullImage.current?.contains(event.target as Node)
            ) {
              fullImage.current.setPointerCapture(event.pointerId)
            }
          }}
          onPointerMove={(event) => {
            if (
              event.pointerType === "mouse" &&
              fullImage.current?.hasPointerCapture(event.pointerId)
            ) {
              event.currentTarget.scrollBy(-event.movementX, -event.movementY)
            }
          }}
        >
          <div
            ref={fullImage}
            className={styles.artwork}
            style={{
              width: `calc(${fit} * ${scales[level]})`,
              cursor: level ? "grab" : "zoom-in",
            }}
          >
            {src ? (
              <PrototypeImage
                src={src}
                alt={alt}
                width={width}
                height={height}
                unoptimized
                draggable={false}
              />
            ) : (
              children
            )}
          </div>
        </div>
      </dialog>
    </>
  )
}

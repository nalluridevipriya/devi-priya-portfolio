import Link from "next/link"
import { RiArrowRightUpLine } from "@remixicon/react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { AboutSectionContent, AboutTextSegment } from "@/lib/content/portfolio"

type AboutSectionProps = {
  content: AboutSectionContent
  resumeHref: string
  className?: string
}

function AboutParagraph({
  segments,
  variant = "default",
  isGreeting = false,
}: {
  segments: AboutTextSegment[]
  variant?: "default" | "note"
  isGreeting?: boolean
}) {
  const emphasisClass = variant === "note" ? undefined : "text-foreground"

  return (
    <p
      className={cn(
        variant === "note"
          ? isGreeting
            ? "about-sticky-note-text about-sticky-note-greeting"
            : "about-sticky-note-text"
          : "text-base leading-8 text-muted-foreground sm:text-lg sm:leading-8"
      )}
    >
      {segments.map((segment, index) => {
        if (segment.bold && segment.italic) {
          return (
            <strong key={index} className={cn("font-semibold italic", emphasisClass)}>
              {segment.text}
            </strong>
          )
        }

        if (segment.italic) {
          return (
            <em key={index} className={cn("italic", emphasisClass)}>
              {segment.text}
            </em>
          )
        }

        if (segment.bold) {
          return (
            <strong key={index} className={cn("font-semibold", emphasisClass)}>
              {segment.text}
            </strong>
          )
        }

        return <span key={index}>{segment.text}</span>
      })}
    </p>
  )
}

export function AboutSection({ content, resumeHref, className }: AboutSectionProps) {
  return (
    <section
      id="about"
      className={cn(
        "grid gap-10 overflow-visible lg:grid-cols-[1.35fr_0.65fr] lg:items-center lg:gap-14",
        className
      )}
    >
      <div className="space-y-8 overflow-visible">
        <h2 className="font-heading text-2xl font-medium text-[#211b26] sm:text-[2rem] sm:leading-tight">
          {content.eyebrow}
        </h2>

        <div className="about-sticky-note-wrap">
          <article className="about-sticky-note bg-[#ede4f2]">
            <span className="about-sticky-note-tape" aria-hidden="true" />
            <div className="about-sticky-note-body">
              {content.paragraphs.map((paragraph, index) => (
                <AboutParagraph
                  key={index}
                  segments={paragraph}
                  variant="note"
                  isGreeting={index === 0}
                />
              ))}
            </div>
          </article>
        </div>

        <Button asChild size="lg" className="w-fit px-6 font-medium">
          <Link href={resumeHref}>
            Open resume
            <RiArrowRightUpLine className="size-4" />
          </Link>
        </Button>
      </div>
    </section>
  )
}

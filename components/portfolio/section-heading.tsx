import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
  descriptionClassName?: string
  centered?: boolean
  headingLevel?: "h1" | "h2" | "h3"
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  descriptionClassName,
  centered = false,
  headingLevel = "h2",
}: SectionHeadingProps) {
  const Heading = headingLevel

  return (
    <div className={cn("space-y-4", centered ? "mx-auto max-w-3xl" : "")}>
      <p
        className={cn(
          "text-[0.8125rem] font-semibold tracking-[0.32em] text-primary uppercase",
          centered ? "text-center" : ""
        )}
      >
        {eyebrow}
      </p>
      <div className="space-y-4">
        <Heading
          className={cn(
            "font-heading text-[1.75rem] leading-tight font-light tracking-[-0.03em] text-balance text-foreground sm:text-[2rem] lg:text-[2.25rem]",
            centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"
          )}
        >
          {title}
        </Heading>
        {description ? (
          <p
            className={cn(
              "text-base leading-7 text-muted-foreground",
              centered ? "mx-auto max-w-2xl text-left" : "max-w-2xl",
              descriptionClassName
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
    </div>
  )
}

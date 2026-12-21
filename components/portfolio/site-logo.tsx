import Link from "next/link"

import { cn } from "@/lib/utils"

type SiteLogoProps = {
  className?: string
  variant?: "full" | "mark"
}

export function SiteLogo({ className, variant = "full" }: SiteLogoProps) {
  return (
    <Link
      href="/"
      aria-label="Devi Priya Nalluri home"
      className={cn(
        "group flex shrink-0 items-center gap-2 font-heading text-2xl font-semibold focus-visible:outline-2",
        className
      )}
    >
      <span className="grid size-8 place-items-center text-xl leading-none text-primary italic transition-colors group-hover:text-foreground sm:size-9 sm:text-2xl">
        dP
      </span>
      {variant === "full" && (
        <span className="hidden text-lg min-[520px]:block">Devi Priya</span>
      )}
    </Link>
  )
}

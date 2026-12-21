import {
  RiMailLine,
  RiMapPin2Line,
  RiPhoneLine,
} from "@remixicon/react"

import { CtaRow } from "@/components/portfolio/cta-row"
import { EditorialCard } from "@/components/portfolio/editorial-card"
import { ResumeSummarySection } from "@/components/portfolio/resume-summary-section"
import { SectionHeading } from "@/components/portfolio/section-heading"
import { SiteShell } from "@/components/portfolio/site-shell"
import { profile } from "@/lib/content/portfolio"

const contactChipClass =
  "inline-flex max-w-full min-w-0 items-center gap-2 rounded-full border border-border/80 bg-background/80 px-4 py-2 font-bold transition-colors hover:border-primary/40 hover:text-primary"

export default function ResumePage() {
  return (
    <SiteShell>
      <section className="grid gap-10 lg:grid-cols-[1fr_23rem] lg:items-center">
        <SectionHeading
          eyebrow="Resume"
          title={profile.title}
          description={profile.resumeSummary}
          descriptionClassName="font-medium whitespace-pre-line"
          headingLevel="h1"
        />

        <EditorialCard
          className="w-full max-w-sm min-w-0 px-5 py-4 sm:px-8 sm:py-6 lg:max-w-none"
          contentClassName="grid gap-4"
        >
          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
            {profile.location ? (
              <span className={contactChipClass}>
                <RiMapPin2Line className="size-4 shrink-0" />
                <span className="min-w-0">{profile.location}</span>
              </span>
            ) : null}
            {profile.phone ? (
              <a
                href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`}
                className={contactChipClass}
              >
                <RiPhoneLine className="size-4 shrink-0" />
                <span className="min-w-0">{profile.phone}</span>
              </a>
            ) : null}
            <a href={`mailto:${profile.email}`} className={`${contactChipClass} w-full`}>
              <RiMailLine className="size-4 shrink-0" />
              <span className="min-w-0 break-all">{profile.email}</span>
            </a>
          </div>
        </EditorialCard>
      </section>

      <ResumeSummarySection />

      <section id="contact">
        <CtaRow
          title="Let's connect"
          description="Reach out about internships, UX roles, or collaboration."
          primaryAction={{
            href: `mailto:${profile.email}`,
            label: "Email Devi",
          }}
          secondaryAction={
            profile.linkedinHref
              ? {
                  href: profile.linkedinHref,
                  label: "LinkedIn",
                }
              : undefined
          }
        />
      </section>
    </SiteShell>
  )
}

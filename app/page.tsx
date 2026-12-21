import { AboutSection } from "@/components/portfolio/about-section"
import { CtaRow } from "@/components/portfolio/cta-row"
import { HomeHero } from "@/components/portfolio/home-hero"
import { SectionDivider } from "@/components/portfolio/section-divider"
import { SiteShell } from "@/components/portfolio/site-shell"
import { WorkShowcaseGrid } from "@/components/portfolio/work-showcase-grid"

import { aboutSection, caseStudies, profile } from "@/lib/content/portfolio"

export default function Page() {
  return (
    <SiteShell mainClassName="portfolio-home">
      <HomeHero
        name={profile.name}
        photos={aboutSection.photos.flatMap(({ src, alt }) =>
          src ? [{ src, alt }] : []
        )}
      />

      <section id="work" className="pt-0">
        <WorkShowcaseGrid caseStudies={caseStudies} heading="Case studies" explorerOnly />
      </section>

      <SectionDivider />

      <AboutSection content={aboutSection} resumeHref={profile.resumeHref} />

      <SectionDivider />

      <section id="contact">
        <CtaRow
          title="Let's Connect"
          description="I would love to hear from you whether it is about design or new opportunities. Always excited to connect and share ideas."
          primaryAction={{
            href: profile.linkedinHref ?? profile.resumeHref,
            label: "LinkedIn",
          }}
          secondaryAction={{
            href: `mailto:${profile.email}`,
            label: "Email Devi",
          }}
        />
      </section>
    </SiteShell>
  )
}

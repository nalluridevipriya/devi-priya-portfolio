import { isValidElement, type ReactElement, type ReactNode } from "react"
import { RiArrowRightUpLine } from "@remixicon/react"

import { Button } from "@/components/ui/button"
import type { CaseStudy, ScreenDesign } from "@/lib/content/portfolio"
import { StudyImage } from "./study-image"
import styles from "./visual-study.module.css"

function Heading({
  label,
  title,
  body,
}: {
  label: string
  title?: string
  body?: string
}) {
  return (
    <header className={styles.heading}>
      <span>{label}</span>
      <h2>{title}</h2>
      {body && <p>{body}</p>}
    </header>
  )
}

type VisualStudyProps = {
  study: CaseStudy
  hero: ReactNode
  afterOverview?: ReactNode
  prototypePreview?: ReactNode
  supportingPreview?: (image: ScreenDesign) => ReactNode
  processImages: (ScreenDesign | ReactElement)[]
  decisionImages: (ScreenDesign | ReactElement)[]
  featuredDecision: ReactNode
  outcomeImages: ReactNode
}

export function VisualStudy({
  study,
  hero,
  afterOverview,
  prototypePreview,
  supportingPreview,
  processImages,
  decisionImages,
  featuredDecision,
  outcomeImages,
}: VisualStudyProps) {
  return (
    <article className={styles.study}>
      <header className={styles.hero}>
        <div>
          <h1>{study.title}</h1>
          <p>{study.tagline}</p>
          <p>{study.summary}</p>
        </div>
        {hero}
      </header>

      <section>
        <div className={styles.pair}>
          <Heading
            label="Overview"
            title="Role and context"
            body={study.context}
          />
          <div className={styles.problem}>
            <h3>Problem statement</h3>
            <p>{study.problem}</p>
          </div>
        </div>
        <dl className={styles.facts}>
          {study.overviewHighlights.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {afterOverview}

      <section>
        <Heading
          label="Process"
          title={study.processTitle}
          body={study.processDescription}
        />
        <ol className={styles.steps}>
          {study.processSteps.map((step, index) => (
            <li key={step.title}>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <p className={styles.note}>{step.artifact}</p>
              </div>
              {isValidElement(processImages[index]) ? (
                processImages[index]
              ) : (
                <StudyImage image={processImages[index]} />
              )}
            </li>
          ))}
        </ol>
      </section>

      <section>
        <Heading
          label="Key decisions"
          title={study.keyDecisionsTitle}
          body={study.keyDecisionsDescription}
        />
        <div className={styles.decisions}>
          {study.keyDecisions.map((decision, index) => (
            <div key={decision.title}>
              {decisionImages[index] ? (
                <div className={styles.sample}>
                  {isValidElement(decisionImages[index]) ? (
                    decisionImages[index]
                  ) : (
                    <StudyImage image={decisionImages[index]} />
                  )}
                </div>
              ) : (
                featuredDecision
              )}
              <h3>{decision.title}</h3>
              <p>{decision.description}</p>
              {decision.impact && (
                <p className={styles.note}>Impact: {decision.impact}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {study.screenDesigns?.length ? (
        <section
          className={prototypePreview ? styles.widePrototype : styles.prototype}
        >
          <div>
            <Heading
              label="Screen designs"
              title={study.screenDesignsTitle ?? "Moderation review sequence"}
              body={study.screenDesignsDescription}
            />
            <Button asChild size="lg">
              <a
                href={study.screenDesignsFigmaHref}
                target="_blank"
                rel="noreferrer"
              >
                {study.screenDesignsFigmaLabel}
                <RiArrowRightUpLine aria-hidden="true" />
              </a>
            </Button>
          </div>
          {prototypePreview ??
            study.screenDesigns.map((image) => (
              <StudyImage
                key={image.src}
                image={image}
                sizes="(max-width: 760px) 90vw, 740px"
              />
            ))}
          {study.screenDesignsSupportingImages?.map((image) => (
            <div key={image.src} className={styles.flow}>
              <div>
                {study.screenDesignsLinks?.map(({ href, label }) => (
                  <Button
                    key={href}
                    asChild
                    size="lg"
                    className={styles.extraLink}
                  >
                    <a href={href} target="_blank" rel="noreferrer">
                      {label}
                      <RiArrowRightUpLine aria-hidden="true" />
                    </a>
                  </Button>
                ))}
                {image.title && <h3>{image.title}</h3>}
              </div>
              <figure>
                {supportingPreview?.(image) ?? (
                  <StudyImage
                    image={image}
                    sizes="(max-width: 760px) 90vw, 740px"
                  />
                )}
                {image.label && <figcaption>{image.label}</figcaption>}
              </figure>
            </div>
          ))}
        </section>
      ) : null}
      <section>
        <Heading
          label="Outcome"
          title={study.outcomesTitle}
          body={study.outcomesDescription}
        />
        <div className={styles.results}>
          <div>
            {study.outcomes.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
            {study.reportPdfHref && (
              <Button asChild size="lg">
                <a href={study.reportPdfHref} target="_blank" rel="noreferrer">
                  Open Report PDF
                  <RiArrowRightUpLine aria-hidden="true" />
                </a>
              </Button>
            )}
          </div>
          {outcomeImages}
        </div>
      </section>

      <section className={styles.pair}>
        <Heading
          label="Reflection"
          title={study.reflectionTitle}
          body={study.reflection}
        />
        <div>
          <p>I would also explore:</p>
          <ul>
            {study.reflectionNextSteps?.map((step) => (
              <li key={step}>
                <span className="text-primary">{"\u2022"}</span> {step}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  )
}

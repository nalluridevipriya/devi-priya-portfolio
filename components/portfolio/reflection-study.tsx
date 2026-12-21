import { RiArrowDownLine, RiArrowRightUpLine } from "@remixicon/react"
import { Button } from "@/components/ui/button"
import { reflection } from "@/lib/content/portfolio"
import { StudyImage } from "./study-image"
import styles from "./visual-study.module.css"

const palettes = [
  { name: "First draft", colors: ["#FFF1CF", "#5DA98C", "#8ED9E3", "#DF94B9", "#E2BC86"] },
  { name: "Final artwork", colors: ["#F5F0E6", "#94A592", "#BAD6DC", "#E1C7B6", "#C9AB85"] },
]

const moments = [
  {
    file: "room.png",
    title: "Start with a silhouette",
    alt: "A flower appears only in the reflected vase on the coffee table.",
    text: "The living room starts in black and white. A flower stands out in the mirror because the real vase is empty. That first comparison teaches the rule before the details get smaller.",
  },
  {
    file: "progress.png",
    title: "Make a correct find unmistakable",
    alt: "The score reaches 100, one discovery is checked off and colour begins to return.",
    text: "The proposal relied on a clearer mirror to show progress. But when the remaining differences shift, a player might wonder if their click counted. I added checkmarks, colour and a score. Hints now point to the current differences.",
  },
  {
    file: "room-complete.jpg",
    width: 1600, height: 912,
    title: "Let the player pause",
    alt: "The completed living room in colour with the Continue to kitchen button.",
    text: "I replaced bright, flat fills with softer colours, shading and overlapping furniture to give the room depth while keeping objects recognisable. When the last difference is found, the room returns to full colour. Players choose when to continue to the kitchen.",
  },
  {
    file: "garage.jpg",
    width: 2000, height: 1172,
    title: "Raise the stakes without erasing progress",
    alt: "The garage in level seven with a countdown and a hazier reflection.",
    text: "The proposal allowed unlimited guesses. The finished game limits mistakes and adds a countdown and stronger blur in later rooms. That puts pressure on each comparison, so a retry resets only the current room.",
  },
]

export function ReflectionStudy() {
  return (
    <article className={styles.study}>
      <header className={styles.hero}>
        <div className={styles.heading}>
          <span>Browser game</span>
          <h1>{reflection.title}</h1>
          <p>{reflection.summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button asChild size="lg">
              <a href={reflection.gameHref} target="_blank" rel="noreferrer">
                Play the game <RiArrowRightUpLine aria-hidden="true" />
              </a>
            </Button>
            <a className="inline-flex items-center gap-1 font-bold text-primary hover:underline" href="#original-proposal">
              Original proposal <RiArrowDownLine size={18} aria-hidden="true" />
            </a>
            <a className="inline-flex items-center gap-1 font-bold text-primary hover:underline" href="#final-project">
              View final version <RiArrowDownLine size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
        <StudyImage priority image={{
          src: "/work/out-of-reflection/start.png",
          alt: "Out of Reflection opening screen with a crescent moon in a purple mirror",
          width: 1440, height: 935,
        }} />
      </header>
      <section id="original-proposal" className="scroll-mt-24">
        <div className={styles.heading}>
          <span>Original proposal</span>
          <h2>What if the mirror could change the room?</h2>
          <p>
            While playing Nicky Case’s <em>We Become What We Behold</em>, I
            noticed that the crowd’s reactions shaped what I chose to photograph
            next. I wanted to explore that feedback loop through the theme of
            hallucination. Could the same click make players feel confident at
            first, then question what they remembered?
          </p>
        </div>
        <dl className={styles.facts}>
          <div>
            <dt>01 / Notice</dt>
            <dd>
              I pictured an empty vase with a flower visible only in the mirror.
              Clicking the flower would remove it and sharpen the reflection.
              The player would learn to trust the room.
            </dd>
          </div>
          <div>
            <dt>02 / Explore</dt>
            <dd>
              A book that looked closed in the mirror would now be open in both
              views, even though the player never touched it. Their first find
              would still count, but they’d have to look again.
            </dd>
          </div>
          <div>
            <dt>03 / Reconsider</dt>
            <dd>
              When the flower returned, clicking it would put a flower in the
              room instead. By the end, the two views would match, but the room
              itself would have changed.
            </dd>
          </div>
        </dl>
      </section>
      <section id="final-project" className="scroll-mt-24">
        <div className={styles.heading}>
          <span>Final version</span>
          <h2>From one room to seven</h2>
          <p>
            I originally planned to set the entire game in one room. I expanded
            it to seven rooms to give players new objects to compare as the
            challenge grew. On phones, the two views stack so players can still
            see the details.
          </p>
        </div>
        <dl className={styles.facts}>
          <div>
            <dt>Player journey</dt>
            <dd>
              Players move from the living room through the kitchen, bedroom,
              study, greenhouse and attic to the garage. The objects change,
              but players can always select a difference in either view.
            </dd>
          </div>
          <div>
            <dt>Hints and retries</dt>
            <dd>
              A hint points to an area to inspect without giving away the answer.
              For the flower, it suggests checking the coffee table. If players
              run out of chances, they keep every room they’ve already finished.
            </dd>
          </div>
          <div>
            <dt>My role</dt>
            <dd>
              I designed the concept, chose how the reflection would change
              and directed the visual revisions. I used Codex to help implement
              the game, draw the rooms in code and refine the feedback.
            </dd>
          </div>
        </dl>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {moments.map(({ file, title, alt, text, width = 1440, height = 935 }) => (
            <div key={file} className="min-w-0">
              <StudyImage image={{
                src: `/work/out-of-reflection/${file}`,
                alt,
                width, height,
              }} />
              <div className="mt-5">
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div className={styles.heading}>
          <span>Visual design</span>
          <h2>Colour shows how far you’ve come</h2>
          <p>
            I kept the gradual return of colour as a sign of progress, but
            softened the bright fills so the furniture could stand out through
            light and shadow. A checkmark and an updated score confirm each
            discovery even with the sound off.
          </p>
        </div>
        <div className="grid content-center gap-6">
          {palettes.map(({ name, colors }) => (
            <figure key={name}>
              <figcaption className="mb-3 font-semibold">{name}</figcaption>
              <ul className="grid grid-cols-5 gap-1.5 sm:gap-3">
                {colors.map((color) => (
                  <li key={color} className="min-w-0 text-center">
                    <div className="h-16 w-full rounded-lg ring-1 ring-black/15 ring-inset sm:h-24" style={{ backgroundColor: color }} />
                    <span className="mt-2 block font-mono text-[0.625rem] min-[360px]:text-[0.75rem] font-medium sm:text-sm">
                      {color}
                    </span>
                  </li>
                ))}
              </ul>
            </figure>
          ))}
        </div>
      </section>
      <section className={styles.heading}>
        <span>What I would test next</span>
        <h2>Can players still read the room?</h2>
        <p>
          I want players to question their memory, not their eyesight. In the
          garage, I would watch where players hesitate and compare timed and
          untimed attempts to see whether the blur or the countdown gets in the way.
        </p>
      </section>
    </article>
  )
}

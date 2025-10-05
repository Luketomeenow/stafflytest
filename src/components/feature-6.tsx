import {
  BarChart3,
  Globe,
  Layers,
  LifeBuoy,
  Rocket,
  Workflow,
} from "lucide-react"

import { Badge } from "./ui/badge"

type Highlight = {
  title: string
  description: string
  icon?: React.ReactNode
  badge?: string
}

const highlights: Highlight[] = [
  {
    title: "Global defaults",
    description:
      "Ships with sensible copy, spacing, and responsive states so the section feels native out of the box.",
    icon: <Globe />,
  },
  {
    title: "Two-row layout",
    description:
      "Six tiles snap into two balanced rows on desktop and collapse gracefully down to a vertical list on small screens.",
    icon: <Layers />,
  },
  {
    title: "Meaningful icons",
    description:
      "Mix and match any Lucide icon to anchor each capability without adding extra dependencies.",
    icon: <Workflow />,
  },
  {
    title: "Badge-ready",
    description:
      "Optional badges help you flag new launches, beta programs, or compliance wins right where people scan.",
    icon: <Rocket />,
  },
  {
    title: "Quantify impact",
    description:
      "Highlight outcomes like savings, adoption, or performance using short copy that keeps the grid tidy.",
    icon: <BarChart3 />,
  },
  {
    title: "Support friendly",
    description:
      "Pair the grid with docs or live chat links—every item leaves room for a one-line helper link.",
    icon: <LifeBuoy />,
  },
]

export function Component() {
  return (
    <section>
      <div className="container px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="max-w-2xl space-y-4">
          <Badge variant="secondary" className="w-fit">
            Feature highlights
          </Badge>
          <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Surface the value behind every capability
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Map six differentiators with equal weight. Toggle the layout style
            to drop into minimal hero summaries or detailed solution hubs.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((highlight) => (
            <article
              key={highlight.title}
              className="border-border/70 bg-card/30 flex h-full flex-col gap-3 rounded-3xl border p-6"
            >
              {highlight.icon && (
                <span className="bg-primary/10 text-primary flex size-12 items-center justify-center rounded-full">
                  {highlight.icon}
                </span>
              )}
              <h3 className="text-lg font-semibold tracking-tight">
                {highlight.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-6">
                {highlight.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

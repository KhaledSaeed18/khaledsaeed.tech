import Link from "next/link"

import { Sheet } from "@/components/print/sheet"
import { WorkProof } from "@/components/home/work-proof"
import { featuredProjects, projects } from "@/lib/content/projects"

export function SelectedWork({ index }: { index: number }) {
  return (
    <Sheet
      id="work"
      index={index}
      label="selected work"
      title="Things I built because they should exist."
      lede="The projects I would show first. Each one is open source and has a case study: the problem it solves, how it works, what was measured and how to try it."
      meta={
        <Link
          href="/work"
          className="hit-area transition-colors hover:text-foreground"
        >
          all {projects.length} projects
        </Link>
      }
    >
      <div data-reveal>
        <WorkProof
          projects={featuredProjects.map(
            ({ slug, name, kind, year, tagline, stack, object, stock }) => ({
              slug,
              name,
              kind,
              year,
              tagline,
              stack,
              object,
              stock,
            })
          )}
        />
      </div>
    </Sheet>
  )
}

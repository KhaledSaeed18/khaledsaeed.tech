import { ProjectRows } from "@/components/work/project-rows"
import { orgHref, type Org } from "@/lib/content/orgs"
import type { Project } from "@/lib/content/projects"

/**
 * The organization a project belongs to, on its case study: what the
 * organization is, where it lives, and the other projects it holds.
 */
export function OrgProjects({
  org,
  project,
  siblings,
}: {
  org: Org
  project: Project
  siblings: Project[]
}) {
  const what = org.description[0].toLowerCase() + org.description.slice(1)
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="leading-relaxed text-muted-foreground">
          <span className="text-foreground">{project.name}</span> is part of{" "}
          <span className="text-foreground">{org.name}</span>: {what}
        </p>
        <ul className="mt-6 flex flex-wrap gap-3">
          <li>
            <a
              href={orgHref(org.login)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center border border-border bg-secondary px-4 py-2.5 font-mono text-xs text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
            >
              github.com/{org.login}
            </a>
          </li>
          {org.site && (
            <li>
              <a
                href={org.site}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center border border-dashed border-border px-4 py-2.5 font-mono text-xs text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
              >
                {org.site.replace(/^https?:\/\//, "")}
              </a>
            </li>
          )}
        </ul>
      </div>
      {siblings.length > 0 && (
        <div className="lg:col-span-7">
          <h3 className="font-mono text-xs font-normal text-muted-foreground">
            also in {org.name.toLowerCase()}
          </h3>
          <div className="mt-4">
            <ProjectRows projects={siblings} />
          </div>
        </div>
      )}
    </div>
  )
}

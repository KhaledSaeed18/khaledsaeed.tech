/**
 * GitHub accounts that hold the projects on /work: my own, and the
 * organizations I run. A project names its organization with `org`; without
 * one, its repository is under my account. Single-sourced for repository
 * links, the live GitHub facts, the case study's lab section, JSON-LD and
 * llms.txt.
 */

/** My personal GitHub account. */
export const GITHUB_USER = "KhaledSaeed18"

export type Org = {
  /** The organization's GitHub login, also its key: "mcce-lab". */
  login: string
  name: string
  /**
   * One or two sentences, in neutral voice for any page or machine reader:
   * what the organization holds and why it exists.
   */
  description: string
  /** What it holds, mid-sentence in my own voice: "the tools I build for my master's program". */
  holds: string
  /** Its home outside GitHub, when it has one. */
  site?: string
  /** ISO date the organization was set up. */
  founded: string
}

export const orgs = {
  "mcce-lab": {
    login: "mcce-lab",
    name: "MCCE Lab",
    description:
      "Open-source tools built during the M.S. in Computer and Communication Engineering at LIU, kept in one organization so other students can find, use and contribute to them. A student project, not affiliated with the university.",
    holds: "the tools I build for my master's program",
    site: "https://mcce.khaledsaeed.tech",
    founded: "2026-12-07",
  },
} as const satisfies Record<string, Org>

export type OrgLogin = keyof typeof orgs

export const orgList = Object.values(orgs)

/** The organization's page on GitHub. */
export const orgHref = (login: string) => `https://github.com/${login}`

/** The GitHub account a repository lives under: an organization, or mine. */
export const ownerOf = (org?: OrgLogin) => org ?? GITHUB_USER

/**
 * The key a repository's live facts are stored under: "owner/name",
 * lowercased, because GitHub treats both parts case-insensitively. Owner and
 * name together, so a repository moved to an organization never meets a new
 * one of the same name left under my account.
 */
export const repoKey = (repo: string, org?: OrgLogin) =>
  `${ownerOf(org)}/${repo}`.toLowerCase()

/** A repository's page on GitHub. */
export const repoHref = (repo: string, org?: OrgLogin) =>
  `https://github.com/${ownerOf(org)}/${repo}`

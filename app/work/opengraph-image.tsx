import { catalogPhrase, projects } from "@/lib/content/projects"
import { ogCard, ogContentType, ogSize } from "@/lib/og/card"

export const alt = "Work, Khaled Saeed"
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogCard({
    eyebrow: "khaledsaeed.tech / work",
    title: "Work",
    subtitle: `${projects.length} open source projects: ${catalogPhrase}.`,
    art: { src: "character.png", width: 374, height: 423 },
  })
}

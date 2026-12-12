import { type DeckCard } from "@/components/about/certificate-deck"
import {
  categories,
  certifications,
  issuerName,
} from "@/lib/content/certifications"
import { formatMonth } from "@/lib/format"

/** Two or three letters for an issuer's seal: "MAPS", "IBM", "DC", "LL". */
function markOf(issuer: string) {
  const acronym = issuer.match(/\(([A-Z]{2,5})\)/)
  if (acronym) return acronym[1]
  const words = issuer.split(/[^A-Za-z0-9]+/).filter(Boolean)
  if (words.length > 1) return (words[0][0] + words[1][0]).toUpperCase()
  const word = words[0] ?? issuer
  if (/^[A-Z0-9]{2,5}$/.test(word)) return word
  const caps = word.slice(1).replace(/[^A-Z]/g, "")
  return (word[0] + (caps || word[1] || "")).slice(0, 3).toUpperCase()
}

/** Every issuer with how many certificates it signed, most first. */
export const issuerCounts = () =>
  [
    ...certifications
      .reduce(
        (m, c) => m.set(issuerName(c), (m.get(issuerName(c)) ?? 0) + 1),
        new Map<string, number>()
      )
      .entries(),
  ].sort((a, b) => b[1] - a[1])

/**
 * The top of the certifications page: every certificate as a printed card in
 * a live deck, beside the directory of who issued them. The ledger below is
 * the same record in full.
 */
export function certificateShelfData() {
  const issuers = issuerCounts()
  const deck: DeckCard[] = certifications.map((c, i) => ({
    slug: c.slug,
    no: certifications.length - i,
    name: c.name,
    issuer: issuerName(c),
    mark: markOf(issuerName(c)),
    issued: formatMonth(c.issued).toLowerCase(),
    category: categories[c.category].title.toLowerCase(),
    stock: categories[c.category].stock,
    credentialId: c.credentialId,
    distinction: c.distinction,
  }))

  return { deck, issuers }
}

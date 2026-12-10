import { abs, awards } from "@/components/json-ld"
import { education, schools } from "@/lib/content/education"
import {
  currentCompany,
  currentRole,
  employers,
} from "@/lib/content/experience"
import { orgHref, orgList } from "@/lib/content/orgs"
import { sameAs, siteConfig } from "@/lib/site"

/**
 * Person + WebSite structured data. Helps search engines and answer engines
 * (GEO) understand who this site is about and link the verified profiles.
 */
export function PersonJsonLd() {
  const personId = `${siteConfig.url}/#person`

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.name,
        alternateName: siteConfig.username,
        url: siteConfig.url,
        jobTitle: currentRole.title,
        worksFor: {
          "@type": "Organization",
          name: currentCompany.name,
          ...(currentCompany.url ? { url: currentCompany.url } : {}),
        },
        description: siteConfig.description,
        knowsAbout: [...siteConfig.knowsAbout],
        image: `${siteConfig.url}/character.png`,
        email: "mailto:contact@khaledsaeed.tech",
        alumniOf: [
          ...schools.map((school) => ({
            "@type": "CollegeOrUniversity",
            ...school,
          })),
          // past employers; the current one is worksFor
          ...employers
            .filter((e) => e.name !== currentCompany.name)
            .map((e) => ({ "@type": "Organization", ...e })),
        ],
        award: awards,
        // degrees are defined in full on /about/education; certificates on /about/certifications
        hasCredential: education.map((e) => ({
          "@id": abs(`/about/education#${e.slug}`),
        })),
        // organizations I founded and run on GitHub
        memberOf: orgList.map((o) => ({
          "@id": `${siteConfig.url}/#${o.login}`,
        })),
        sameAs,
        address: {
          "@type": "PostalAddress",
          addressCountry: siteConfig.location,
        },
      },
      ...orgList.map((o) => ({
        "@type": "Organization",
        "@id": `${siteConfig.url}/#${o.login}`,
        name: o.name,
        alternateName: o.login,
        description: o.description,
        url: orgHref(o.login),
        ...(o.site ? { sameAs: [o.site] } : {}),
        foundingDate: o.founded,
        founder: { "@id": personId },
        member: { "@id": personId },
      })),
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        alternateName: siteConfig.username,
        description: siteConfig.description,
        inLanguage: "en",
        author: { "@id": personId },
        publisher: { "@id": personId },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      // Structured data is static and trusted (no user input).
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  )
}

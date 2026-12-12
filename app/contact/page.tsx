import type { Metadata } from "next"

import { ProfileStamp } from "@/components/contact/profile-stamp"
import { CopyProfile } from "@/components/contact/copy-profile"

import { LocalTime } from "@/components/contact/local-time"
import { Postcard } from "@/components/home/contact-sheet"
import { abs, BreadcrumbJsonLd, JsonLd, personRef } from "@/components/json-ld"
import { PageIntro } from "@/components/print/page-intro"
import { Rule, SpecLabel } from "@/components/print/sheet"

import { siteConfig, socialLinks } from "@/lib/site"
import { pageMeta } from "@/lib/metadata"

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description:
    "How to reach Khaled Saeed (KhaledSaeed18): email at contact@khaledsaeed.tech, a booked call, or GitHub, LinkedIn, X, DEV, Discord and Linktree.",
  path: "/contact",
})

/** What each profile is for, so the directory tells you where to go. */
const notes: Record<string, string> = {
  email: "the fastest way to reach me",
  github: "code, releases and pull requests",
  linkedin: "certifications and updates",
  x: "short notes",
  devto: "long-form articles",
  instagram: "life away from the editor",
  discord: "a direct message",
  linktree: "every link on one card",
}

export default function ContactPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/", label: "home" }, { label: "contact" }]}
        title="Contact"
        lede={
          <>
            One address, one booking link, and{" "}
            <a
              href="#profiles"
              className="text-foreground underline decoration-brand underline-offset-4"
            >
              everywhere else I can be found ↓
            </a>
          </>
        }
      />

      <div className="frame mt-24 space-y-28">
        <section aria-labelledby="reply-card">
          <SpecLabel index={1}>reply card</SpecLabel>
          <Rule className="mt-3" />
          <h2 id="reply-card" className="sr-only">
            Email and booking
          </h2>
          <div className="mt-10">
            <Postcard />
          </div>
        </section>

        <section
          id="profiles"
          className="scroll-mt-24"
          aria-labelledby="directory"
        >
          <div className="flex items-end justify-between gap-6">
            <SpecLabel index={2}>directory</SpecLabel>
            <span className="font-mono text-xs text-muted-foreground">
              <LocalTime />
            </span>
          </div>
          <Rule className="mt-3" />
          <h2 id="directory" className="sr-only">
            Profiles
          </h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 lg:grid-cols-4">
            {socialLinks.map((link, i) => (
              <li key={link.key} data-reveal className="flex min-w-0 flex-col">
                <a
                  href={link.href}
                  target={link.key === "email" ? undefined : "_blank"}
                  rel="me noopener noreferrer"
                  className="group block flex-1 focus-visible:outline-brand"
                >
                  <ProfileStamp link={link} index={i} />
                  <span className="mt-4 flex items-center justify-between font-heading text-xl font-medium tracking-tight group-hover:text-brand sm:text-2xl">
                    {link.label}
                    <span
                      aria-hidden
                      className="font-mono text-base text-muted-foreground group-hover:text-brand"
                    >
                      ↗
                    </span>
                  </span>
                  <span className="mt-1 block font-mono text-[11px] [overflow-wrap:anywhere] sm:text-xs">
                    {link.handle}
                  </span>
                  <span className="mt-2 block pb-4 text-sm text-muted-foreground">
                    {notes[link.key]}
                  </span>
                </a>
                <div className="border-t border-dashed border-border">
                  <CopyProfile link={link} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": abs("/contact"),
          name: "Contact Khaled Saeed",
          url: abs("/contact"),
          inLanguage: "en",
          about: personRef,
          mainEntity: {
            "@type": "Person",
            ...personRef,
            name: siteConfig.name,
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "general enquiries",
              email: "contact@khaledsaeed.tech",
              url: siteConfig.bookingUrl,
              availableLanguage: "English",
            },
          },
        }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
    </>
  )
}

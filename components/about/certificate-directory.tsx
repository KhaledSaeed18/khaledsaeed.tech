import { CertificateDeck, type DeckCard } from "./certificate-deck"

export function CertificateDirectory({
  deck,
  issuers,
  onSelect,
}: {
  deck: DeckCard[]
  issuers: [string, number][]
  onSelect: (name: string | null) => void
}) {
  return (
    <div className="grid gap-y-12 lg:grid-cols-12">
      <section aria-labelledby="deck" className="lg:col-span-7 lg:pr-10">
        <h2
          id="deck"
          className="font-mono text-xs font-normal text-muted-foreground"
        >
          certificates, newest on top
        </h2>
        <CertificateDeck cards={deck} onOpen={() => onSelect(null)} />
      </section>

      <section
        aria-labelledby="issuers"
        data-reveal
        className="lg:col-span-5 lg:rule-v lg:pl-10"
      >
        <h2
          id="issuers"
          className="flex items-baseline justify-between gap-4 font-mono text-xs font-normal text-muted-foreground"
        >
          <span>issued by</span>
          <span className="tabular-nums">{issuers.length} issuers</span>
        </h2>
        <ul aria-labelledby="issuers" className="mt-4">
          {issuers.map(([name, count]) => (
            <li key={name}>
              <a
                href="#ledger"
                onClick={() => onSelect(name)}
                className="group flex min-h-9 items-center gap-3 border-b border-dashed border-border py-2 text-sm hover:text-brand focus-visible:text-brand"
              >
                <span className="mr-auto">{name}</span>
                <span
                  aria-hidden
                  className="flex max-w-[42%] flex-wrap justify-end gap-0.5"
                >
                  {Array.from({ length: count }, (_, i) => (
                    <span
                      key={i}
                      className="h-3 w-1.5 bg-[var(--stock-teal)] group-hover:bg-brand group-focus-visible:bg-brand"
                    />
                  ))}
                </span>
                <span className="w-5 text-right font-mono text-xs tabular-nums">
                  {count}
                </span>
                <span
                  aria-hidden
                  className="text-muted-foreground group-hover:text-brand"
                >
                  ↓
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

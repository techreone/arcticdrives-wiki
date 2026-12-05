import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from '../../lib/site-config'

export const metadata = {
  title: `About — ${SITE_NAME}`,
  description: `About ${SITE_NAME}: an independent Arctic Drive guide covering hauling, repairs, base vehicles and co-op.`,
  alternates: { canonical: `${SITE_URL}/about` },
}

export default function Page() {
  return (
    <main className="page-container max-w-3xl">
      <h1 className="text-3xl font-bold text-[var(--grey-1)]">About {SITE_NAME}</h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--grey-2)] md:text-base">
        <p>
          {SITE_NAME} is an independent, English-language guide to <strong>Arctic Drive</strong>, the first-person
          co-op survival driving game from Pebbles Games and PlayTogether Studio. It is not affiliated with the
          developer, publisher or platform holders.
        </p>
        <p>
          The site focuses on the questions that decide whether a run succeeds: how much to load, when to drop
          cargo, which part to repair first, where to spend the night, how to split jobs in a four-player crew and
          how to read a winter road before it breaks the truck. Every guide is written as a sequence of actions,
          not a summary of the store page.
        </p>
        <p>
          We check mechanics against the official Steam listing, the developer&apos;s patch notes and recorded
          gameplay, and we label numbers that come from a specific build. Where a value is an estimate or a
          planning heuristic, the page says so. When the game changes, the affected guide is revised and the
          <code className="mx-1 rounded bg-[var(--dark-3)] px-1.5 py-0.5 text-xs text-[var(--grey-1)]">
            lastUpdated
          </code>
          date is changed with it.
        </p>
        <p>
          Corrections, broken-link reports and disagreements about a route are welcome. Email{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-[var(--accent-main)] underline underline-offset-4"
          >
            {CONTACT_EMAIL}
          </a>
          . Include the page and the build you are playing so the fix can be checked.
        </p>
      </div>
      <p className="mt-8 text-xs text-[var(--grey-3)]">
        Arctic Drive and related marks belong to their respective owners. Screenshots are used for commentary and
        instruction.
      </p>
    </main>
  )
}

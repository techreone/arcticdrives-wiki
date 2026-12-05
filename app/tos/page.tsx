import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from '../../lib/site-config'

export const metadata = {
  title: `Terms of Service — ${SITE_NAME}`,
  description: `Terms for using ${SITE_NAME}: informational guides, no warranty, trademark and external-link notices.`,
  alternates: { canonical: `${SITE_URL}/tos` },
}

export default function Page() {
  return (
    <main className="page-container max-w-3xl">
      <h1 className="text-3xl font-bold text-[var(--grey-1)]">Terms of Service — {SITE_NAME}</h1>
      <p className="mt-2 text-xs text-[var(--grey-3)]">Last updated: November 27, 2026</p>

      <div className="mt-6 space-y-6 text-sm leading-relaxed text-[var(--grey-2)] md:text-base">
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--grey-1)]">Informational use only</h2>
          <p>
            The guides, tables and calculator on {SITE_NAME} are provided for general information about Arctic
            Drive. Game mechanics, prices, system requirements and roadmaps change during Early Access. A route or
            repair order that works in one build may fail in the next. You are responsible for checking the current
            game and store listing before making a purchase or relying on a number.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--grey-1)]">No warranty</h2>
          <p>
            The site is provided &quot;as is&quot; without warranties of accuracy, completeness or fitness for a
            particular purpose. To the extent permitted by law, {SITE_NAME} is not liable for losses arising from
            use of the site, including lost progress, lost cargo, wasted fuel or hardware problems.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--grey-1)]">Trademarks and screenshots</h2>
          <p>
            Arctic Drive, Steam, Xbox and all related names, logos and screenshots belong to their respective
            owners. This site is an independent guide and is not endorsed by Pebbles Games, PlayTogether Studio,
            Bonus Stage Publishing, Valve or Microsoft. Screenshots are used for commentary, identification and
            instruction.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--grey-1)]">External links and changes</h2>
          <p>
            Links to third-party sites are provided for reference. We do not control their content, availability
            or terms. These terms may be updated as the site changes; the date at the top of the page is the
            effective date. Questions can be sent to{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-[var(--accent-main)] underline underline-offset-4"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  )
}

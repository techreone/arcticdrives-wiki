import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from '../../lib/site-config'

export const metadata = {
  title: `Privacy Policy — ${SITE_NAME}`,
  description: `How ${SITE_NAME} handles data: static hosting, no accounts, no comments and no analytics scripts at launch.`,
  alternates: { canonical: `${SITE_URL}/privacy` },
}

export default function Page() {
  return (
    <main className="page-container max-w-3xl">
      <h1 className="text-3xl font-bold text-[var(--grey-1)]">Privacy Policy — {SITE_NAME}</h1>
      <p className="mt-2 text-xs text-[var(--grey-3)]">Last updated: November 27, 2026</p>

      <div className="mt-6 space-y-6 text-sm leading-relaxed text-[var(--grey-2)] md:text-base">
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--grey-1)]">What this site collects</h2>
          <p>
            {SITE_NAME} is a static website. There are no user accounts, comments, newsletters or upload forms.
            The site does not ask for a name, email address or payment details, and it does not set advertising or
            analytics cookies in this build. The search box runs locally in your browser; the text you type is not
            sent to us.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--grey-1)]">Hosting and server logs</h2>
          <p>
            The site is served by Cloudflare Pages. Cloudflare may process standard request data such as your IP
            address, browser user agent and the page requested in order to deliver the site, protect it from abuse
            and produce aggregate traffic statistics. That processing is governed by Cloudflare&apos;s privacy
            policy. We do not combine those logs with any identity.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--grey-1)]">External links</h2>
          <p>
            Guides link to Steam, the official Arctic Drive site, patch notes, Xbox and video platforms. Those
            sites have their own privacy policies and may set cookies when you open them. Leaving this site means
            this policy no longer applies.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--grey-1)]">Changes and contact</h2>
          <p>
            If analytics or advertising is enabled later, this page will be updated before those scripts go live.
            Questions about privacy can be sent to{' '}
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

import Link from 'next/link'
import Head from 'next/head'

export default function ElavonActivation() {
  return (
    <>
      <Head>
        <title>How I rebuilt merchant onboarding and took activation from 40% to ~65% — Mandar Kashikar</title>
        <meta
          name="description"
          content="A product case study on rebuilding merchant onboarding at Elavon Business Solutions, lifting activation from 40% to about 65% for merchants who went through the new onboarding, and cutting time to first transaction from 40 days to 19."
        />
        <link rel="canonical" href="https://www.mandark.dev/work/elavon-activation" />
        <meta property="og:title" content="How I rebuilt merchant onboarding and took activation from 40% to ~65%" />
        <meta
          property="og:description"
          content="A product case study on rebuilding merchant activation at Elavon Business Solutions."
        />
        <meta property="og:image" content="https://www.mandark.dev/og-share.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:url" content="https://www.mandark.dev/work/elavon-activation" />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://www.mandark.dev/og-share.png" />
      </Head>
      <div className="min-h-screen overflow-x-clip bg-[var(--portfolio-bg)] text-[var(--portfolio-text)] transition-colors">
        <div className="mx-auto max-w-3xl px-6 py-16 md:px-10 md:py-20">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--portfolio-faint)] transition-colors hover:text-[var(--portfolio-accent)]"
          >
            <span aria-hidden="true">&larr;</span> Back to home
          </Link>

          <header className="mt-10">
            <div className="h-1 w-16 rounded-full bg-[var(--portfolio-accent)]" aria-hidden="true" />
            <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
              How I rebuilt merchant onboarding and took activation from 40% to ~65%
            </h1>
            <p className="mt-4 text-base text-[var(--portfolio-muted)]">
              Senior Product Manager, Elavon Business Solutions, U.S. Bank
            </p>
          </header>

          <article className="mt-12 space-y-12">
            <p className="text-lg leading-relaxed text-[var(--portfolio-muted)]">
              Elavon Business Solutions gives small businesses commerce and payments in one place.
              After launch, merchants were signing up, but only 40% made it to their first
              transaction. In payments, that first transaction is what we call activation. It took
              40 days on average.
            </p>

            <section>
              <h2 className="portfolio-section-title"><span />The problem</h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--portfolio-muted)]">
                I brought our sales, onboarding and activation data together to see where merchants
                dropped off, then checked it against 50+ merchant interviews. Three things stood out:
              </p>
              <ul className="mt-5 space-y-3">
                {[
                  'Many merchants were brand new to business and didn’t know where to start.',
                  'Device setup was hard. They had to connect the register, the printer and all the wires themselves.',
                  'Web onboarding showed them too many things at once.',
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-relaxed text-[var(--portfolio-muted)]">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--portfolio-accent)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="portfolio-section-title"><span />What we changed</h2>
              <ol className="mt-5 space-y-5">
                {[
                  ['One next step at a time.', 'We rebuilt web onboarding as a focused journey that shows only the next best action.'],
                  ['Help from a real person.', 'We set up a dedicated activation team, live onboarding training and a support line that goes straight to that team.'],
                  ['Setup on their phone.', 'A flyer in the box opens an interactive guide for connecting the devices.'],
                  ['Better emails.', 'They explain what’s in the plan, show the tools that help merchants get started, and end with one clear first action.'],
                  ['Clear errors.', 'When something fails on our side, we stop the merchant and show an error number instead of letting them keep trying. They share that number with support, and my team can trace it and step in quickly.'],
                ].map(([lead, body], i) => (
                  <li key={lead} className="flex gap-4 text-base leading-relaxed text-[var(--portfolio-muted)]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--portfolio-line)] font-mono text-xs text-[var(--portfolio-accent)]">
                      {i + 1}
                    </span>
                    <span>
                      <span className="font-medium text-[var(--portfolio-text)]">{lead}</span> {body}
                    </span>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2 className="portfolio-section-title"><span />The result</h2>
              <ul className="mt-5 space-y-3">
                {[
                  'Activation: 40% before, ~65% for merchants who went through the new onboarding, including training calls',
                  'Time to first transaction: 40 days to 19',
                  'The product has now grown to ~1,800 merchants, ~$500K in ARR and ~$18M in 2026 payment volume.',
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-relaxed text-[var(--portfolio-muted)]">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--portfolio-accent)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <div className="border-t border-[var(--portfolio-line)] pt-8">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--portfolio-accent)]"
              >
                <span aria-hidden="true">&larr;</span> Back to home
              </Link>
            </div>
          </article>
        </div>
      </div>
    </>
  )
}

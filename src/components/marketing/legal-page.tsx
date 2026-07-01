export interface LegalSection {
  heading: string;
  body: string[];
}

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Last updated {updated}
        </p>
        <p className="mt-4 max-w-3xl text-base text-muted-foreground">
          {intro}
        </p>
      </div>
      <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
        <nav className="hidden lg:block">
          <p className="mb-3 text-xs font-medium uppercase tracking-wide text-subtle-foreground">
            On this page
          </p>
          <ul className="sticky top-24 space-y-1.5">
            {sections.map((s, i) => (
              <li key={i}>
                <a
                  href={`#section-${i}`}
                  className="block text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {s.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="max-w-3xl space-y-10">
          {sections.map((s, i) => (
            <section key={i} id={`section-${i}`} className="scroll-mt-24">
              <h2 className="text-lg font-semibold text-foreground">
                {i + 1}. {s.heading}
              </h2>
              <div className="mt-3 space-y-3">
                {s.body.map((p, j) => (
                  <p
                    key={j}
                    className="text-sm leading-relaxed text-muted-foreground"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
          <p className="rounded-xl border border-border bg-surface-muted/50 p-4 text-xs text-muted-foreground">
            This document is illustrative content for a portfolio demonstration
            and does not constitute a real or binding legal agreement.
          </p>
        </div>
      </div>
    </div>
  );
}

/** The heading every home section opens with: a small kicker, the headline, and one plain line of context. */
export const SectionHead = ({ title, kicker, children }: { title: string; kicker: string; children?: React.ReactNode }) => (
  <header className="mb-10 max-w-2xl">
    <p className="kicker mb-3">{kicker}</p>
    <h2 className="head text-4xl sm:text-6xl">{title}</h2>
    {children && <p className="mt-4 text-lg text-muted-foreground text-pretty">{children}</p>}
  </header>
);

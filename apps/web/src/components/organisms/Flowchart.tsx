"use client";

import { useEffect, useId, useState } from "react";

/**
 * A Mermaid flowchart drawn in the browser in the site's own palette.
 * A quiet box of the same height holds the place until mermaid (loaded on demand) has drawn it;
 * the source stays for screen readers, and shows as text if drawing fails.
 */
export const Flowchart = ({ chart, label }: { chart: string; label: string }) => {
  const id = `flow-${useId().replace(/:/g, "")}`;
  const [svg, setSvg] = useState("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const css = getComputedStyle(document.documentElement);
    const token = (name: string) => css.getPropertyValue(name).trim();
    import("mermaid")
      .then(async ({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          theme: "base",
          fontFamily: "inherit",
          themeVariables: {
            primaryColor: token("--surface"),
            primaryBorderColor: token("--accent"),
            primaryTextColor: token("--foreground"),
            lineColor: token("--muted-foreground"),
            secondaryColor: token("--background"),
            tertiaryColor: token("--background"),
          },
        });
        const { svg } = await mermaid.render(id, chart);
        if (!cancelled) setSvg(svg);
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [chart, id]);

  if (svg) {
    return <figure role="img" aria-label={label} className="overflow-x-auto [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full" dangerouslySetInnerHTML={{ __html: svg }} />;
  }
  return failed ? (
    <pre aria-label={label} className="overflow-x-auto text-sm text-muted-foreground">
      {chart}
    </pre>
  ) : (
    <div role="img" aria-label={label} aria-busy className="grid min-h-80 place-items-center text-sm text-muted-foreground">
      Drawing the flow
      <pre className="sr-only">{chart}</pre>
    </div>
  );
};

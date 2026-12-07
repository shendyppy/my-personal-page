import { PARTS, type PartKey } from "./parts";

/**
 * The card a part opens: pinned beside the part from 40rem (to its left when the part sits on the right half,
 * above it when the part sits low), under the drawing on phones. Screen readers get the same text from
 * the part's own label, so the card is hidden from them.
 */
export const Callout = ({ part }: { part: PartKey | null }) => {
  if (!part) return null;
  const p = PARTS[part];
  const [left, top] = p.at;
  return (
    <div
      aria-hidden="true"
      className="sm-callout"
      data-side={left > 55 ? "left" : "right"}
      data-rise={top > 55 ? "" : undefined}
      style={{ "--x": left, "--y": top } as React.CSSProperties}
    >
      <span className="sm-callout-dot" />
      <div className="sm-callout-card">
        <p className="head text-xl">{p.title}</p>
        <p className="mt-1 text-sm text-muted-foreground text-pretty">{p.body}</p>
      </div>
    </div>
  );
};

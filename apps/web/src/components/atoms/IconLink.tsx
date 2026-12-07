import Link from "next/link";

import { cn } from "@/lib/utils";

export type Tone = "tomato" | "violet" | "teal" | "rose" | "sun" | "linkedin" | "github" | "white";

type IconLinkProps = Omit<React.ComponentProps<"a">, "children"> & {
  /** The accessible name; the tooltip shows the same words. */
  label: string;
  icon: React.ReactNode;
  /** Which edge the tooltip hangs from, so it never leaves the viewport. */
  align?: "start" | "center" | "end";
  /** The face colour, from the machine's palette. */
  tone?: Tone;
};

/**
 * An icon-only link drawn like the machine's red button: a coloured face on a darker rim that lifts on hover, sinks
 * on press and stays down for the page you are on (see `.press` in globals.css), with a rising tooltip (`.tip`).
 */
export const IconLink = ({ label, icon, align = "center", tone = "tomato", href = "", className, ...props }: IconLinkProps) => {
  const classes = cn("press tip-host grid size-11", className);
  const inner = (
    <>
      <span className="press-face">{icon}</span>
      <span aria-hidden className="tip" data-align={align}>
        {label}
      </span>
    </>
  );
  // Plain anchors for downloads, mail and other sites; Link for pages and anchors on this site.
  return href.startsWith("/") && !props.download ? (
    <Link href={href} aria-label={label} data-tone={tone} className={classes} {...props}>
      {inner}
    </Link>
  ) : (
    <a href={href} aria-label={label} data-tone={tone} className={classes} {...props}>
      {inner}
    </a>
  );
};

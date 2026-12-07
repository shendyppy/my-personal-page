import Link from "next/link";

import { LogoMark } from "@/components/atoms/LogoMark";
import { AutoHideHeader } from "@/components/organisms/AutoHideHeader";
import { MainNav } from "@/components/organisms/MainNav";

/**
 * Sticky on every page, hidden while scrolling down and back on the first scroll up, so the CV stays one tap away
 * without covering the reading. The logo is the hero's machine in miniature beside
 * "Shendy." in a pixel face, both centred on the header's middle line. It tips up on hover.
 */
export const SiteHeader = () => (
  <AutoHideHeader>
    <div className="container-page flex h-full items-center justify-between gap-4">
      <Link
        href="/"
        aria-label="Shendy Putra Perdana Yohansah, home"
        className="flex shrink-0 items-center gap-2 transition-transform duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 hover:-rotate-2"
      >
        <LogoMark className="size-10" />
        <span aria-hidden className="font-pixel text-base leading-none text-foreground [text-shadow:2px_2px_0_var(--color-sun)]">
          Shendy<span className="text-accent">.</span>
        </span>
      </Link>
      <MainNav />
    </div>
  </AutoHideHeader>
);

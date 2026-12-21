"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpenText, BriefcaseBusiness, Download, FolderOpen, Menu, X } from "lucide-react";

import { IconLink, type Tone } from "@/components/atoms/IconLink";
import { CV_PATH } from "@/content/site";

const MENU_ROW = "flex h-14 items-center gap-3 font-semibold aria-[current]:text-accent";

const NAV: { href: string; label: string; icon: React.ReactNode; tone: Tone; section?: string }[] = [
  { href: "/#work", label: "Selected work", icon: <FolderOpen aria-hidden />, tone: "violet", section: "/projects" },
  { href: "/#experience", label: "Experience", icon: <BriefcaseBusiness aria-hidden />, tone: "teal" },
  { href: "/notes/ai-spec-workflow", label: "Notes", icon: <BookOpenText aria-hidden />, tone: "rose", section: "/notes" },
];

/**
 * Icon buttons with rising tooltips from `sm` up. Below `sm` a touch press navigates before a tooltip
 * can be read, so the links, the CV included, sit in a menu with their names beside their coloured buttons. The page you are on is marked.
 */
export const MainNav = () => {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const current = (section?: string) => (section && path.startsWith(section) ? "page" : undefined);

  return (
    <nav aria-label="Main" className="flex items-center gap-2.5" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="hidden gap-2.5 sm:flex">
        {NAV.map((item) => (
          <IconLink key={item.href} href={item.href} label={item.label} icon={item.icon} tone={item.tone} aria-current={current(item.section)} />
        ))}
      </div>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
        data-tone="sun"
        className="press size-11 sm:hidden"
      >
        <span className="press-face">{open ? <X aria-hidden /> : <Menu aria-hidden />}</span>
      </button>
      <IconLink href={CV_PATH} download label="Download CV" icon={<Download aria-hidden />} align="end" className="cv-pulse" />
      <div
          id="mobile-menu"
          data-open={open}
          className="invisible absolute inset-x-0 top-full -translate-y-2 border-b border-line bg-background opacity-0 transition-[opacity,transform,visibility] duration-150 ease-in data-[open=true]:visible data-[open=true]:translate-y-0 data-[open=true]:opacity-100 data-[open=true]:duration-200 data-[open=true]:ease-out sm:hidden"
        >
          <ul className="container-page py-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={current(item.section)} onClick={() => setOpen(false)} className={MENU_ROW}>
                  <span data-tone={item.tone} aria-current={current(item.section)} className="press size-10 [--icon:1.125rem]">
                    <span className="press-face">{item.icon}</span>
                  </span>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={CV_PATH} download onClick={() => setOpen(false)} className={MENU_ROW}>
                <span className="press size-10 [--icon:1.125rem]">
                  <span className="press-face">
                    <Download aria-hidden />
                  </span>
                </span>
                Download CV
              </a>
            </li>
          </ul>
      </div>
    </nav>
  );
};

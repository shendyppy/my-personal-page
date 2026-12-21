"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

/** Copies the email address beside the footer's mail link. A labelled pill rather than another icon circle:
 *  icon plus "Copy", swapping to a popping tick plus "Copied" (and a teal face) once the address lands. */
export const CopyEmail = ({ email }: { email: string }) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const el = document.createElement("textarea");
      el.value = email;
      document.body.append(el);
      el.select();
      document.execCommand("copy");
      el.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Email copied" : "Copy email address"}
      data-tone={copied ? "teal" : "violet"}
      className="press grid h-9 min-w-24 shrink-0 px-3 text-sm font-semibold [--icon:1rem]"
    >
      <span className="press-face">
        <span key={copied ? "copied" : "idle"} className={copied ? "copy-pop" : undefined}>
          <span className="flex items-center gap-1.5">
            {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
            {copied ? "Copied" : "Copy"}
          </span>
        </span>
      </span>
    </button>
  );
};

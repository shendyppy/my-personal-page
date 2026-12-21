"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

/** Copies the email address beside the footer's mail link. A `.press` button like every other icon button,
 *  with the shared rising tooltip (`.tip`); the tick pops in on the spring when the copy lands. */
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
      data-tone="violet"
      className="press tip-host grid size-10 shrink-0 text-base [--icon:1.05rem]"
    >
      <span className="press-face">
        <span key={copied ? "copied" : "idle"} className={copied ? "copy-pop" : undefined}>
          {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
        </span>
      </span>
      <span aria-hidden className="tip" data-align="start">
        {copied ? "Copied" : "Copy email"}
      </span>
    </button>
  );
};

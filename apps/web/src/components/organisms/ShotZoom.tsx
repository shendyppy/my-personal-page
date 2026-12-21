"use client";

import { useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";

import type { Shot } from "@/content/projects";

/**
 * A case-study screen that opens full size in a native modal dialog (focus moves in and comes back, Esc closes it).
 * The close button or a click on the dimmed backdrop closes it too. The large image loads only when opened.
 * `children` replaces the default thumbnail as the trigger (the About polaroid), styled by `className`.
 */
export const ShotZoom = ({ shot, children, className }: { shot: Shot; children?: React.ReactNode; className?: string }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={`Enlarge: ${shot.alt}`}
        className={className ?? "group block w-full cursor-zoom-in overflow-hidden rounded-xl"}
      >
        {children ?? (
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="max-h-[32rem] w-full bg-background object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        )}
      </button>
      <dialog
        ref={dialog}
        aria-label={shot.alt}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="zoom m-auto max-h-[94svh] max-w-[94vw] overflow-visible rounded-2xl bg-surface p-2"
      >
        {/* Positioned by its wrapper: the unlayered `.press` sets its own position. */}
        <span className="absolute -top-3 -right-2 z-10 sm:-top-4 sm:-right-4">
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" data-tone="sun" className="press zoom-close grid size-11">
            <span className="press-face">
              <X aria-hidden />
            </span>
          </button>
        </span>
        {/* An explicit width (a fit-content dialog cannot size an image held to max-width: 100%), never past the
            screen, the screen's height or the file's own width. */}
        <Image
          src={shot.src}
          alt=""
          width={shot.width}
          height={shot.height}
          sizes="90vw"
          style={{ width: `min(90vw, ${shot.width}px, calc(84svh * ${shot.width / shot.height}))` }}
          className="h-auto max-w-none rounded-xl"
        />
        <p className="px-1 pt-2 text-sm text-muted-foreground">{shot.alt}</p>
      </dialog>
    </>
  );
};

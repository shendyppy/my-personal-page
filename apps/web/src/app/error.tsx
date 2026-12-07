"use client";

import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="container-page flex min-h-[60vh] flex-col items-start justify-center gap-4 py-20">
      <h1 className="head text-6xl">Something went wrong.</h1>
      <p className="text-lg text-muted-foreground">Not your fault. Try again?</p>
      <button type="button" onClick={reset} className="mt-2 inline-flex h-11 items-center rounded-full bg-foreground px-6 font-semibold text-surface">
        Try again
      </button>
    </section>
  );
}

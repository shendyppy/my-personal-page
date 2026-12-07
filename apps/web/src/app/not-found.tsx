import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-start justify-center gap-4 py-20">
      <h1 className="head text-6xl sm:text-8xl">This page was cut from scope.</h1>
      <p className="text-lg text-muted-foreground">It doesn&apos;t exist, or it moved.</p>
      <Link href="/" className="mt-2 font-semibold text-accent underline underline-offset-4">
        Back to the home page
      </Link>
    </section>
  );
}

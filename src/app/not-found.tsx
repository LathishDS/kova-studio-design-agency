import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "@/components/icons";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist. Head back to Kova Studio.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hero-grid absolute inset-0" />
        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-accent/25 blur-[130px]" />
      </div>

      <Container className="relative flex min-h-[70vh] flex-col justify-center py-24 sm:py-32">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">Error 404</p>

        <h1 className="mt-6 font-display text-[clamp(4rem,13vw,10rem)] font-semibold leading-[0.85] tracking-[-0.05em]">
          Page not{" "}
          <em className="font-serif font-normal italic tracking-[-0.02em]">found</em>
          <span className="text-accent">.</span>
        </h1>

        <p className="mt-8 max-w-md text-sm leading-relaxed text-muted sm:text-base">
          The link may be old, the page may have moved, or the URL might have a typo. Let’s get you
          back to something worth looking at.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-ink px-6 text-sm font-medium text-paper transition-colors duration-300 hover:bg-accent hover:text-accent-ink"
          >
            Back to home
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href="/#work"
            className="group inline-flex h-12 items-center gap-2.5 rounded-full border border-line px-6 text-sm font-medium transition-colors duration-300 hover:border-ink/40 hover:bg-surface"
          >
            See selected work
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

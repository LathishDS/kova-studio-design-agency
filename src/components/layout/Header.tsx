"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Close, Menu } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navLinks, site } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/85 backdrop-blur-xl">
        <Container className="flex h-[72px] items-center justify-between gap-4">
          <a
            href="#top"
            aria-label="Kova Studio — back to top"
            className="shrink-0"
            onClick={() => setOpen(false)}
          >
            <Logo />
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="link-underline text-sm text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />

            <a
              href="#contact"
              className="group hidden h-10 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper transition-colors duration-300 hover:bg-accent hover:text-accent-ink sm:inline-flex"
            >
              Let’s talk
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink/40 hover:bg-surface lg:hidden"
            >
              {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </Container>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          className="menu-panel fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto border-t border-line bg-paper lg:hidden"
        >
          <Container className="flex min-h-full flex-col justify-between py-10">
            <nav aria-label="Mobile navigation">
              <ul className="divide-y divide-line border-y border-line">
                {navLinks.map((link, index) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between py-6"
                    >
                      <span className="font-display text-4xl font-medium tracking-[-0.03em]">
                        {link.label}
                      </span>
                      <span className="flex items-center gap-4 text-muted">
                        <span className="font-mono text-[11px]">0{index + 1}</span>
                        <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-12 space-y-8">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-paper transition-colors hover:bg-accent hover:text-accent-ink"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <div className="space-y-3">
                <p className="text-[11px] uppercase tracking-[0.24em] text-muted">Get in touch</p>
                <a href={`mailto:${site.email}`} className="link-underline text-lg">
                  {site.email}
                </a>
                <p className="text-sm text-muted">{site.location} · Working worldwide</p>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {site.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </Container>
        </div>
      ) : null}
    </>
  );
}

import { ArrowUpRight } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { navLinks, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0d0d0b] text-[#f3f0e7]">
      <Container className="pb-8 pt-16 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" aria-label="Kova Studio — back to top" className="inline-block">
              <Logo className="text-[1.9rem]" />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              An independent design studio building brands, products, and websites with a pulse.
            </p>
            <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] text-white/70">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Booking projects for 2027
            </p>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-3">
            <h2 className="text-[11px] uppercase tracking-[0.24em] text-white/40">Sitemap</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a href="#top" className="text-sm text-white/70 transition-colors hover:text-accent">
                  Home
                </a>
              </li>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-[11px] uppercase tracking-[0.24em] text-white/40">Get in touch</h2>
            <a
              href={`mailto:${site.email}`}
              className="link-underline mt-5 inline-flex items-center gap-2 font-display text-xl tracking-[-0.02em] text-white/90 hover:text-accent"
            >
              {site.email}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="mt-3 text-sm text-white/50">{site.location}</p>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/55 transition-colors hover:text-accent"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Kova Studio. All rights reserved.</p>
          <p>Designed &amp; built with Next.js and Tailwind CSS.</p>
          <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-accent">
            Back to top
            <span aria-hidden="true">↑</span>
          </a>
        </div>

        <div className="mt-10 select-none" aria-hidden="true">
          <p className="footer-wordmark font-display font-semibold">
            kova<span className="dot">.</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}

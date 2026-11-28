import { ArrowUpRight } from "@/components/icons";
import { ContactForm } from "@/components/forms/ContactForm";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 border-t border-line bg-surface py-24 sm:py-32"
    >
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <div>
            <Reveal>
              <div className="flex items-center gap-4 border-t border-line pt-5">
                <span className="font-mono text-[11px] tracking-[0.18em] text-muted">03</span>
                <span className="h-px flex-1 bg-line" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted">
                  Contact
                </span>
              </div>

              <h2
                id="contact-heading"
                className="mt-8 text-balance font-display text-[clamp(2.4rem,4.4vw,4rem)] font-semibold leading-[0.98] tracking-[-0.035em]"
              >
                Have a project in mind? Let’s make it{" "}
                <em className="font-serif font-normal italic tracking-[-0.02em]">real</em>.
              </h2>

              <p className="mt-6 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                Tell us what you’re building, where you’re stuck, and what success looks like.
                We’ll reply within two working days with honest next steps.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <a
                href={`mailto:${site.email}`}
                className="link-underline mt-10 inline-flex items-center gap-2 font-display text-2xl font-medium tracking-[-0.025em] sm:text-3xl"
              >
                {site.email}
                <ArrowUpRight className="h-5 w-5" />
              </a>

              <dl className="mt-10 grid gap-6 sm:grid-cols-2">
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
                    Studio
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed">
                    Helsinki, Finland
                    <br />
                    Working worldwide
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
                    Response time
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed">
                    Within 2 working days
                    <br />
                    Mon–Fri, 9–17 EET
                  </dd>
                </div>
              </dl>

              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6">
                {site.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-ink"
                    >
                      {social.label}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <div className="rounded-3xl border border-line bg-paper p-6 shadow-[0_30px_80px_-50px_rgba(19,19,17,0.5)] sm:p-8 lg:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

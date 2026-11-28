import type { ComponentType, SVGProps } from "react";
import {
  ArrowUpRight,
  BrandIcon,
  CodeIcon,
  MotionIcon,
  ProductIcon,
} from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, type ServiceIcon } from "@/data/site";

const iconMap: Record<ServiceIcon, ComponentType<SVGProps<SVGSVGElement>>> = {
  brand: BrandIcon,
  product: ProductIcon,
  code: CodeIcon,
  motion: MotionIcon,
};

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 py-24 sm:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="services-heading"
            index="01"
            eyebrow="Services"
            title={
              <>
                What we do,{" "}
                <em className="font-serif font-normal italic tracking-[-0.02em]">
                  done properly
                </em>
                .
              </>
            }
            description="Four disciplines, one senior team. Plug us in for a focused sprint or a full brand-to-build engagement."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];

            return (
              <Reveal key={service.number} delay={(index % 2) * 90} className="h-full">
                <a
                  href="#contact"
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:border-ink/30 hover:shadow-[0_28px_70px_-42px_rgba(19,19,17,0.5)] sm:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 -right-16 h-48 w-48 rounded-full bg-accent/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-accent-ink transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.16em] text-muted">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-2xl font-semibold tracking-[-0.025em] sm:text-[1.7rem]">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>

                  <div className="mt-auto pt-8">
                    <ul className="flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-line px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                      <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted transition-colors duration-300 group-hover:text-ink">
                        Start a project
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <p className="mt-10 text-sm text-muted">
            Not sure what you need?{" "}
            <a href="#contact" className="link-underline font-medium text-ink">
              Book a 30-minute intro call
            </a>{" "}
            and we’ll figure it out together.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

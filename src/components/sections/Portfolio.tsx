import Image from "next/image";
import { ArrowUpRight } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/site";

export function Portfolio() {
  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            id="work-heading"
            index="02"
            eyebrow="Selected work"
            title={
              <>
                Work that{" "}
                <em className="font-serif font-normal italic tracking-[-0.02em]">works</em>.
              </>
            }
            description="A small sample of recent identities and digital products. Every engagement starts with a conversation and ends with something we’re proud to sign."
          />
        </Reveal>

        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={(index % 2) * 120}
              className={index % 2 === 1 ? "md:mt-16" : ""}
            >
              <article className="group">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-line">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] sm:text-[1.75rem]">
                      {project.title}
                    </h3>
                    <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted">
                      {project.summary}
                    </p>
                  </div>
                  <span className="pt-1 font-mono text-[11px] tracking-[0.12em] text-muted">
                    {project.year}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <div className="mt-16 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-sm font-display text-2xl tracking-[-0.025em] sm:text-[1.7rem]">
              Your project could be next.
            </p>
            <a
              href="#contact"
              className="group inline-flex h-12 w-fit items-center gap-2.5 rounded-full bg-ink px-6 text-sm font-medium text-paper transition-colors duration-300 hover:bg-accent hover:text-accent-ink"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

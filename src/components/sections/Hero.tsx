import { ArrowDown, ArrowUpRight, Asterisk } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { clients, marqueeItems, stats } from "@/data/site";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hero-grid absolute inset-0" />
        <div className="absolute -left-40 top-16 h-80 w-80 rounded-full bg-accent/25 blur-[130px]" />
        <div className="absolute -right-24 top-40 h-96 w-96 rounded-full bg-[#ff8f63]/20 blur-[150px]" />
      </div>

      <Container className="relative pb-14 pt-14 sm:pt-20 lg:pb-20 lg:pt-24">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <p
              className="rise inline-flex flex-wrap items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-muted sm:text-[11px]"
              style={{ animationDelay: "40ms" }}
            >
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Independent design studio
              <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
              <span className="hidden sm:inline">Est. 2019</span>
            </p>

            <h1
              id="hero-heading"
              className="mt-7 font-display text-[clamp(3rem,7vw,6.6rem)] font-semibold leading-[0.9] tracking-[-0.045em]"
            >
              <span className="rise block" style={{ animationDelay: "100ms" }}>
                We build
              </span>
              <span className="rise block" style={{ animationDelay: "170ms" }}>
                brands with
              </span>
              <span className="rise block" style={{ animationDelay: "240ms" }}>
                a{" "}
                <em className="inline-block rounded-[0.18em] bg-accent px-[0.14em] pb-[0.04em] font-serif font-normal italic tracking-[-0.02em] text-accent-ink">
                  pulse
                </em>
                .
              </span>
            </h1>

            <p
              className="rise mt-7 max-w-lg text-base leading-relaxed text-muted sm:text-lg"
              style={{ animationDelay: "320ms" }}
            >
              Kova is an independent design studio partnering with ambitious teams to create
              identities, digital products, and websites that refuse to blend in.
            </p>

            <div
              className="rise mt-9 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "400ms" }}
            >
              <a
                href="#contact"
                className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-ink px-6 text-sm font-medium text-paper transition-colors duration-300 hover:bg-accent hover:text-accent-ink"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#work"
                className="group inline-flex h-12 items-center gap-2.5 rounded-full border border-line px-6 text-sm font-medium transition-colors duration-300 hover:border-ink/40 hover:bg-surface"
              >
                View our work
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </div>

            <div className="rise mt-14" style={{ animationDelay: "480ms" }}>
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted">
                Trusted by teams at
              </p>
              <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                {clients.map((client, index) => (
                  <li key={client} className="flex items-center gap-4">
                    <span className="font-display text-sm font-medium text-muted/80">{client}</span>
                    {index < clients.length - 1 ? (
                      <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            className="rise relative mx-auto w-full max-w-[520px] lg:max-w-none"
            style={{ animationDelay: "280ms" }}
          >
            <div className="hero-art relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-ink/10 shadow-[0_40px_120px_-45px_rgba(19,19,17,0.55)]">
              <div className="hero-art-sheen absolute inset-0" aria-hidden="true" />
              <div className="hero-dots absolute inset-0" aria-hidden="true" />

              <div className="absolute left-6 top-6 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.24em] text-[#0b0b0a]/75">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0b0b0a]" aria-hidden="true" />
                Kova® Studio — Est. 2019
              </div>

              <Asterisk
                className="float-slow absolute left-1/2 top-1/2 h-[56%] w-[56%] -translate-x-1/2 -translate-y-1/2 text-ink/90"
                strokeWidth={2.1}
              />

              <div className="absolute bottom-6 right-6">
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-ink/70">
                  Helsinki · Worldwide
                </p>
              </div>
            </div>

            <div className="absolute -right-4 -top-7 h-28 w-28 sm:-right-6 sm:h-32 sm:w-32">
              <div className="relative flex h-full w-full items-center justify-center rounded-full border border-ink/10 bg-paper shadow-[0_18px_50px_-20px_rgba(19,19,17,0.45)]">
                <svg
                  className="spin-slow absolute inset-0 h-full w-full"
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="badge-circle"
                      d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text
                    className="fill-ink"
                    fontSize="7.1"
                    letterSpacing="1.35"
                    fontWeight="500"
                  >
                    <textPath href="#badge-circle">
                      AVAILABLE FOR PROJECTS · SAY HELLO ·
                    </textPath>
                  </text>
                </svg>
                <ArrowUpRight className="h-6 w-6 text-ink" />
              </div>
            </div>

            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-line bg-paper/95 px-4 py-3 shadow-[0_18px_50px_-25px_rgba(19,19,17,0.4)] backdrop-blur sm:left-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-ink">
                <Asterisk className="h-4 w-4" />
              </span>
              <span>
                <span className="block font-display text-lg font-semibold leading-none">120+</span>
                <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.16em] text-muted">
                  Projects shipped
                </span>
              </span>
            </div>
          </div>
        </div>
      </Container>

      <div
        className="marquee relative overflow-hidden border-y border-accent-ink/10 bg-accent py-3.5 text-accent-ink"
        aria-hidden="true"
      >
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {marqueeItems.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center gap-5 px-5 font-display text-sm font-medium uppercase tracking-[0.18em]"
                >
                  {item}
                  <Asterisk className="h-3.5 w-3.5" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Container>
        <dl className="grid grid-cols-2 gap-y-8 border-b border-line py-10 lg:grid-cols-4 lg:gap-y-0 lg:py-12">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={[
                "flex flex-col-reverse gap-2",
                index % 2 === 1 ? "border-l border-line pl-5 sm:pl-8" : "",
                index > 0 ? "lg:border-l lg:border-line lg:pl-8" : "lg:border-l-0 lg:pl-0",
              ].join(" ")}
            >
              <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted sm:text-[11px]">
                {stat.label}
              </dt>
              <dd className="font-display text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

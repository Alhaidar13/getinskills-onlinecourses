import { Link } from "@tanstack/react-router";
import { Check, Sparkles } from "lucide-react";

import { formatRupiah } from "@/lib/format";
import { plans } from "@/lib/site-data";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="relative overflow-hidden py-20 sm:py-24">
      <div className="orb top-20 left-1/2 size-[36rem] -translate-x-1/2 bg-primary/20" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="pricing-title"
          eyebrow="Pricing Plans"
          title={
            <>
              Invest in Your Skills. <span className="text-gradient">Unlock Your Future.</span>
            </>
          }
          text="Choose the learning experience that fits your goals and start building valuable skills today."
        />

        <div className="mx-auto mt-16 grid max-w-5xl items-stretch gap-6 md:grid-cols-3 md:gap-5">
          {plans.map((p, i) => (
            <Reveal key={p.id} delay={i * 90} className={cn("h-full", p.recommended && "md:-my-4")}>
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1.5",
                  p.recommended
                    ? "glass-strong shadow-glow border-violet/50 bg-linear-to-b from-primary/25 to-transparent md:py-11"
                    : "glass glow-border",
                )}
              >
                {p.recommended ? (
                  <span className="bg-cta shadow-glow absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap text-primary-foreground">
                    <Sparkles className="size-3.5" />
                    Recommended
                  </span>
                ) : null}

                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.summary}</p>

                <p className="mt-6 flex items-baseline gap-2">
                  <span
                    className={cn(
                      "text-4xl font-extrabold tracking-tight",
                      p.recommended && "text-gradient",
                    )}
                  >
                    {formatRupiah(p.price)}
                  </span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">One-time payment</p>

                <ul className="mt-7 flex-1 space-y-3 border-t border-glass-border pt-7 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-violet/15 text-violet">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      <span className="text-foreground/90">{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/get-started"
                  search={{ plan: p.id }}
                  className={cn(
                    "mt-8 inline-flex items-center justify-center rounded-2xl px-6 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5",
                    p.recommended
                      ? "bg-cta shadow-glow text-primary-foreground"
                      : "border border-glass-border bg-glass hover:bg-accent/60",
                  )}
                >
                  Choose {p.name}
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

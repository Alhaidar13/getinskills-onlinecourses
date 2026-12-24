import { Quote } from "lucide-react";

import founder from "@/assets/founder-team.jpg.asset.json";

import { Reveal } from "./Reveal";

export function FounderNote() {
  return (
    <section aria-labelledby="founder-title" className="relative overflow-hidden py-20 sm:py-24">
      <div className="orb top-1/4 -left-20 size-[26rem] bg-primary/20" />
      <div className="orb right-0 bottom-0 size-[22rem] bg-pink/12" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="glass-strong grid items-center gap-10 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:p-14">
            <div className="relative mx-auto w-full max-w-xs">
              <div className="bg-brand absolute inset-4 rounded-[2rem] opacity-30 blur-3xl" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-glass-border shadow-glow">
                <img
                  src={founder.url}
                  alt="A member of the GetInSkills team"
                  width={1152}
                  height={1440}
                  loading="lazy"
                  className="size-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background/60 via-transparent to-transparent" />
              </div>
            </div>

            <div>
              <span className="glass inline-block rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide text-violet uppercase">
                A Note From GetInSkills
              </span>
              <h2
                id="founder-title"
                className="mt-5 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl"
              >
                Your Growth Is Our <span className="text-gradient">Greatest Motivation.</span>
              </h2>

              <figure className="mt-8">
                <Quote className="size-9 text-violet/60" aria-hidden="true" />
                <blockquote className="mt-4 border-l-2 border-violet/50 pl-5 text-lg leading-relaxed text-foreground/90 sm:text-xl">
                  At GetInSkills, we believe that learning should open doors to new opportunities.
                  Our goal is to make practical knowledge accessible and help everyone build the
                  skills they need to move forward.
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="bg-brand h-px w-10" />
                  <span>
                    <span className="block text-base font-semibold">GetInSkills Team</span>
                    <span className="block text-sm text-muted-foreground">
                      The people behind GetInSkills
                    </span>
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

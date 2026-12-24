import { Download, LayoutTemplate, Rocket, UsersRound, type LucideIcon } from "lucide-react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const bonuses: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Download,
    title: "Downloadable Learning Materials",
    text: "Access supplementary guides and learning resources.",
  },
  {
    icon: LayoutTemplate,
    title: "Practical Project Templates",
    text: "Apply your knowledge through structured project templates.",
  },
  {
    icon: UsersRound,
    title: "Exclusive Learning Community",
    text: "Connect and exchange knowledge with other learners.",
  },
  {
    icon: Rocket,
    title: "Career Development Resources",
    text: "Explore additional materials to support your professional growth.",
  },
];

export function Bonuses() {
  return (
    <section
      aria-labelledby="bonuses-title"
      className="relative overflow-hidden border-y border-glass-border bg-surface/50 py-20 sm:py-24"
    >
      <div className="orb -bottom-24 right-10 size-[24rem] bg-sky/12" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="bonuses-title"
          eyebrow="Exclusive Bonuses"
          title={
            <>
              More Than <span className="text-gradient">Just a Course.</span>
            </>
          }
          text="Get additional resources to make your learning journey more practical and rewarding."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bonuses.map((b, i) => (
            <Reveal key={b.title} delay={i * 90} className="h-full">
              <article className="glass glow-border group relative h-full overflow-hidden rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1.5">
                <div className="bg-brand absolute -top-16 -right-16 size-36 rounded-full opacity-15 blur-2xl transition-opacity duration-300 group-hover:opacity-30" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="bg-cta shadow-glow grid size-12 place-items-center rounded-2xl text-primary-foreground">
                      <b.icon className="size-5" strokeWidth={1.9} />
                    </span>
                    <span className="rounded-full border border-glass-border bg-glass px-2.5 py-1 text-[11px] font-semibold tracking-wide text-violet uppercase">
                      Bonus 0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg leading-snug font-semibold">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

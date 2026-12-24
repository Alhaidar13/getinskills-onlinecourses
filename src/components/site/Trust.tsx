import {
  CalendarClock,
  Hammer,
  LifeBuoy,
  ListChecks,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const points: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: CalendarClock,
    title: "Flexible Learning Access",
    text: "Learn on your own schedule, from any device.",
  },
  {
    icon: ListChecks,
    title: "Structured Learning Materials",
    text: "Clear modules that build on each other, step by step.",
  },
  {
    icon: Hammer,
    title: "Practical Skill Development",
    text: "Projects and exercises that turn knowledge into ability.",
  },
  {
    icon: LifeBuoy,
    title: "Dedicated Learning Support",
    text: "A team you can reach when you need guidance.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Learning Experience",
    text: "A private, focused space built for learning.",
  },
];

export function Trust() {
  return (
    <section
      aria-labelledby="trust-title"
      className="relative border-y border-glass-border bg-surface/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="trust-title"
          eyebrow="Our Promise"
          title={
            <>
              Learn With <span className="text-gradient">Confidence.</span>
            </>
          }
          text="Everything about GetInSkills is designed to make learning dependable and worthwhile."
        />

        <ul className="mt-14 flex flex-wrap justify-center gap-5">
          {points.map((p, i) => (
            <li
              key={p.title}
              className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)] xl:w-[calc(20%-1rem)]"
            >
              <Reveal delay={i * 80} className="h-full">
                <article className="glass glow-border group h-full rounded-3xl p-6 text-center transition-transform duration-300 hover:-translate-y-1.5">
                  <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-violet/12 text-violet transition-transform duration-300 group-hover:scale-110">
                    <p.icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-base leading-snug font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

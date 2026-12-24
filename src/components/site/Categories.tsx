import {
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Code2,
  Megaphone,
  Palette,
  Sprout,
  type LucideIcon,
} from "lucide-react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const categories: { icon: LucideIcon; name: string; text: string; tone: string }[] = [
  {
    icon: Code2,
    name: "Development",
    text: "Build websites and apps with modern tools and languages.",
    tone: "bg-sky/12 text-sky",
  },
  {
    icon: Palette,
    name: "Design & Creativity",
    text: "Shape interfaces, brands and visuals people love to use.",
    tone: "bg-pink/12 text-pink",
  },
  {
    icon: Megaphone,
    name: "Marketing",
    text: "Reach the right audience and grow with clear strategy.",
    tone: "bg-amber/12 text-amber",
  },
  {
    icon: Briefcase,
    name: "Business",
    text: "Plan, launch and lead ventures with confidence.",
    tone: "bg-violet/12 text-violet",
  },
  {
    icon: BarChart3,
    name: "Data & Analytics",
    text: "Turn raw numbers into insight and better decisions.",
    tone: "bg-mint/12 text-mint",
  },
  {
    icon: Sprout,
    name: "Personal Development",
    text: "Strengthen the habits and soft skills behind lasting growth.",
    tone: "bg-sky/12 text-sky",
  },
];

export function Categories() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-title"
      className="relative border-y border-glass-border bg-surface/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="categories-title"
          eyebrow="Categories"
          title={
            <>
              Find Your <span className="text-gradient">Learning Path.</span>
            </>
          }
          text="Choose the area you want to grow in and start with courses built for it."
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <li key={c.name}>
              <Reveal delay={(i % 3) * 90} className="h-full">
                <a
                  href="#courses"
                  className="glass glow-border group flex h-full items-start gap-4 rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <span
                    className={`grid size-12 shrink-0 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${c.tone}`}
                  >
                    <c.icon className="size-5" strokeWidth={1.9} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-lg font-semibold">{c.name}</span>
                      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                    </span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">
                      {c.text}
                    </span>
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

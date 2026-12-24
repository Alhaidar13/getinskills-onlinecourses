import {
  CalendarClock,
  FolderKanban,
  GraduationCap,
  Hammer,
  Layers,
  Route,
  Shuffle,
  UserSearch,
  type LucideIcon,
} from "lucide-react";

import { Reveal } from "./Reveal";

type Item = { icon: LucideIcon; title: string; text: string };

const problems: Item[] = [
  {
    icon: Layers,
    title: "Too Many Learning Resources",
    text: "Finding quality learning materials across different platforms can be overwhelming.",
  },
  {
    icon: Hammer,
    title: "Lack of Practical Experience",
    text: "Traditional learning often lacks hands-on projects and real-world application.",
  },
  {
    icon: UserSearch,
    title: "Difficulty Finding Quality Mentors",
    text: "Finding experienced instructors and reliable guidance is not always easy.",
  },
  {
    icon: Shuffle,
    title: "Unstructured Learning Paths",
    text: "Learning without a clear roadmap can make progress difficult.",
  },
];

const solutions: Item[] = [
  {
    icon: Route,
    title: "Structured Learning Paths",
    text: "Follow clear, step-by-step roadmaps that take you from the basics to confident mastery.",
  },
  {
    icon: GraduationCap,
    title: "Expert-Led Courses",
    text: "Learn directly from experienced practitioners who teach what the industry actually uses.",
  },
  {
    icon: FolderKanban,
    title: "Practical Hands-On Projects",
    text: "Apply every lesson to real-world projects and build a portfolio you can show.",
  },
  {
    icon: CalendarClock,
    title: "Flexible Learning Experiences",
    text: "Study at your own pace, on any device, whenever it fits your schedule.",
  },
];

function Eyebrow({ children }: { children: string }) {
  return (
    <span className="glass inline-block rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide text-violet uppercase">
      {children}
    </span>
  );
}

export function ProblemSolution() {
  return (
    <>
      <section id="about" aria-labelledby="problem-title" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>The Challenge</Eyebrow>
            <h2
              id="problem-title"
              className="mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              Learning New Skills Shouldn't Feel Complicated.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Most learners run into the same obstacles long before they reach their goals.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {problems.map((p, i) => (
              <Reveal key={p.title} delay={i * 90} className="h-full">
                <article className="h-full rounded-3xl border border-dashed border-glass-border bg-surface/60 p-6 transition-colors hover:border-pink/40">
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-xl bg-pink/10 text-pink">
                      <p.icon className="size-5" strokeWidth={1.8} />
                    </span>
                    <span className="text-sm font-semibold text-muted-foreground/60">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="solutions" aria-labelledby="solution-title" className="relative overflow-hidden py-20 sm:py-24">
        <div className="orb top-10 left-1/2 size-[34rem] -translate-x-1/2 bg-primary/20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>The GetInSkills Way</Eyebrow>
            <h2
              id="solution-title"
              className="mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              Everything You Need to Grow, <span className="text-gradient">All in One Place.</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              One platform that brings clarity, guidance, and real practice together.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {solutions.map((s, i) => (
              <Reveal key={s.title} delay={i * 90} className="h-full">
                <article className="glass glow-border h-full rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1.5">
                  <span className="bg-cta shadow-glow grid size-12 place-items-center rounded-2xl text-primary-foreground">
                    <s.icon className="size-5" strokeWidth={1.9} />
                  </span>
                  <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

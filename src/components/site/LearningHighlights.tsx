import {
  Compass,
  FolderKanban,
  Layers3,
  LineChart,
  MessagesSquare,
  Timer,
  type LucideIcon,
} from "lucide-react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const highlights: { icon: LucideIcon; title: string; text: string; tone: string }[] = [
  {
    icon: FolderKanban,
    title: "Learn by Building",
    text: "Every course is organised around projects, so new ideas are practised the moment you meet them.",
    tone: "bg-sky/12 text-sky",
  },
  {
    icon: Compass,
    title: "A Clear Path Forward",
    text: "Lessons follow a step-by-step order that takes you from the basics to working on your own.",
    tone: "bg-violet/12 text-violet",
  },
  {
    icon: Timer,
    title: "Fits Around Your Day",
    text: "Short, focused lessons make it easy to keep going before work, after class or on the weekend.",
    tone: "bg-pink/12 text-pink",
  },
  {
    icon: Layers3,
    title: "Skills You Can Show",
    text: "Finish with project work you can add to a portfolio and talk about with confidence.",
    tone: "bg-amber/12 text-amber",
  },
  {
    icon: LineChart,
    title: "Progress You Can See",
    text: "Track what you have completed and what comes next, so momentum never gets lost.",
    tone: "bg-mint/12 text-mint",
  },
  {
    icon: MessagesSquare,
    title: "Help When You Need It",
    text: "Reach out for learning support whenever a topic feels unclear or you get stuck.",
    tone: "bg-sky/12 text-sky",
  },
];

export function LearningHighlights() {
  return (
    <section aria-labelledby="highlights-title" className="relative overflow-hidden py-20 sm:py-24">
      <div className="orb top-10 left-1/2 size-[32rem] -translate-x-1/2 bg-primary/15" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="highlights-title"
          eyebrow="Learning Highlights"
          title={
            <>
              Real Learning. <span className="text-gradient">Meaningful Progress.</span>
            </>
          }
          text="What learning with GetInSkills is designed to feel like, from your first lesson to your final project."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((h, i) => (
            <Reveal key={h.title} delay={(i % 3) * 90} className="h-full">
              <article className="glass glow-border group h-full rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1.5">
                <span
                  className={`grid size-12 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${h.tone}`}
                >
                  <h.icon className="size-5" strokeWidth={1.9} />
                </span>
                <h3 className="mt-6 text-lg font-semibold">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

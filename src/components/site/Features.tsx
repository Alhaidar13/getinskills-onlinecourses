import {
  Award,
  CalendarClock,
  Check,
  FolderKanban,
  GraduationCap,
  Infinity as InfinityIcon,
  LineChart,
  PlayCircle,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function Mock({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="mt-6 flex h-28 flex-col justify-center gap-2.5 rounded-2xl border border-glass-border bg-background/50 p-4"
    >
      {children}
    </div>
  );
}

const features: { icon: LucideIcon; title: string; text: string; mock: ReactNode }[] = [
  {
    icon: GraduationCap,
    title: "Expert-Led Learning",
    text: "Lessons taught by practitioners who work in the field they teach.",
    mock: (
      <Mock>
        <div className="flex items-center gap-3">
          <span className="bg-cta grid size-9 shrink-0 place-items-center rounded-full text-primary-foreground">
            <PlayCircle className="size-4" />
          </span>
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="h-2 w-3/4 rounded-full bg-foreground/25" />
            <div className="h-2 w-1/2 rounded-full bg-foreground/12" />
          </div>
        </div>
        <div className="h-1.5 rounded-full bg-muted">
          <div className="bg-brand h-full w-2/5 rounded-full" />
        </div>
      </Mock>
    ),
  },
  {
    icon: FolderKanban,
    title: "Practical Hands-On Projects",
    text: "Apply each module to a real project you can add to your portfolio.",
    mock: (
      <Mock>
        <div className="grid grid-cols-3 gap-2">
          {["bg-sky/25", "bg-violet/25", "bg-pink/25"].map((tone) => (
            <div key={tone} className="space-y-1.5 rounded-lg border border-glass-border p-2">
              <div className={`h-6 rounded ${tone}`} />
              <div className="h-1.5 w-2/3 rounded-full bg-foreground/20" />
            </div>
          ))}
        </div>
      </Mock>
    ),
  },
  {
    icon: CalendarClock,
    title: "Flexible Learning Schedule",
    text: "Study in short sessions or long ones, on any device, at any hour.",
    mock: (
      <Mock>
        <div className="grid grid-cols-7 gap-1.5">
          {[0, 1, 0, 1, 1, 0, 1].map((on, i) => (
            <div
              key={i}
              className={`h-9 rounded-lg ${on ? "bg-brand opacity-80" : "border border-glass-border bg-glass"}`}
            />
          ))}
        </div>
        <div className="h-1.5 w-1/2 rounded-full bg-foreground/15" />
      </Mock>
    ),
  },
  {
    icon: InfinityIcon,
    title: "Lifetime Course Access",
    text: "Enroll once and return to your lessons whenever you need a refresher.",
    mock: (
      <Mock>
        {["w-4/5", "w-3/5"].map((w) => (
          <div key={w} className="flex items-center gap-2.5">
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-mint/20 text-mint">
              <Check className="size-3" />
            </span>
            <div className={`h-2 rounded-full bg-foreground/20 ${w}`} />
          </div>
        ))}
        <span className="w-fit rounded-full bg-violet/15 px-2.5 py-0.5 text-[10px] font-semibold text-violet">
          Access: Forever
        </span>
      </Mock>
    ),
  },
  {
    icon: Award,
    title: "Certificate of Completion",
    text: "Finish a course and receive a certificate to share your achievement.",
    mock: (
      <Mock>
        <div className="flex items-center gap-3 rounded-xl border border-dashed border-violet/40 p-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-amber/15 text-amber">
            <Award className="size-5" />
          </span>
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="h-2 w-2/3 rounded-full bg-foreground/25" />
            <div className="h-1.5 w-full rounded-full bg-foreground/12" />
            <div className="h-1.5 w-1/2 rounded-full bg-foreground/12" />
          </div>
        </div>
      </Mock>
    ),
  },
  {
    icon: LineChart,
    title: "Learning Progress Tracking",
    text: "See what you have completed and what comes next at a glance.",
    mock: (
      <Mock>
        <div className="flex h-full items-end gap-2">
          {["h-4", "h-7", "h-6", "h-10", "h-12", "h-16"].map((h, i) => (
            <div key={i} className={`bg-brand flex-1 rounded-t-md opacity-80 ${h}`} />
          ))}
        </div>
      </Mock>
    ),
  },
];

export function Features() {
  return (
    <section aria-labelledby="features-title" className="relative overflow-hidden py-20 sm:py-24">
      <div className="orb top-1/3 -left-24 size-[26rem] bg-sky/12" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="features-title"
          eyebrow="Platform Features"
          title={
            <>
              Everything You Need to <span className="text-gradient">Learn Better.</span>
            </>
          }
          text="Thoughtful tools that keep you focused, motivated and moving forward."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 90} className="h-full">
              <article className="glass glow-border flex h-full flex-col rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1.5">
                <span className="bg-cta shadow-glow grid size-12 place-items-center rounded-2xl text-primary-foreground">
                  <f.icon className="size-5" strokeWidth={1.9} />
                </span>
                <h3 className="mt-6 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
                <div className="mt-auto">{f.mock}</div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

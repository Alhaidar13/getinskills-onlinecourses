import {
  BarChart3,
  Briefcase,
  Code2,
  Megaphone,
  Palette,
  Pause,
  PenTool,
  Play,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useState, type CSSProperties } from "react";

import { Reveal } from "./Reveal";

// Skill areas taught on the platform, not partner companies.
const marks: { name: string; icon: LucideIcon; color: string }[] = [
  { name: "Web Development", icon: Code2, color: "var(--sky)" },
  { name: "UI/UX Design", icon: PenTool, color: "var(--pink)" },
  { name: "Data Analytics", icon: BarChart3, color: "var(--mint)" },
  { name: "Digital Marketing", icon: Megaphone, color: "var(--amber)" },
  { name: "Graphic Design", icon: Palette, color: "var(--violet)" },
  { name: "Business", icon: Briefcase, color: "var(--sky)" },
  { name: "Mobile Apps", icon: Smartphone, color: "var(--pink)" },
  { name: "AI Skills", icon: Sparkles, color: "var(--mint)" },
];

export function TrustedBy() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-labelledby="trusted-title" className="relative border-y border-glass-border bg-surface/50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="text-center">
          <h2 id="trusted-title" className="text-xl font-semibold tracking-tight text-balance sm:text-2xl">
            Trusted by Ambitious Learners and Professionals.
          </h2>
        </Reveal>

        <div className="marquee-mask group mt-10 overflow-hidden">
          <ul
            className="animate-marquee flex w-max items-center py-2 group-hover:[animation-play-state:paused]"
            style={{ animationPlayState: paused ? "paused" : undefined }}
          >
            {[...marks, ...marks].map((m, i) => (
              <li
                key={`${m.name}-${i}`}
                aria-hidden={i >= marks.length}
                style={{ "--mark": m.color } as CSSProperties}
                className="group/mark flex items-center gap-2.5 px-8 text-lg font-bold tracking-tight whitespace-nowrap text-foreground opacity-45 transition-[color,opacity,transform] duration-300 hover:-translate-y-1 hover:text-(--mark) hover:opacity-100 sm:px-10"
              >
                <m.icon
                  className="size-6 transition-transform duration-300 group-hover/mark:scale-110 group-hover/mark:-rotate-6"
                  strokeWidth={1.8}
                />
                {m.name}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex justify-center text-xs motion-reduce:hidden">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-full border border-glass-border bg-glass px-3 py-1 font-medium text-foreground transition-colors hover:bg-accent/60"
          >
            {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
            {paused ? "Play" : "Pause"}
          </button>
        </div>
      </div>
    </section>
  );
}

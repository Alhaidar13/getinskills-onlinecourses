import tutor1 from "@/assets/tutor-1.jpg.asset.json";
import tutor2 from "@/assets/tutor-2.jpg.asset.json";
import tutor3 from "@/assets/tutor-3.jpg.asset.json";
import tutor4 from "@/assets/tutor-4.jpg.asset.json";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const tutors = [
  {
    name: "Daniel Okoye",
    specialty: "Web Development & Data",
    bio: "Teaches by building: every concept is introduced through a working project you finish yourself.",
    skills: ["JavaScript", "React", "SQL"],
    image: tutor1.url,
  },
  {
    name: "Mei Tanaka",
    specialty: "UI/UX & Graphic Design",
    bio: "Focuses on clear thinking before pixels, guiding learners from research to polished interfaces.",
    skills: ["Product Design", "Prototyping", "Branding"],
    image: tutor2.url,
  },
  {
    name: "Laura Benítez",
    specialty: "Digital Marketing",
    bio: "Breaks strategy into simple, repeatable steps so campaigns feel manageable from day one.",
    skills: ["Content", "SEO", "Analytics"],
    image: tutor3.url,
  },
  {
    name: "Robert Hale",
    specialty: "Business & Entrepreneurship",
    bio: "Helps learners turn ideas into plans with practical frameworks and honest feedback.",
    skills: ["Strategy", "Finance Basics", "Leadership"],
    image: tutor4.url,
  },
];

export function Tutors() {
  return (
    <section
      id="tutors"
      aria-labelledby="tutors-title"
      className="relative border-y border-glass-border bg-surface/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="tutors-title"
          eyebrow="Expert Tutors"
          title={
            <>
              Learn From People Who <span className="text-gradient">Know Their Craft.</span>
            </>
          }
          text="Experienced instructors who explain clearly and care about your progress."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tutors.map((t, i) => (
            <Reveal key={t.name} delay={i * 90} className="h-full">
              <article className="glass glow-border group flex h-full flex-col overflow-hidden rounded-3xl transition-transform duration-300 hover:-translate-y-1.5">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={t.image}
                    alt={`Portrait of ${t.name}`}
                    width={1152}
                    height={1440}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-background via-background/10 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold">{t.name}</h3>
                  <p className="text-gradient mt-0.5 w-fit text-sm font-semibold">{t.specialty}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.bio}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {t.skills.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-glass-border bg-glass px-2.5 py-1 text-xs text-muted-foreground"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}

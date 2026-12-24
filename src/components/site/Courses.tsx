import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Clock, Signal } from "lucide-react";

import { formatRupiah } from "@/lib/format";
import { courses } from "@/lib/site-data";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Courses() {
  return (
    <section id="courses" aria-labelledby="courses-title" className="relative overflow-hidden py-20 sm:py-24">
      <div className="orb top-24 -right-24 size-[26rem] bg-pink/15" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          id="courses-title"
          eyebrow="Featured Courses"
          title={
            <>
              Explore Courses. <span className="text-gradient">Build Your Future.</span>
            </>
          }
          text="Discover practical courses designed to help you develop valuable skills and achieve your goals."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 90} className="h-full">
              <article className="glass glow-border group flex h-full flex-col overflow-hidden rounded-3xl transition-transform duration-300 hover:-translate-y-1.5">
                <div className="relative aspect-[3/2] overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.alt}
                    width={1536}
                    height={1024}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-transparent" />
                  <span className="glass-strong absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold">
                    {c.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg leading-snug font-semibold">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">by {c.instructor}</p>

                  <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-y border-glass-border py-4 text-xs text-muted-foreground">
                    <li className="flex items-center gap-1.5">
                      <Clock className="size-3.5 shrink-0 text-violet" />
                      {c.duration}
                    </li>
                    <li className="flex items-center gap-1.5">
                      <BookOpen className="size-3.5 shrink-0 text-violet" />
                      {c.lessons} lessons
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Signal className="size-3.5 shrink-0 text-violet" />
                      {c.level}
                    </li>
                  </ul>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                    <p className="text-xl font-bold tracking-tight">{formatRupiah(c.price)}</p>
                    <Link
                      to="/courses/$slug"
                      params={{ slug: c.slug }}
                      className="bg-cta shadow-glow group/btn inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                    >
                      View Course
                      <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}

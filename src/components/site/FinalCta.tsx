import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Reveal } from "./Reveal";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative px-4 py-20 sm:px-6 sm:py-24">
      <Reveal className="mx-auto max-w-7xl">
        <div className="bg-cta shadow-glow relative overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="orb -top-24 -left-16 size-72 bg-sky/40" />
          <div className="orb -right-16 -bottom-24 size-80 bg-pink/50" />
          <div
            aria-hidden="true"
            className="glass absolute top-8 left-8 hidden size-20 rotate-12 rounded-3xl lg:block"
          />
          <div
            aria-hidden="true"
            className="glass absolute right-10 bottom-10 hidden size-28 -rotate-12 rounded-[2rem] lg:block"
          />

          <div className="relative mx-auto max-w-3xl">
            <h2
              id="cta-title"
              className="text-3xl leading-tight font-extrabold tracking-tight text-balance text-primary-foreground sm:text-4xl lg:text-5xl"
            >
              Your Future Starts With the Skills You Build Today.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
              Take the next step in your learning journey. Discover new opportunities, develop your
              abilities, and turn your ambitions into achievements.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/"
                hash="courses"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-foreground px-7 py-3.5 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5"
              >
                Explore Courses
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/get-started"
                className="glass inline-flex items-center justify-center rounded-2xl px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-foreground/15"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

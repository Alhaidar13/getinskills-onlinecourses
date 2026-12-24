import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, Check, Clock, Signal, UserRound } from "lucide-react";

import { PageShell } from "@/components/site/PageShell";
import { formatRupiah } from "@/lib/format";
import { courses } from "@/lib/site-data";

export const Route = createFileRoute("/courses/$slug")({
  loader: ({ params }) => {
    const course = courses.find((c) => c.slug === params.slug);
    if (!course) throw notFound();
    return course;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Course — GetInSkills" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.title} — GetInSkills`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CoursePage,
  notFoundComponent: CourseNotFound,
  errorComponent: CourseError,
});

function BackLink() {
  return (
    <Link
      to="/"
      hash="courses"
      className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
    >
      <ArrowLeft className="size-4" />
      All courses
    </Link>
  );
}

function CourseNotFound() {
  return (
    <PageShell>
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <h1 className="text-3xl font-bold tracking-tight">We couldn't find that course.</h1>
        <p className="mt-4 text-muted-foreground">It may have moved. Browse the full catalog instead.</p>
        <div className="mt-8">
          <BackLink />
        </div>
      </div>
    </PageShell>
  );
}

function CourseError() {
  return (
    <PageShell>
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <h1 className="text-3xl font-bold tracking-tight">This course didn't load.</h1>
        <p className="mt-4 text-muted-foreground">Please try again in a moment.</p>
        <div className="mt-8">
          <BackLink />
        </div>
      </div>
    </PageShell>
  );
}

function CoursePage() {
  const c = Route.useLoaderData();
  const facts = [
    { icon: Clock, label: c.duration },
    { icon: BookOpen, label: `${c.lessons} lessons` },
    { icon: Signal, label: c.level },
    { icon: UserRound, label: `Taught by ${c.instructor}` },
  ];

  return (
    <PageShell>
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-6 sm:pt-14 sm:pb-24">
        <BackLink />

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="animate-rise min-w-0">
            <span className="glass inline-block rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide text-violet uppercase">
              {c.category}
            </span>
            <h1 className="mt-5 text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl">
              {c.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {c.description}
            </p>

            <ul className="mt-8 flex flex-wrap gap-3">
              {facts.map((f) => (
                <li
                  key={f.label}
                  className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm"
                >
                  <f.icon className="size-4 shrink-0 text-violet" />
                  {f.label}
                </li>
              ))}
            </ul>

            <section aria-labelledby="outcomes-title" className="glass mt-10 rounded-3xl p-6 sm:p-8">
              <h2 id="outcomes-title" className="text-xl font-bold tracking-tight">
                What you will learn
              </h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {c.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-3 text-sm leading-relaxed">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-violet/15 text-violet">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {o}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="glass-strong overflow-hidden rounded-3xl">
              <img
                src={c.image}
                alt={c.alt}
                width={1536}
                height={1024}
                fetchPriority="high"
                className="aspect-[3/2] w-full object-cover"
              />
              <div className="p-6 sm:p-7">
                <p className="text-sm text-muted-foreground">Course price</p>
                <p className="text-gradient mt-1 w-fit text-4xl font-extrabold tracking-tight">
                  {formatRupiah(c.price)}
                </p>
                <Link
                  to="/get-started"
                  search={{ course: c.slug }}
                  className="bg-cta shadow-glow group mt-6 flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  Enroll in This Course
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/"
                  hash="pricing"
                  className="mt-3 flex items-center justify-center rounded-2xl border border-glass-border bg-glass px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-accent/60"
                >
                  Compare Plans
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </PageShell>
  );
}

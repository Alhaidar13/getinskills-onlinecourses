import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Mail } from "lucide-react";

import { PageShell } from "@/components/site/PageShell";
import { formatRupiah } from "@/lib/format";
import { contact, courses, enrollMailto, plans } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const title = "Get Started — GetInSkills";
const description =
  "Choose a plan or a course and enroll with the GetInSkills team to start building new skills.";

export const Route = createFileRoute("/get-started")({
  validateSearch: (search: Record<string, unknown>): { plan?: string; course?: string } => {
    const plan = search["plan"];
    const course = search["course"];
    return {
      ...(typeof plan === "string" ? { plan } : {}),
      ...(typeof course === "string" ? { course } : {}),
    };
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GetStarted,
});

const steps = [
  { title: "Choose what to learn", text: "Pick a plan below, or a single course from the catalog." },
  { title: "Send us your enrollment request", text: "Email our team and we will confirm the details with you." },
  { title: "Start learning", text: "We set up your access and you begin at your own pace." },
];

function GetStarted() {
  const search = Route.useSearch();
  const course = courses.find((c) => c.slug === search.course);
  const selectedPlan = plans.find((p) => p.id === search.plan) ?? (course ? undefined : plans[1]);
  const choice = course ? course.title : selectedPlan ? `${selectedPlan.name} plan` : "GetInSkills";

  return (
    <PageShell>
      <div className="mx-auto max-w-5xl px-4 pt-12 pb-20 sm:px-6 sm:pt-16 sm:pb-24">
        <div className="animate-rise mx-auto max-w-2xl text-center">
          <span className="glass inline-block rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide text-violet uppercase">
            Get Started
          </span>
          <h1 className="mt-5 text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl">
            Begin Your <span className="text-gradient">Learning Journey.</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Enrollment is handled personally by our team. Choose what you would like to learn and
            send us a request by email.
          </p>
        </div>

        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="glass rounded-3xl p-6">
              <span className="bg-cta shadow-glow grid size-10 place-items-center rounded-xl text-sm font-bold text-primary-foreground">
                {i + 1}
              </span>
              <h2 className="mt-5 text-lg font-semibold">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>

        {course ? (
          <div className="glass mt-10 flex flex-col gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-sm text-muted-foreground">Selected course</p>
              <p className="mt-1 text-lg font-semibold">{course.title}</p>
            </div>
            <p className="text-gradient w-fit text-2xl font-extrabold">{formatRupiah(course.price)}</p>
          </div>
        ) : (
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {plans.map((p) => {
              const active = p.id === selectedPlan?.id;
              return (
                <Link
                  key={p.id}
                  to="/get-started"
                  search={{ plan: p.id }}
                  resetScroll={false}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "rounded-3xl p-6 transition-colors",
                    active ? "glass-strong border-violet/60 shadow-glow" : "glass hover:bg-accent/40",
                  )}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="text-lg font-semibold">{p.name}</span>
                    <span
                      className={cn(
                        "grid size-6 place-items-center rounded-full border border-glass-border",
                        active && "bg-cta border-transparent text-primary-foreground",
                      )}
                    >
                      {active ? <Check className="size-3.5" strokeWidth={3} /> : null}
                    </span>
                  </span>
                  <span className="mt-3 block text-2xl font-extrabold tracking-tight">
                    {formatRupiah(p.price)}
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">One-time payment</span>
                </Link>
              );
            })}
          </div>
        )}

        <div className="glass-strong mt-8 rounded-3xl p-6 text-center sm:p-10">
          <h2 className="text-2xl font-bold tracking-tight">Request enrollment: {choice}</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Send us an email and we will reply with the next steps and available payment options.
            No payment is taken on this website.
          </p>
          <a
            href={enrollMailto(`Enrollment request: ${choice}`)}
            className="bg-cta shadow-glow mt-7 inline-flex max-w-full items-center justify-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            <Mail className="size-4 shrink-0" />
            Email Us to Enroll
          </a>
          <p className="mt-4 text-sm break-all text-muted-foreground">{contact.email}</p>
        </div>
      </div>
    </PageShell>
  );
}

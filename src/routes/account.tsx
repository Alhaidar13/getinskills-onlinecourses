import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, LineChart, LockKeyhole, Mail } from "lucide-react";

import { PageShell } from "@/components/site/PageShell";
import { contact } from "@/lib/site-data";

const title = "Account Access — GetInSkills";
const description = "How learner accounts work on GetInSkills and how to get access to your courses.";

export const Route = createFileRoute("/account")({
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
  component: Account,
});

const perks = [
  { icon: BookOpen, text: "All your enrolled courses in one place" },
  { icon: LineChart, text: "Progress tracking across every lesson" },
];

function Account() {
  return (
    <PageShell>
      <div className="mx-auto max-w-xl px-4 pt-12 pb-20 sm:px-6 sm:pt-20 sm:pb-28">
        <div className="glass-strong animate-rise rounded-[2rem] p-7 text-center sm:p-10">
          <span className="bg-cta shadow-glow mx-auto grid size-14 place-items-center rounded-2xl text-primary-foreground">
            <LockKeyhole className="size-6" />
          </span>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-balance">
            Account <span className="text-gradient">Access</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Online sign in and self-service registration are not open yet. For now, our team
            creates your learner access for you when you enroll.
          </p>

          <ul className="mt-7 space-y-3 text-left">
            {perks.map((p) => (
              <li key={p.text} className="glass flex items-center gap-3 rounded-2xl px-4 py-3 text-sm">
                <p.icon className="size-4 shrink-0 text-violet" />
                {p.text}
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <Link
              to="/get-started"
              className="bg-cta shadow-glow inline-flex items-center justify-center rounded-2xl px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Get Started
            </Link>
            <a
              href={`mailto:${contact.email}?subject=${encodeURIComponent("Account access")}`}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-glass-border bg-glass px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-accent/60"
            >
              <Mail className="size-4" />
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

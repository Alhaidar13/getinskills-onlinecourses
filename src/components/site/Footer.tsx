import { Link } from "@tanstack/react-router";
import { Mail } from "lucide-react";

import { contact, courses } from "@/lib/site-data";

import { Logo } from "./Navbar";

const quickLinks = [
  { label: "Home", hash: "home" },
  { label: "Courses", hash: "courses" },
  { label: "Categories", hash: "categories" },
  { label: "Tutors", hash: "tutors" },
  { label: "About", hash: "about" },
  { label: "Contact", hash: "contact" },
];

const linkClass = "text-sm text-muted-foreground transition-colors hover:text-foreground";

export function Footer() {
  return (
    <footer id="contact" className="relative border-t border-glass-border bg-surface/60">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              GetInSkills is an online learning platform designed to help individuals develop
              practical skills, explore new opportunities, and grow with confidence.
            </p>
          </div>

          <nav aria-label="Quick links">
            <h2 className="text-sm font-semibold tracking-wide uppercase">Quick Links</h2>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link to="/" hash={l.hash} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Learning categories">
            <h2 className="text-sm font-semibold tracking-wide uppercase">Learning Categories</h2>
            <ul className="mt-5 space-y-3">
              {courses.map((c) => (
                <li key={c.slug}>
                  <Link to="/courses/$slug" params={{ slug: c.slug }} className={linkClass}>
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold tracking-wide uppercase">Contact</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Questions about courses, plans or enrollment? Our team is happy to help.
            </p>
            <a
              href={`mailto:${contact.email}`}
              className="glass mt-4 inline-flex max-w-full items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-accent/60"
            >
              <Mail className="size-4 shrink-0 text-violet" />
              <span className="truncate">{contact.email}</span>
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-glass-border pt-8 sm:flex-row">
          <p className="text-center text-sm text-muted-foreground">
            © 2026 GetInSkills. All rights reserved.
          </p>
          <ul className="flex items-center gap-6">
            <li>
              <Link to="/privacy" className={linkClass}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className={linkClass}>
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

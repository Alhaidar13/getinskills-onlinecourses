import { Link } from "@tanstack/react-router";
import { GraduationCap, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { label: "Home", hash: "home" },
  { label: "Courses", hash: "courses" },
  { label: "Categories", hash: "categories" },
  { label: "Pricing", hash: "pricing" },
  { label: "Tutors", hash: "tutors" },
  { label: "About", hash: "about" },
  { label: "Contact", hash: "contact" },
];

export function Logo() {
  return (
    <Link
      to="/"
      hash="home"
      className="flex shrink-0 items-center gap-2.5"
      aria-label="GetInSkills home"
    >
      <span className="bg-cta shadow-glow grid size-9 place-items-center rounded-xl text-primary-foreground">
        <GraduationCap className="size-5" strokeWidth={2.2} />
      </span>
      <span className="text-lg font-bold tracking-tight">
        GetIn<span className="text-gradient">Skills</span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <nav
        aria-label="Main"
        className="glass-strong mx-auto max-w-7xl rounded-2xl px-4 py-3 sm:px-6"
      >
        <div className="flex items-center justify-between gap-4">
          <Logo />

          <ul className="hidden items-center gap-1 xl:flex">
            {links.map((l) => (
              <li key={l.label}>
                <Link
                  to="/"
                  hash={l.hash}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-glass hover:text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                to="/account"
                className="rounded-xl px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-glass"
              >
                Sign In
              </Link>
              <Link
                to="/account"
                className="bg-cta shadow-glow rounded-xl px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Create Account
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-10 place-items-center rounded-xl border border-glass-border bg-glass xl:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div
            id="mobile-menu"
            className="animate-rise mt-3 border-t border-glass-border pt-3 xl:hidden"
          >
            <ul className="grid grid-cols-2 gap-1 sm:grid-cols-4">
              {links.map((l) => (
                <li key={l.label}>
                  <Link
                    to="/"
                    hash={l.hash}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-glass hover:text-foreground"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:hidden">
              <Link
                to="/account"
                onClick={() => setOpen(false)}
                className="rounded-xl border border-glass-border bg-glass px-4 py-3 text-center text-sm font-semibold"
              >
                Sign In
              </Link>
              <Link
                to="/account"
                onClick={() => setOpen(false)}
                className="bg-cta rounded-xl px-4 py-3 text-center text-sm font-semibold text-primary-foreground"
              >
                Create Account
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

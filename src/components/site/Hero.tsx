import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  BookOpen,
  GraduationCap,
  PlayCircle,
  LayoutGrid,
  MonitorSmartphone,
  Sparkles,
} from "lucide-react";

import heroStudent from "@/assets/hero-student.jpg.asset.json";


const stats = [
  { icon: BookOpen, value: "6", label: "Featured Courses" },
  { icon: LayoutGrid, value: "6", label: "Learning Categories" },
  { icon: GraduationCap, value: "100%", label: "Online & Self-Paced" },
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="orb -top-32 -left-24 size-[28rem] bg-primary/30" />
      <div className="orb top-40 right-0 size-[24rem] bg-pink/20" />
      <div className="orb bottom-0 left-1/3 size-[20rem] bg-sky/15" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pt-10 pb-20 sm:px-6 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pt-20 lg:pb-28">
        <div className="animate-rise">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide text-violet uppercase">
            <Sparkles className="size-3.5" />
            E-Learning Platform
          </span>

          <h1 className="mt-6 text-4xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Unlock Your Potential. <span className="text-gradient">Master New Skills.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            GetInSkills helps you build practical, career-ready skills through expert-led online
            courses, hands-on projects, and flexible learning that fits around your life — at your
            own pace, from anywhere.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/"
              hash="courses"
              className="bg-cta shadow-glow group inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Explore Courses
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/get-started"
              className="glass inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-accent/60"
            >
              <PlayCircle className="size-4 text-violet" />
              Get Started
            </Link>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-3 divide-x divide-glass-border">
            {stats.map((s) => (
              <div key={s.label} className="px-3 first:pl-0 sm:px-6">
                <s.icon className="size-5 text-violet" strokeWidth={1.8} />
                <dd className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{s.value}</dd>
                <dt className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="bg-brand absolute inset-6 rounded-[2.5rem] opacity-30 blur-3xl" />

          <div className="relative mx-auto aspect-[4/5] w-[88%] sm:w-[82%] overflow-hidden rounded-[2rem] border border-glass-border shadow-glow">
            <img
              src={heroStudent.url}
              alt="A student smiling while holding a laptop"
              width={1152}
              height={1440}
              fetchPriority="high"
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-background/70 via-transparent to-transparent" />
          </div>

          {/* Course preview card */}
          <div className="glass-strong animate-float absolute bottom-4 -left-1 w-48 rounded-2xl p-4 sm:top-8 sm:bottom-auto sm:left-0 sm:w-56">
            <div className="flex items-center gap-3">
              <span className="bg-cta grid size-10 shrink-0 place-items-center rounded-xl text-primary-foreground">
                <PlayCircle className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">UI/UX Design Basics</p>
                <p className="text-xs text-muted-foreground">Lesson 8 of 12</p>
              </div>
            </div>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
              <div className="bg-brand h-full w-2/3 rounded-full" />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">68% completed</p>
          </div>

          {/* Flexible learning card */}
          <div className="glass-strong animate-float-slow absolute top-4 -right-1 w-36 rounded-2xl p-3 sm:top-1/2 sm:right-0 sm:w-44 sm:p-4">
            <span className="grid size-9 place-items-center rounded-xl bg-pink/15 text-pink">
              <MonitorSmartphone className="size-4.5" />
            </span>
            <p className="mt-3 text-sm font-semibold">Learn anywhere</p>
            <p className="text-xs text-muted-foreground">On any device, at your pace</p>
          </div>

          {/* Certificate card */}
          <div className="glass-strong animate-float absolute bottom-6 left-10 hidden items-center gap-3 rounded-2xl p-4 sm:flex">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky/15 text-sky">
              <Award className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold">Certificate earned</p>
              <p className="text-xs text-muted-foreground">Data Analytics Path</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

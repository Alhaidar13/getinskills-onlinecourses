import { createFileRoute } from "@tanstack/react-router";

import { Bonuses } from "@/components/site/Bonuses";
import { Categories } from "@/components/site/Categories";
import { Courses } from "@/components/site/Courses";
import { Faq } from "@/components/site/Faq";
import { Features } from "@/components/site/Features";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";
import { FounderNote } from "@/components/site/FounderNote";
import { Hero } from "@/components/site/Hero";
import { LearningHighlights } from "@/components/site/LearningHighlights";
import { Navbar } from "@/components/site/Navbar";
import { Pricing } from "@/components/site/Pricing";
import { ProblemSolution } from "@/components/site/ProblemSolution";
import { Trust } from "@/components/site/Trust";
import { TrustedBy } from "@/components/site/TrustedBy";
import { Tutors } from "@/components/site/Tutors";

const title = "GetInSkills — Unlock Your Potential. Master New Skills.";
const description =
  "Build practical, career-ready skills with expert-led online courses, hands-on projects, and flexible learning on GetInSkills.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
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
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <ProblemSolution />
        <Courses />
        <Categories />
        <Features />
        <Tutors />
        <LearningHighlights />
        <Bonuses />
        <Pricing />
        <Trust />
        <FounderNote />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

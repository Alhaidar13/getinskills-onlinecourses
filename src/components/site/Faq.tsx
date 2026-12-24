import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const faqs = [
  {
    q: "What is GetInSkills?",
    a: "GetInSkills is an online learning platform that helps you build practical skills through structured courses, hands-on projects and flexible, self-paced lessons.",
  },
  {
    q: "How do I enroll in a course?",
    a: "Pick a course or a plan, then choose Get Started. Our team will guide you through enrollment and set up your access.",
  },
  {
    q: "Are the courses suitable for beginners?",
    a: "Yes. Courses start from the fundamentals and build up step by step, and each course page shows the level it is designed for.",
  },
  {
    q: "Do I receive a certificate after completing a course?",
    a: "A certificate of completion is included with the Pro and Premium plans once you finish a course.",
  },
  {
    q: "Can I access courses on mobile devices?",
    a: "Yes. GetInSkills is designed to work on phones, tablets and computers, so you can learn wherever you are.",
  },
  {
    q: "How long can I access purchased courses?",
    a: "Courses you enroll in stay available to you, so you can return to the lessons whenever you need a refresher.",
  },
  {
    q: "What payment methods are available?",
    a: "The available payment options are shared with you when you enroll. If you have a preferred method, let our team know and we will confirm whether it is supported.",
  },
  {
    q: "Can I get support if I have difficulties?",
    a: "Yes. You can contact our team at any time for help with your learning, your access or anything else you need.",
  },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative overflow-hidden py-20 sm:py-24">
      <div className="orb top-1/3 -right-24 size-[24rem] bg-pink/12" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title={
            <>
              Frequently Asked <span className="text-gradient">Questions.</span>
            </>
          }
          text="Quick answers to the things learners ask most."
        />

        <Reveal className="mt-12">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`faq-${i}`}
                className="glass rounded-2xl border px-5 transition-colors data-[state=open]:border-violet/40 sm:px-6"
              >
                <AccordionTrigger className="gap-4 py-5 text-base font-semibold hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[15px] leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

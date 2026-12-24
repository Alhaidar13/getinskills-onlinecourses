import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { contact } from "@/lib/site-data";

const title = "Terms & Conditions — GetInSkills";
const description = "The terms that apply when you use the GetInSkills website and courses.";

export const Route = createFileRoute("/terms")({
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
  component: () => (
    <LegalPage
      title="Terms & Conditions"
      intro="These terms apply when you use the GetInSkills website and learning materials."
      sections={[
        {
          heading: "Using GetInSkills",
          body: "Course materials are provided for your personal learning. Please do not copy, resell or redistribute them without our written permission.",
        },
        {
          heading: "Enrollment and payment",
          body: "Prices are shown in Indonesian Rupiah. Enrollment is confirmed by our team, and payment details are agreed with you directly before you are charged. No payment is taken on this website.",
        },
        {
          heading: "Learning outcomes",
          body: "Courses are designed to help you build practical skills. Results depend on your own effort, and we do not guarantee specific career or income outcomes.",
        },
        {
          heading: "Questions",
          body: `If anything in these terms is unclear, write to ${contact.email} and we will be glad to help.`,
        },
      ]}
    />
  ),
});

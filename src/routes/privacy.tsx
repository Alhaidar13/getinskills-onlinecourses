import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { contact } from "@/lib/site-data";

const title = "Privacy Policy — GetInSkills";
const description = "How GetInSkills handles the information you share with us.";

export const Route = createFileRoute("/privacy")({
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
      title="Privacy Policy"
      intro="This page explains what information GetInSkills receives from you and how it is used."
      sections={[
        {
          heading: "Information you share with us",
          body: "This website does not ask you to create an account or submit forms. When you email us, we receive your email address and whatever you choose to include in your message.",
        },
        {
          heading: "How we use it",
          body: "We use the details you send only to answer your questions, arrange your enrollment and support your learning.",
        },
        {
          heading: "Sharing",
          body: "We do not sell your personal information. We share it only when needed to provide the service you asked for or when the law requires it.",
        },
        {
          heading: "Your choices",
          body: `You can ask us to correct or delete the information we hold about you at any time by writing to ${contact.email}.`,
        },
      ]}
    />
  ),
});

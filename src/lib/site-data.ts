import business from "@/assets/course-business.jpg.asset.json";
import dataAnalytics from "@/assets/course-data-analytics.jpg.asset.json";
import digitalMarketing from "@/assets/course-digital-marketing.jpg.asset.json";
import graphicDesign from "@/assets/course-graphic-design.jpg.asset.json";
import uiux from "@/assets/course-uiux-design.jpg.asset.json";
import webDev from "@/assets/course-web-development.jpg.asset.json";

export const contact = {
  email: "hello@getinskills.com",
};

export function enrollMailto(subject: string): string {
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;
}

export type Plan = {
  id: string;
  name: string;
  price: number;
  summary: string;
  recommended: boolean;
  features: string[];
};

export const plans: Plan[] = [
  {
    id: "basic",
    name: "Basic",
    price: 149000,
    summary: "A simple way to start learning.",
    recommended: false,
    features: [
      "Access to selected courses",
      "Course learning materials",
      "Progress tracking",
      "Community access",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: 299000,
    summary: "The complete learning experience.",
    recommended: true,
    features: [
      "Full access to available courses",
      "Downloadable learning resources",
      "Practical project materials",
      "Certificate of completion",
      "Priority learning support",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 499000,
    summary: "Extra depth and extra support.",
    recommended: false,
    features: [
      "Everything in Pro",
      "Exclusive learning resources",
      "Advanced project materials",
      "Premium community access",
      "Additional learning support",
    ],
  },
];

export type Course = {
  slug: string;
  title: string;
  shortName: string;
  instructor: string;
  category: string;
  level: string;
  duration: string;
  lessons: number;
  price: number;
  image: string;
  alt: string;
  description: string;
  outcomes: string[];
};

export const courses: Course[] = [
  {
    slug: "web-development",
    title: "Complete Web Development",
    shortName: "Web Development",
    instructor: "Daniel Okoye",
    category: "Development",
    level: "Beginner friendly",
    duration: "42 hours",
    lessons: 96,
    price: 599000,
    image: webDev.url,
    alt: "Developer desk with code on two screens",
    description:
      "Go from your first line of HTML to a complete, responsive website. Each module ends with a small project so you practise what you just learned.",
    outcomes: [
      "Structure pages with clean, semantic HTML",
      "Style responsive layouts with modern CSS",
      "Add interactivity with JavaScript",
      "Build and publish a complete portfolio site",
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design Masterclass",
    shortName: "UI/UX Design",
    instructor: "Mei Tanaka",
    category: "Design & Creativity",
    level: "Beginner friendly",
    duration: "28 hours",
    lessons: 64,
    price: 549000,
    image: uiux.url,
    alt: "Tablet and laptop showing app interface designs",
    description:
      "Learn to design interfaces people enjoy using, from early research and wireframes to a polished, clickable prototype.",
    outcomes: [
      "Turn user needs into clear user flows",
      "Sketch wireframes and refine them into screens",
      "Apply layout, colour and typography with intent",
      "Present a prototype as a portfolio case study",
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing Strategy",
    shortName: "Digital Marketing",
    instructor: "Laura Benítez",
    category: "Marketing",
    level: "All levels",
    duration: "20 hours",
    lessons: 48,
    price: 449000,
    image: digitalMarketing.url,
    alt: "Laptop showing marketing growth charts",
    description:
      "Plan marketing that reaches the right people. You will build a simple strategy step by step and learn how to measure what works.",
    outcomes: [
      "Define an audience and a clear message",
      "Plan content for search and social channels",
      "Read the numbers that matter in a campaign",
      "Write a marketing plan you can put to use",
    ],
  },
  {
    slug: "graphic-design",
    title: "Graphic Design Fundamentals",
    shortName: "Graphic Design",
    instructor: "Mei Tanaka",
    category: "Design & Creativity",
    level: "Beginner friendly",
    duration: "18 hours",
    lessons: 40,
    price: 399000,
    image: graphicDesign.url,
    alt: "Drawing tablet with colourful artwork and colour swatches",
    description:
      "A friendly introduction to visual design. Understand layout, colour and type, then apply them to posters, social graphics and brand pieces.",
    outcomes: [
      "Compose balanced layouts with hierarchy",
      "Choose colour palettes and type pairings",
      "Design graphics for print and social media",
      "Create a small brand identity project",
    ],
  },
  {
    slug: "data-analytics",
    title: "Data Analytics & Visualization",
    shortName: "Data Analytics",
    instructor: "Daniel Okoye",
    category: "Data & Analytics",
    level: "All levels",
    duration: "32 hours",
    lessons: 72,
    price: 579000,
    image: dataAnalytics.url,
    alt: "Monitor showing a data dashboard with charts",
    description:
      "Turn raw numbers into clear answers. Clean and explore data, then present your findings in charts and dashboards people understand.",
    outcomes: [
      "Clean and organise data in spreadsheets",
      "Ask questions of data with SQL basics",
      "Choose the right chart for each message",
      "Build a dashboard that tells a clear story",
    ],
  },
  {
    slug: "business",
    title: "Business & Entrepreneurship",
    shortName: "Business",
    instructor: "Robert Hale",
    category: "Business",
    level: "All levels",
    duration: "16 hours",
    lessons: 36,
    price: 349000,
    image: business.url,
    alt: "Notebook with business sketches on a meeting table",
    description:
      "Shape an idea into a plan. Work through practical frameworks for customers, pricing and finances, and leave with a plan of your own.",
    outcomes: [
      "Test an idea against a real customer need",
      "Map a simple business model",
      "Understand pricing and basic finances",
      "Write a one-page plan for your venture",
    ],
  },
];

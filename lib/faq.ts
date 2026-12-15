/**
 * The FAQ shown on the home page. The visible list (components/FAQ) and the
 * FAQPage structured data (app/(site)/page.tsx) both read from here, so what
 * search engines see always matches what visitors see.
 */
export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: "What tech stack do you specialize in?",
    a: "We are language-agnostic but favor high-performance stacks including React/Next.js, Python, and FastAPI, deployed primarily on AWS or GCP infrastructure.",
  },
  {
    q: "Do you work with startups or only enterprises?",
    a: "We maintain two distinct streams: Enterprise Transformation for established firms and Rapid Scale acceleration for high-growth, venture-backed startups.",
  },
  {
    q: "What is your typical project timeline?",
    a: "Depends upon project's complexity, Lets discuss you needs, and find out the appropriate timeline for your project.",
  },
];

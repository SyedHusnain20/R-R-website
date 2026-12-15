/**
 * The original FAQ. The live FAQ is edited in the admin panel (table `faqs`);
 * this list seeds that table and is shown only when Supabase is not configured
 * or the table does not exist yet (see lib/content.ts).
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

import type { Project } from "@/lib/types";

/**
 * The projects that used to be hard-coded in components/Projects.
 *
 * Two uses:
 *  1. Source for supabase/seed.sql (run `npm run db:seed-sql` after editing).
 *  2. Fallback so the site still shows projects if Supabase is not
 *     configured yet (e.g. local dev before setup).
 *
 * Only facts from your original card text are used. Fields left empty
 * (problem, results, metrics, video...) are hidden on the detail page until
 * you fill them in from the admin panel. The old "xyz.com" placeholder
 * links were dropped (liveUrl: null); add real ones in the admin.
 */
const base: Pick<
  Project,
  | "workflowImage" | "problem" | "solution" | "results" | "metrics" | "videoUrl"
  | "galleryImages" | "presentationUrl" | "liveUrl" | "repoUrl" | "client" | "year" | "published"
> = {
  workflowImage: null,
  problem: null,
  solution: null,
  results: null,
  metrics: [],
  videoUrl: null,
  galleryImages: [],
  presentationUrl: null,
  liveUrl: null,
  repoUrl: null,
  client: null,
  year: null,
  published: true,
};

export const SEED_PROJECTS: Project[] = [
  {
    ...base,
    id: "seed-5s-qr-audit",
    slug: "5s-digitization-qr-audit-system",
    title: "5S Digitization & QR Audit System",
    tagline:
      "A digitized material-addressing audit system built for a live manufacturing floor — QR codes on every rack trigger a mobile Microsoft Forms audit, with Power Automate routing real-time discrepancy alerts over Outlook.",
    category: "business",
    tag: "Business Process Automation",
    coverImage: null,
    icon: "QrCode",
    techs: ["QR Code", "Microsoft Forms", "Power Automate", "Outlook API"],
    sortOrder: 1,
    description:
      "A digitized material-addressing audit system built for a live manufacturing floor.\n\nEvery rack carries a QR code. Scanning it opens a mobile Microsoft Forms audit for that location, and Power Automate routes real-time discrepancy alerts to the right people over Outlook.",
    workflowSteps: [
      { title: "Tag every rack", description: "Each rack location gets its own QR code." },
      { title: "Scan to audit", description: "The auditor scans the code and completes the mobile Microsoft Forms audit." },
      { title: "Detect discrepancies", description: "Power Automate checks each submission for discrepancies." },
      { title: "Alert in real time", description: "Discrepancy alerts are sent over Outlook to the responsible team." },
    ],
    solution:
      "QR-triggered mobile audits replace manual material-addressing checks, with automated alerts when something is off.",
  },
  {
    ...base,
    id: "seed-shelf-life-alert",
    slug: "shelf-life-item-alert-mechanism",
    title: "Shelf-Life Item Alert Mechanism",
    tagline:
      "An automated Power Automate flow that scans inventory daily, flags items nearing expiry, and emails stakeholders a formatted alert table.",
    category: "business",
    tag: "Process Automation",
    coverImage: null,
    icon: "Bell",
    techs: ["Power Automate", "Excel", "Outlook"],
    sortOrder: 2,
    description:
      "An automated Power Automate flow that scans inventory every day, flags items that are close to expiry, and emails stakeholders a formatted alert table.",
    workflowSteps: [
      { title: "Daily scan", description: "A scheduled Power Automate flow reads the inventory in Excel." },
      { title: "Flag near-expiry items", description: "Items approaching their expiry date are identified." },
      { title: "Email the alert", description: "Stakeholders receive a formatted alert table in Outlook." },
    ],
  },
  {
    ...base,
    id: "seed-shariahease",
    slug: "shariahease",
    title: "ShariahEase — Islamic Finance Platform",
    tagline:
      "An AI-powered Islamic finance suite pairing a Shariah-compliant RAG chatbot with a Zakat calculator, halal stock screener, and a live WhatsApp assistant for on-demand guidance.",
    category: "ai-software",
    tag: "FinTech",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC3V2D1liB7TBzchWrDGRmbBfhaUXpET6T9vs5gv6l8wlKLl4VR_Uv0W51c-sWwlfu7QkdyQFwmGxon-ZTr1cDHjYCuQK84KwGJEnHZvv5SwoZn3KZRXGtZhSvKUVT__Qc1f1_LNgzfYkKyLf1YqSjoq2796JpckHTfdLRzjNBmFrXurINZzETMLjRVukWzfHsadDIlUZz7j1WAGmRn3Nr_PTf8ERHpX7INfEjB1kyTnMQzPU475-Lyvb7kIGdG_u5dwv-vfR6EGWO5",
    icon: "Sparkles",
    techs: ["FastAPI", "Llama 3.3-70B", "FAISS", "RAG", "WhatsApp API"],
    sortOrder: 1,
    description:
      "An AI-powered Islamic finance suite.\n\nIt pairs a Shariah-compliant RAG chatbot with a Zakat calculator, a halal stock screener, and a live WhatsApp assistant for on-demand guidance.",
    workflowSteps: [],
  },
  {
    ...base,
    id: "seed-qanoondaan",
    slug: "qanoondaan",
    title: "QanoonDaan",
    tagline:
      "A Pakistani legal-advisory RAG chatbot with hybrid BM25 + FAISS retrieval, a 6-way query classifier, and hardened anti-hallucination prompting.",
    category: "ai-software",
    tag: "LegalTech",
    coverImage: null,
    icon: "Scale",
    techs: ["FastAPI", "Groq Llama 3.3", "BM25+FAISS"],
    sortOrder: 2,
    description:
      "A Pakistani legal-advisory RAG chatbot.\n\nIt uses hybrid BM25 + FAISS retrieval, a 6-way query classifier, and hardened anti-hallucination prompting.",
    workflowSteps: [],
  },
  {
    ...base,
    id: "seed-resufit",
    slug: "resufit",
    title: "ResuFit",
    tagline:
      "An AI-powered resume screening API that scores candidate fit with NLP similarity models, deployed as a live FastAPI service.",
    category: "ai-software",
    tag: "AI/ML",
    coverImage: null,
    icon: "FileSearch",
    techs: ["FastAPI", "spaCy", "Scikit-learn"],
    sortOrder: 3,
    description:
      "An AI-powered resume screening API that scores candidate fit with NLP similarity models, deployed as a live FastAPI service.",
    workflowSteps: [],
  },
];

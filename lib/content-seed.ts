/**
 * The Services and "Engineering Protocol" text exactly as it was hard-coded in
 * components/Services before Phase 9. Used in two places:
 *  - the site falls back to it when Supabase is not configured (local dev) or
 *    the Phase 9 tables have not been created yet,
 *  - `npm run db:seed-sql` turns it into supabase/phase9-seed.sql.
 * Keep the wording as it is. Edit it later in the admin panel instead.
 */
export interface SeedService {
  title: string;
  description: string;
  icon: string;
}

export interface SeedProcessStep {
  title: string;
  description: string;
}

export const SEED_SERVICES: SeedService[] = [
  {
    title: "AI & Automation",
    description: "Custom LLMs, predictive modeling, and autonomous workflows that redefine operational efficiency.",
    icon: "BrainCircuit",
  },
  {
    title: "Data Analytics",
    description: "Architecting data lakes and real-time visualization dashboards for informed decision-making.",
    icon: "AreaChart",
  },
  {
    title: "Full-Stack Dev",
    description: "Scalable, cloud-native web and mobile applications built with cutting-edge tech stacks.",
    icon: "Terminal",
  },
  {
    title: "Digitalization",
    description: "Modernizing legacy systems and migrating infrastructure to secure, high-performance cloud environments.",
    icon: "Cpu",
  },
  {
    title: "Custom Chatbots",
    description: "Conversational AI agents tailored to your business logic, trained on your data and voice.",
    icon: "Bot",
  },
  {
    title: "Web Applications",
    description: "High-performance, responsive web platforms engineered for speed, SEO, and seamless UX.",
    icon: "Globe",
  },
  {
    title: "Custom Software",
    description: "Bespoke software solutions designed around your exact workflows, not the other way around.",
    icon: "Code2",
  },
  {
    title: "AI Integration",
    description: "Embedding intelligent automation directly into your existing tools, CRMs, and pipelines.",
    icon: "Workflow",
  },
];

export const SEED_PROCESS_STEPS: SeedProcessStep[] = [
  { title: "Discovery", description: "Deep audit of existing infrastructure and objective alignment." },
  { title: "Build", description: "Agile development cycles with extreme emphasis on code quality." },
  { title: "Deploy", description: "Seamless integration via CI/CD pipelines and load testing." },
  { title: "Support", description: "Continuous monitoring and optimization for maximum uptime." },
];

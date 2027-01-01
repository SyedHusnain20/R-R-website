import Hero from "@/components/Hero";
import SelectedWork from "@/components/SelectedWork";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import ScrollLine from "@/components/ScrollLine";
import SmoothScroll from "@/components/SmoothScroll";
import { getFaqs } from "@/lib/content";
import { getPublishedProjects } from "@/lib/projects";

// Admin saves refresh this page at once. The hourly refresh also picks up
// changes made directly in the Supabase dashboard.
export const revalidate = 3600;

export default async function Home() {
  // One list for both the visible FAQ and its structured data, so they always match.
  const [faqs, projects] = await Promise.all([getFaqs(), getPublishedProjects()]);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <>
      {faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}

      {/* Lenis smooth scrolling */}
      <SmoothScroll />

      <ScrollLine>
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Selected work (4 projects: 2 large + 2 small) */}
        <SelectedWork projects={projects} />

        {/* 3. What we built (Services with image + project link) */}
        <Services />

        {/* 4. How a project runs */}
        <Process />

        {/* 5. Customer review */}
        <Testimonials />

        {/* 6. You work with the engineers (About) */}
        <About />

        {/* 7. FAQ */}
        <FAQ items={faqs} />

        {/* 8. What should we automate first? (Contact) */}
        <Contact />
      </ScrollLine>
    </>
  );
}

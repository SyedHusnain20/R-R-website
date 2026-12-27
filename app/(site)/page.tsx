import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import SmoothScroll from "@/components/SmoothScroll";
import { getFaqs } from "@/lib/content";
import { getPublishedProjects } from "@/lib/projects";

// Admin saves refresh this page at once. The hourly refresh also picks up
// changes made directly in the Supabase dashboard.
export const revalidate = 3600;

export default async function Home() {
  // One list for both the visible FAQ and its structured data, so they always match.
  const [faqs, projects] = await Promise.all([getFaqs(), getPublishedProjects()]);
  // FAQ structured data belongs on the page that actually shows the FAQ.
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
        />
      )}

      {/* Lenis smooth scrolling + GSAP integration */}
      <SmoothScroll />

      {/* Hero Section */}
      <Hero />

      {/* Capabilities (Services) & The Engineering Protocol */}
      <Services />

      {/* Engineering Tracks & Technical Case Studies - fetched on the server */}
      <Portfolio projects={projects} />

      {/* Client Reviews (shows verified quotes from admin, or labeled sample cards) */}
      <Testimonials />

      {/* Founder Profiles & Stats Grid (About) */}
      <About />

      {/* System Clarifications (FAQ) */}
      <FAQ items={faqs} />

      {/* Request Transmission Form (Contact) */}
      <Contact />
    </>
  );
}

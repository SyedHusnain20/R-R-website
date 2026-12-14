import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      {/* Lenis smooth scrolling + GSAP integration */}
      <SmoothScroll />

      {/* Hero Section */}
      <Hero />

      {/* Capabilities (Services) & The Engineering Protocol */}
      <Services />

      {/* Technical Case Studies (Projects) - fetched on the server */}
      <Projects />

      {/* Founder Profiles & Stats Grid (About) */}
      <About />

      {/* System Clarifications (FAQ) */}
      <FAQ />

      {/* Request Transmission Form (Contact) */}
      <Contact />
    </>
  );
}

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/Chatbot/ChatWidget";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import CookieBanner from "@/components/CookieBanner";
import { MotionProvider } from "@/components/Motion/Reveal";

/**
 * Layout for the public website. Everything that is "site chrome"
 * (header, footer, chatbot, cookie banner, analytics) lives here
 * so the admin panel can opt out of it.
 */
export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <MotionProvider>
      <GoogleAnalytics />
      <div className="flex flex-col min-h-screen bg-[var(--bg)] text-[var(--ink)] selection:bg-[#69d8d0]/25 selection:text-[#e9efee]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-[#e9efee] focus:text-[#070b0c] focus:px-4 focus:py-3 focus:rounded"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-grow">
          {children}
        </main>
        <Footer />
      </div>
      <ChatWidget />
      <CookieBanner />
    </MotionProvider>
  );
}

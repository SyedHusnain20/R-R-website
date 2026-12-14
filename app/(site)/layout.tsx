import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/Chatbot/ChatWidget";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import CookieBanner from "@/components/CookieBanner";
import LoadingScreen from "@/components/LoadingScreen";

/**
 * Layout for the public website. Everything that is "site chrome"
 * (header, footer, chatbot, cookie banner, analytics, loader) lives here
 * so the admin panel can opt out of it.
 */
export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <GoogleAnalytics />
      <LoadingScreen />
      <div className="flex flex-col min-h-screen bg-background-custom text-on-background selection:bg-primary/20">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </div>
      <ChatWidget />
      <CookieBanner />
    </>
  );
}

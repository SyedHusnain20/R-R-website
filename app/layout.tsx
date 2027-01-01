import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Fonts are self-hosted so the build never depends on Google Fonts
// (see vercel/next.js#99114).
const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "400 600",
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin-wght-normal.woff2",
  weight: "500 700",
  variable: "--font-space-grotesk",
  display: "swap",
});

const unbounded = localFont({
  src: "./fonts/unbounded-latin-wght-normal.woff2",
  weight: "600 700",
  variable: "--font-unbounded",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "400 500",
  variable: "--font-jetbrains-mono",
  display: "swap",
  adjustFontFallback: false,
});

const baseUrl = "https://rrdigitalsolutions.org";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "R&R Digital Solutions | AI Automation, Custom Software & Data Analytics",
    template: "%s | R&R Digital Solutions",
  },
  description:
    "R&R Digital Solutions engineers AI automation, custom chatbots, full-stack web applications, and data analytics solutions from Hyderabad, Pakistan. Get a free project consultation today.",
  keywords: [
    "AI Automation",
    "Custom Software Development",
    "AI Chatbot Development",
    "Data Analytics",
    "Digital Solutions",
    "Full Stack Web Development",
    "Business Process Automation",
    "Software Architecture",
    "RAG Chatbot",
    "FastAPI Development",
    "Next.js Development",
    "Hyderabad",
    "Sindh",
    "Pakistan",
    "R&R Digital Solutions",
  ],
  authors: [{ name: "R&R Digital Solutions", url: baseUrl }],
  creator: "R&R Digital Solutions",
  publisher: "R&R Digital Solutions",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseUrl,
    siteName: "R&R Digital Solutions",
    title: "R&R Digital Solutions | AI Automation, Custom Software & Data Analytics",
    description:
      "Pioneering digital transformation through bespoke AI automation, custom chatbots, and world-class software architecture. Based in Hyderabad, Pakistan.",
    images: [
      {
        url: `${baseUrl}/logo.png`,
        width: 512,
        height: 512,
        alt: "R&R Digital Solutions logo — teal and gold emblem representing AI automation and digital engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "R&R Digital Solutions | AI Automation, Custom Software & Data Analytics",
    description:
      "Pioneering digital transformation through bespoke AI automation, custom chatbots, and world-class software architecture.",
    images: [`${baseUrl}/logo.png`],
  },
  // Google Search Console "HTML tag" verification. Set GOOGLE_SITE_VERIFICATION
  // (the content value) in .env.local and in Vercel; nothing is output when unset.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
  },
};

// JSON-LD Structured Data for rich results and AI search understanding
function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "R&R Digital Solutions",
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    image: `${baseUrl}/logo.png`,
    description:
      "R&R Digital Solutions is an engineering-first digital agency specializing in AI automation, custom chatbots, full-stack web development, and data analytics. Based in Hyderabad, Sindh, Pakistan.",
    foundingDate: "2025",
    founders: [
      { "@type": "Person", name: "Sheroz Khan", jobTitle: "Chief Strategy/Finance Officer" },
      { "@type": "Person", name: "Hasnain Zainulabdin", jobTitle: "Chief Technology/Production Officer" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressRegion: "Sindh",
      addressCountry: "PK",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: "hasnainzainulabdin@gmail.com",
      contactType: "customer service",
      availableLanguage: ["English", "Urdu"],
    },
    sameAs: [
      "https://linkedin.com/company/r&r-digital_solutions",
      "https://www.facebook.com/share/1BXWa6tvAP/",
      "https://www.instagram.com/rr_digitalsolution/",
    ],
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "AI Chatbots",
      "RAG Systems",
      "Business Process Automation",
      "Full Stack Web Development",
      "Data Analytics",
      "Custom Software Development",
      "FastAPI",
      "Next.js",
      "React",
    ],
    areaServed: {
      "@type": "GeoShape",
      name: "Worldwide",
    },
    priceRange: "$$",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital Solutions Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "AI & Automation", description: "Custom LLMs, predictive modeling, and autonomous workflows." },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Custom Chatbot Development", description: "Conversational AI agents trained on your business data." },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Full-Stack Web Development", description: "Scalable, cloud-native web and mobile applications." },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Data Analytics", description: "Real-time visualization dashboards and data lake architecture." },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Custom Software Development", description: "Bespoke software solutions designed around exact workflows." },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "AI Integration", description: "Embedding intelligent automation into existing tools and pipelines." },
        },
      ],
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "R&R Digital Solutions",
    url: baseUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${inter.variable} ${spaceGrotesk.variable} ${unbounded.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <JsonLd />
      </head>
      <body className="antialiased selection:bg-primary/30 selection:text-primary">
        {children}
      </body>
    </html>
  );
}
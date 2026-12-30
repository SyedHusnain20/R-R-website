"use client";

import Script from "next/script";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function GoogleAnalytics() {
  if (!GA_MEASUREMENT_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          // Default to denied — the cookie banner will grant consent
          gtag('consent', 'default', {
            'analytics_storage': 'denied'
          });

          // The banner only appears once, so restore an earlier "Accept" here.
          try {
            if (localStorage.getItem('rr_cookie_consent') === 'accepted') {
              gtag('consent', 'update', { 'analytics_storage': 'granted' });
            }
          } catch (e) {}

          gtag('config', '${GA_MEASUREMENT_ID}', {
            page_path: window.location.pathname,
            send_page_view: true,
          });
        `}
      </Script>
    </>
  );
}

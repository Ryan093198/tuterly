import { Suspense } from "react";
import Script from "next/script";
import localFont from "next/font/local";
import { SpeedInsights } from "@vercel/speed-insights/next";
import NavProgress from "../components/NavProgress";
import MetaPixel from "@/components/analytics/MetaPixel";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import { STUDY_APP } from "@/lib/study-app";

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

// The fonts are in the repo (app/fonts, the Latin files from Google Fonts,
// SIL Open Font License) rather than fetched from Google at build time:
// that download failed on Vercel now and then and took the whole build down
// with it (30 Nov 2026). Inter and Nunito are variable fonts, one file each.
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

// The Tuterly app's typeface, for the marketing site.
const nunito = localFont({
  src: "./fonts/nunito-latin.woff2",
  variable: "--font-nunito",
  weight: "200 1000",
  display: "swap",
});

// Site-wide metadata defaults. Every page inherits these unless it
// exports its own `metadata` or `generateMetadata`. metadataBase lets
// relative paths (eg /og-image.png) resolve to absolute URLs in OG
// and Twitter tags automatically.
const DEFAULT_TITLE = "Tuterly - Tutoring Reports & Practice for Melbourne";
const DEFAULT_DESCRIPTION =
  "Tuterly turns tutoring into structured session reports, practice worksheets, and progress tracking. Built for families and tutors in Melbourne.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Tuterly",
  },
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Tuterly",
    locale: "en_AU",
    images: [{ url: "/og-tuterly.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-tuterly.png"],
  },
  // Icons come from app/icon.svg, app/apple-icon.png and app/favicon.ico (the app icon).
  // Search-engine ownership verification. Codes come from the env so
  // the actual tokens never land in git. Set GOOGLE_SITE_VERIFICATION
  // in Vercel (Production + Preview) once Google Search Console hands
  // it to you. Empty string falls back to no verification tag.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
  },
  // iPhone Safari Smart App Banner for Tuterly. Only rendered once
  // lib/study-app.js has a real App Store id (i.e. the app is live).
  ...(STUDY_APP.appStoreId ? { itunes: { appId: String(STUDY_APP.appStoreId) } } : {}),
};

// Runs before React hydrates. Reads the persisted theme choice and adds
// `.dark` to <html> so the first paint is the right colour scheme. The
// default (no stored choice) is light - dark mode needs a deliberate
// opt-in via Settings, since the app's UI is tuned for light first.
// "system" is still respected for users who explicitly pick it.
const THEME_INIT_SCRIPT = `(function () {
  try {
    var t = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = t === 'dark' || (t === 'system' && prefersDark);
    if (isDark) document.documentElement.classList.add('dark');
  } catch (e) {}
})();`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${nunito.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
        <Suspense fallback={null}>
          <NavProgress />
        </Suspense>
        <Suspense fallback={null}>
          <MetaPixel />
        </Suspense>
        {children}
        <Suspense fallback={null}>
        </Suspense>
        <SpeedInsights />
      </body>
    </html>
  );
}

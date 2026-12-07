import type { Metadata } from "next";
import Script from "next/script";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = process.env.APP_URL || "https://analytiqpmc.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AnalytIQ — Luxury Interior Project Management Consultancy",
    template: "%s | AnalytIQ",
  },
  description:
    "Premier interior project management consultancy in Mumbai. Over 200,000 Sft delivered across South Mumbai's iconic luxury towers with precision cost and schedule control.",
  keywords: [
    "AnalytIQ",
    "AnalytIQ PMC",
    "interior project management",
    "interior project management Mumbai",
    "luxury interior PMC",
    "residential project management consultancy",
    "South Mumbai luxury interiors",
    "Tejas Mehta",
    "PMC for luxury homes",
    "interior execution audit Mumbai",
    "BOQ audit luxury interiors",
    "Worli luxury interior management",
  ],
  authors: [{ name: "Tejas Mehta", url: siteUrl }],
  creator: "AnalytIQ",
  publisher: "AnalytIQ",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "AnalytIQ",
    title: "AnalytIQ — Luxury Interior Project Management Consultancy",
    description:
      "Engineered execution, complete spend visibility, and uncompromised quality for Mumbai's most prestigious residential spaces.",
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 675,
        alt: "AnalytIQ Luxury Interior Project Management Consultancy in South Mumbai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AnalytIQ — Luxury Interior Project Management Consultancy",
    description:
      "200,000+ Sft delivered across South Mumbai's iconic towers. Precision interior project management by Tejas Mehta.",
    images: ["/images/og-cover.jpg"],
  },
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
  category: "Architecture & Interior Project Management",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#organization`,
      name: "AnalytIQ",
      alternateName: "AnalytIQ PMC Services",
      url: siteUrl,
      image: `${siteUrl}/images/og-cover.jpg`,
      description:
        "Project Management Consultancy (PMC) specializing in luxury residential and large-scale interior projects across South Mumbai's iconic towers.",
      email: "tejas.mehta@analytiq.in",
      telephone: "+91-99302-53473",
      areaServed: {
        "@type": "City",
        name: "Mumbai",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "South Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      founder: {
        "@type": "Person",
        name: "Tejas Mehta",
        jobTitle: "Founder",
        alumniOf: ["NICMAR, Pune", "BVCOE, Pune"],
      },
      knowsAbout: [
        "Interior Project Management",
        "Luxury Residential Construction Management",
        "Techno-Commercial Evaluation",
        "BOQ Preparation and Auditing",
        "Vendor Management & Value Engineering",
        "Site Execution & Spend Visibility",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "AnalytIQ",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

const themeInitScript = `
(function() {
  try {
    var t = localStorage.getItem('analytiq-theme');
    if (t === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF8F5] text-[#0F1B29] dark:bg-[#0A121C] dark:text-[#F8FAFC] transition-colors duration-300">
        <Script id="analytiq-theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

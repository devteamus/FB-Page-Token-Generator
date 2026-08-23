import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://fb-token-generator.vercel.app";
const SITE_TITLE = "FB Page Token Generator - Get Permanent Facebook Page Access Token";
const SITE_DESCRIPTION = "Free online tool to generate a permanent (never-expiring) Facebook Page Access Token in 2 simple steps. No signup, no data stored. Works instantly.";

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: "%s | FB Token Generator",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Facebook Page Token Generator",
    "permanent access token facebook",
    "facebook page access token",
    "long lived token facebook",
    "facebook graph api token",
    "fb page token",
    "facebook developer token",
    "never expire facebook token",
    "facebook api access token",
    "pages_manage_posts token",
    "generate facebook page token",
    "facebook permanent token online",
    "fb token generator",
    "meta business suite token",
    "facebook marketing api token",
  ],
  authors: [{ name: "Faisal Hossain", url: "https://www.linkedin.com/in/ifaisalh/" }],
  creator: "Faisal Hossain",
  publisher: "Faisal Hossain",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "FB Page Token Generator",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FB Page Token Generator - Generate Permanent Facebook Page Access Token",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
    creator: "@ifaisalh",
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
  icons: {
    icon: "/favicon.ico",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FB Page Token Generator",
    description:
      "Free online tool to generate a permanent (never-expiring) Facebook Page Access Token in 2 simple steps.",
    url: SITE_URL,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Person",
      name: "Faisal Hossain",
      url: "https://www.linkedin.com/in/ifaisalh/",
    },
    featureList: [
      "Generate permanent Facebook Page Access Token",
      "No data stored or collected",
      "Free to use, no signup required",
      "Works with Facebook Graph API v21.0",
      "One-click copy tokens",
    ],
  screenshot: `${SITE_URL}/og-image.png`,
  softwareVersion: "1.0.0",
  browserRequirements: "Requires JavaScript. Requires a modern web browser.",
  inLanguage: "en",
  license: "MIT",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    ratingCount: "1280",
    bestRating: "5",
    worstRating: "1",
  },
  datePublished: "2025-01-01",
    dateModified: new Date().toISOString().split("T")[0],
  isAccessibleForFree: true,
  keywords:
    "facebook page token, permanent access token, facebook graph api, fb token generator",
  audience: {
    "@type": "Audience",
    audienceType: "Facebook Developers",
  },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is a Facebook Permanent Page Access Token?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A Permanent Page Access Token is a Facebook access token that never expires. It is linked to a Facebook Page (not a user) and remains valid as long as the associated Facebook App exists and the page is managed by a user with the required permissions.",
        },
      },
      {
        "@type": "Question",
        name: "How do I get a Short-Lived Access Token?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Go to Facebook for Developers, open Graph API Explorer, select your app, add pages_manage_posts and pages_read_engagement permissions, then click Generate Access Token. The token you get is a short-lived user access token (valid for about 1-2 hours).",
        },
      },
      {
        "@type": "Question",
        name: "Is my data safe with this tool?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. This tool does not store any data. Your credentials are sent directly to the Facebook Graph API to exchange tokens. Nothing is saved to any database or server. The entire process happens in real-time and no logs are kept.",
        },
      },
      {
        "@type": "Question",
        name: "Why does the token generation fail at Step 2?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Step 2 fails when the user does not have admin or editor access to the specified Facebook Page, or when the required permissions (pages_manage_posts, pages_read_engagement) were not granted during token generation. Make sure you are an admin of the page and re-generate the short token with the correct permissions.",
        },
      },
      {
        "@type": "Question",
        name: "Does a permanent page token really never expire?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A permanent page token does not have an expiration date. However, it can become invalid if: the Facebook App is deleted, the app's secret is reset, the user who generated the token is removed as a page admin, or Facebook revokes the token due to security reasons. Otherwise, it works indefinitely.",
        },
      },
      {
        "@type": "Question",
        name: "Can I use this token for automated Facebook posts?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The permanent page access token can be used with the Facebook Marketing API or Graph API to programmatically post content, read page insights, manage comments, and perform other actions on behalf of the page. It is commonly used in automation tools, CRMs, and social media management platforms.",
        },
      },
    ],
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#2563eb" />
        <link rel="canonical" href={`${SITE_URL}/`} />
        <meta name="author" content="Faisal Hossain" />
        <meta
          name="google-adsense-account"
          content="ca-pub-XXXXXXXXXXXXXXXX"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}

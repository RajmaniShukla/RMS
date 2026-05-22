import type { Metadata } from "next";
import { Providers } from "./providers";
import { Header, Footer } from "@/app/components/layout";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rajmani Shukla | Tech Lead & AI/ML Engineer",
  description:
    "Tech Lead specializing in Infrastructure, Operations, and AI/ML systems. Building scalable, production-ready systems for high-growth startups.",
  keywords: [
    "Tech Lead", "AI/ML Engineer", "Infrastructure", "DevOps",
    "Machine Learning", "Python", "Software Engineering", "Rajmani Shukla",
  ],
  authors: [{ name: "Rajmani Shukla" }],
  creator: "Rajmani Shukla",
  openGraph: {
    title: "Rajmani Shukla | Tech Lead & AI/ML Engineer",
    description: "Building scalable, reliable, and production-ready systems for high-growth startups.",
    type: "website",
    url: "https://rajmanishukla.vercel.app",
    siteName: "Rajmani Shukla",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajmani Shukla | Tech Lead & AI/ML Engineer",
    description: "Building scalable, reliable, and production-ready systems for high-growth startups.",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rajmani Shukla",
  jobTitle: "Tech Lead – Infrastructure & AI Systems",
  url: "https://rajmanishukla.vercel.app",
  email: "rajanshukla756@hotmail.com",
  alumniOf: [
    { "@type": "EducationalOrganization", name: "IIIT Hyderabad" },
    { "@type": "EducationalOrganization", name: "Rajarshi Rananjay Sinh Institute of Management and Technology" },
  ],
  sameAs: [
    "https://www.linkedin.com/in/rajmani-shukla/",
    "https://github.com/RajmaniShukla",
    "https://www.hackerrank.com/profile/RajmaniShukla",
    "https://leetcode.com/u/RajmaniShukla/",
  ],
  knowsAbout: ["Machine Learning", "Infrastructure", "DevOps", "Python", "Cloud Computing", "AI Systems"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

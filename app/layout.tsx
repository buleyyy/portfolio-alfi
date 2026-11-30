<<<<<<< HEAD
import type { Metadata } from "next";
import { Geist, Geist_Mono, Chakra_Petch } from "next/font/google";
=======
import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Mulish } from "next/font/google";
>>>>>>> 9d81e04 (style(ui): refine portfolio layout and visual components)
import "./globals.css";

const mulish = Mulish({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-mulish",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const chakraPetch = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const siteUrl = "https://portfolio-alfi-flame.vercel.app";
const title = "Alfi Fauzi — Digital Products for Growing Businesses";
const description =
  "I build digital products that move businesses forward — full-stack web development, digital systems, data analytics, and digital experiences for businesses and growing brands.";

export const metadata: Metadata = {
<<<<<<< HEAD
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Alfi Fauzi",
  },
  description,
  keywords: [
    "Alfi Fauzi",
    "Alfi Fauzi Nur",
    "Information Systems Student",
    "Full-Stack Web Developer",
    "Data Analytics",
    "Digital Systems",
    "IT Support",
    "Universitas Gunadarma",
    "Web Developer Jakarta",
=======
  title: "Alfi Fauzi — Information Systems Student & Full-Stack Developer",
  description:
    "Final-year Information Systems student at Universitas Gunadarma building practical web applications, digital systems, and data analytics projects.",
  keywords: [
    "Alfi Fauzi",
    "Portfolio",
    "Information Systems",
    "Full-Stack Developer",
    "Web Development",
    "Data Analytics",
>>>>>>> 9d81e04 (style(ui): refine portfolio layout and visual components)
  ],
  authors: [{ name: "Alfi Fauzi", url: siteUrl }],
  creator: "Alfi Fauzi",
  alternates: {
    canonical: siteUrl,
  },
  verification: {
    google: "U7GUEhwp8kL4wAEKB26hZ1fYHPLH-2jfMptGr27cmfg",
  },
  openGraph: {
<<<<<<< HEAD
    title,
    description,
=======
    title: "Alfi Fauzi — Information Systems Student & Full-Stack Developer",
    description:
      "Building systems, solving problems — web applications, digital systems, and data analytics.",
>>>>>>> 9d81e04 (style(ui): refine portfolio layout and visual components)
    type: "website",
    url: siteUrl,
    siteName: "Alfi Fauzi — Portfolio",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Alfi Fauzi — Digital Products for Growing Businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0F17",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Alfi Fauzi",
    alternateName: "Alfi Fauzi Nur",
    url: siteUrl,
    image: `${siteUrl}/profil.jpg`,
    jobTitle: "Information Systems Student",
    description,
    email: "mailto:alfifauzinur@gmail.com",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Universitas Gunadarma",
    },
    sameAs: [
      "https://github.com/buleyyy",
      "https://linkedin.com/in/alfi-fauzi-00170b264",
      "https://instagram.com/alfifauzi__",
    ],
  };

  return (
<<<<<<< HEAD
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${chakraPetch.variable} antialiased`}>
=======
    <html lang="en" className="scroll-smooth">
      <body
        className={`${mulish.variable} ${instrumentSans.variable} font-body bg-dark-background text-dark-on-background antialiased`}
      >
>>>>>>> 9d81e04 (style(ui): refine portfolio layout and visual components)
        {children}
      </body>
    </html>
  );
}

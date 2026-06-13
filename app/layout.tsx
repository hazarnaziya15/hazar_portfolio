import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://hazardigital.com'),
  title: {
    default: "Hazar Digital - Independent Digital Marketing Expert",
    template: "%s | Hazar Digital",
  },
  description: "Independent digital marketing strategy, SEO, paid media, analytics, and content support for businesses that want clearer acquisition and measurable growth.",
  keywords: ["digital marketing expert", "SEO consultant", "paid media consultant", "content strategy", "marketing analytics", "growth strategy", "freelance marketer"],
  authors: [{ name: "Hazar Digital" }],
  creator: "Hazar Digital",
  publisher: "Hazar Digital",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hazardigital.com",
    siteName: "Hazar Digital",
    title: "Hazar Digital - Independent Digital Marketing Expert",
    description: "Practical digital marketing strategy, SEO, paid media, analytics, and content support.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Hazar Digital - Independent Digital Marketing Expert",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hazar Digital - Independent Digital Marketing Expert",
    description: "Practical digital marketing strategy, SEO, paid media, analytics, and content support.",
    creator: "@hazardigital",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://hazardigital.com",
  },
  verification: {
    // Add verification codes when available
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className="font-sans antialiased"
      >
        {children}
      </body>
    </html>
  );
}

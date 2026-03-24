import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Two Extra Africa | Timeless Fashion & Precision Tailoring",
    template: "%s | Two Extra Africa",
  },
  description: "Two Extra Africa crafts presence through precision tailoring. Discover our premium collections of Suits, Two Piece, Isiagu, and Casuals. Blending sharp, modern silhouettes with timeless distinction.",
  keywords: [
    "Two Extra Africa",
    "African fashion",
    "precision tailoring",
    "menswear",
    "Isiagu",
    "Agbada",
    "premium suits",
    "bespoke fashion",
  ],
  authors: [{ name: "Two Extra Africa" }],
  creator: "Two Extra Africa",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://twoextrafrica.com",
    siteName: "Two Extra Africa",
    title: "Two Extra Africa | Timeless Fashion & Precision Tailoring",
    description: "Discover our premium collections of Suits, Two Piece, Isiagu, and Casuals. We craft presence through precision tailoring.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Two Extra Africa - Premium Tailoring",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Two Extra Africa | Timeless Fashion & Precision Tailoring",
    description: "Discover our premium collections of Suits, Two Piece, Isiagu, and Casuals. We craft presence through precision tailoring.",
    images: ["/og-image.png"],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}

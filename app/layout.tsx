
import type { Metadata } from "next";

import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://irepairforless.com"),

  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.png",
  },

  title: "iRepairForLess | Mobile Device Repair",

  description:
    "Professional mobile device repair throughout Orlando and Central Florida. Convenient mobile repairs for phones, tablets, and computers.",

  openGraph: {
    type: "website",
    url: "https://irepairforless.com/",
    siteName: "iRepairForLess",
    title: "iRepairForLess | Mobile Device Repair",
    description:
      "Professional mobile device repair throughout Orlando and Central Florida.",
    images: [
      {
        url: "/images/irepairforless-share.jpg.jpg",
        width: 1536,
        height: 1024,
        alt: "iRepairForLess mobile device repair serving Central Florida",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "iRepairForLess | Mobile Device Repair",
    description:
      "Professional mobile device repair throughout Orlando and Central Florida.",
    images: ["/images/irepairforless-share.jpg.jpg"],
  },

  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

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

export const metadata: Metadata = {
  title: "CIRCUM — Manufacturing & QMS Platform",
  description: "CIRCUM Life Sciences — Medical Device Manufacturing & Quality Management Platform (UX Preview)",
  keywords: ["CIRCUM", "QMS", "Manufacturing", "Medical Device", "Lean", "OEE", "Traceability", "Next.js"],
  authors: [{ name: "Circum Life Sciences" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "CIRCUM — Manufacturing & QMS Platform",
    description: "Medical Device Manufacturing & Quality Management Platform",
    siteName: "CIRCUM",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CIRCUM — Manufacturing & QMS Platform",
    description: "Medical Device Manufacturing & Quality Management Platform",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}

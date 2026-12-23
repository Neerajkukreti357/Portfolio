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

const title = "Neeraj Kukreti | Frontend Developer";
const description =
  "Portfolio of Neeraj Kukreti, a frontend developer building fast, responsive web and mobile apps with React, Next.js and React Native.";

export const metadata: Metadata = {
  metadataBase: new URL("https://claude.ai/chat/f847ac3d-f247-3a6f-9963-e819e14b24c9"),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: "Neeraj Kukreti", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

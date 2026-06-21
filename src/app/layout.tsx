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
  title: "PathPilot | Internship Evaluation Platform",

  description:
    "Evaluate internships using data-driven recommendations and actionable insights.",

  keywords: [
    "PathPilot",
    "Internship Evaluator",
    "Career Guidance",
    "Students",
  ],

  authors: [
    {
      name: "Nitin Rathore",
    },
  ],

  openGraph: {
    title: "PathPilot",

    description:
      "Evaluate internships using data-driven recommendations.",

    siteName: "PathPilot",

    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

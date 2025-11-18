import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sanjeev Kathiravan | Software Engineer & Data Scientist",
  description:
    "Portfolio of Sanjeev Kathiravan - Software Engineer, Data Scientist, and ML Engineer specializing in intelligent systems, clean software, and data-driven solutions.",
  keywords: [
    "Sanjeev Kathiravan",
    "Software Engineer",
    "Data Scientist",
    "ML Engineer",
    "Full-Stack Developer",
    "Machine Learning",
    "Python",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Sanjeev Kathiravan" }],
  creator: "Sanjeev Kathiravan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sanjeevkathiravan.com",
    title: "Sanjeev Kathiravan | Software Engineer & Data Scientist",
    description:
      "Portfolio of Sanjeev Kathiravan - Software Engineer, Data Scientist, and ML Engineer.",
    siteName: "Sanjeev Kathiravan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanjeev Kathiravan | Software Engineer & Data Scientist",
    description:
      "Portfolio of Sanjeev Kathiravan - Software Engineer, Data Scientist, and ML Engineer.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <Navbar />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}


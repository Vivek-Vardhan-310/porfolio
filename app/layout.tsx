import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vivek Vardhan — Software Engineer | Full Stack Developer",
  description:
    "Computer Science undergraduate with strong skills in Java, SQL, Python, Full-Stack Development, and AI. Building impactful software solutions for the modern web.",
  keywords: [
    "Vivek Vardhan",
    "Software Engineer",
    "Full Stack Developer",
    "Computer Science",
    "Java",
    "Python",
    "React",
    "Node.js",
    "AI",
    "Machine Learning",
  ],
  authors: [{ name: "Vivek Vardhan", url: "https://github.com/Vivek-Vardhan-310" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Vivek Vardhan — Software Engineer",
    description:
      "Computer Science undergraduate passionate about Full-Stack Development, AI, and Enterprise Software.",
    siteName: "Vivek Vardhan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vivek Vardhan — Software Engineer",
    description:
      "Computer Science undergraduate passionate about Full-Stack Development, AI, and Enterprise Software.",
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
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}

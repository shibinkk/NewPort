import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shibin K K — SDET & QA Automation Engineer",
  description:
    "Portfolio of Shibin K K, Software Development Engineer in Test (SDET) specializing in Playwright automation, MCP Server test workflows, Selenium WebDriver, API testing with Postman, and end-to-end quality assurance.",
  keywords: [
    "Shibin K K",
    "SDET",
    "QA Automation Engineer",
    "Playwright",
    "Selenium WebDriver",
    "Software Testing",
    "API Testing",
    "Postman",
    "JMeter",
    "Portfolio",
  ],
  authors: [{ name: "Shibin K K" }],
  openGraph: {
    title: "Shibin K K — SDET & QA Automation Engineer",
    description:
      "Playwright & Selenium automation, API validation, performance testing, and full-cycle QA engineering across web and mobile applications.",
    type: "website",
    locale: "en_IN",
    siteName: "Shibin K K Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shibin K K — SDET & QA Automation Engineer",
    description:
      "Playwright & Selenium automation, API testing, and structured quality engineering.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(() => {
  try {
    const saved = localStorage.getItem("theme");
    const isDark = saved === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
  } catch {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-paper text-ink antialiased selection:bg-accent-soft selection:text-accent">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-paper"
        >
          Skip to main content
        </a>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}

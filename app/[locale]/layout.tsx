import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Fraunces, Inter } from "next/font/google";
import { routing } from "@/i18n/routing";
import "../globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ContactSection from "../components/ContactSection";
import LocalBusinessSchema from "../components/LocalBusinessSchema";

import { Analytics } from "@vercel/analytics/next";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "5H — Elettricisti, Carpentieri, Tubisti | Italia",
    template: "%s | 5H",
  },
  description:
    "5H offre interventi elettrici, di carpenteria e tubisteria per il settore civile, navale e industriale in tutta Italia.",
  metadataBase: new URL("https://www.cinqueh.com"), // update once domain is confirmed
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: "5H",
    url: "https://www.cinqueh.com",
    title: "5H — Elettricisti, Carpentieri, Tubisti | Italia",
    description:
      "5H offre interventi elettrici, di carpenteria e tubisteria per il settore civile, navale e industriale in tutta Italia.",
    images: [{ url: "/chisiamo.jpg", alt: "5H — Cinque H" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "5H — Elettricisti, Carpentieri, Tubisti | Italia",
    description:
      "Interventi elettrici, di carpenteria e tubisteria per il settore civile, navale e industriale in tutta Italia.",
    images: ["/chisiamo.jpg"],
  },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();
  const common = await getTranslations("common");

  return (
    <html lang={locale} className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <a href="#main-content" className="skip-link">{common("skipLink")}</a>
          <Header />
          <main id="main-content" tabIndex={-1}>{children}<ContactSection /></main>
          <LocalBusinessSchema />
          <Analytics />
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
    

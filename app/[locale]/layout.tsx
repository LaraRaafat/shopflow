import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import "../globals.css";
import PageLoader from "@/components/global/PageLoader";
export const metadata: Metadata = {
  title: "AMOON — Wholesale Footwear",
  description: "Egypt's premier wholesale footwear platform.",
};

const locales = ["en", "ar"];

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      suppressHydrationWarning
    >
      <body
        className="grain"
        suppressHydrationWarning
      >
        <NextIntlClientProvider messages={messages}>
          <PageLoader />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
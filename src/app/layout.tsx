import type { Metadata } from "next";
import "./globals.css";
import { COMPANY } from "@/lib/company";
import { getSiteUrl, isSiteIndexable } from "@/lib/utils";
import { getPublicSiteSettings } from "@/db/queries";
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from "@/lib/seo";
import { QuoteProvider } from "@/components/quote/quote-context";
import { QuoteDrawer } from "@/components/quote/quote-drawer";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { AnalyticsScripts } from "@/components/analytics/analytics-scripts";
import { JsonLd } from "@/components/common/json-ld";

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: COMPANY.seo.defaultTitle,
    template: "%s",
  },
  description: COMPANY.seo.defaultDescription,
  ...(!isSiteIndexable() ? { robots: { index: false, follow: false } } : {}),
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: COMPANY.name,
  },
  ...(gscVerification
    ? {
        verification: {
          google: gscVerification,
        },
      }
    : {}),
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getPublicSiteSettings();

  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Barlow:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#111827] antialiased">
        <JsonLd data={[buildOrganizationJsonLd(), buildWebSiteJsonLd()]} />
        <QuoteProvider>
          <a
            href="#conteudo-principal"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[#111827] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Ir para o conteúdo principal
          </a>
          <SiteHeader companyName={settings.companyName} whatsapp={settings.whatsapp} />
          <main id="conteudo-principal" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <FloatingWhatsApp />
          <QuoteDrawer />
          <AnalyticsScripts
            gtmId={settings.gtmId}
            ga4Id={settings.ga4Id}
            metaPixelId={settings.metaPixelId}
            googleAdsId={settings.googleAdsId}
          />
        </QuoteProvider>
      </body>
    </html>
  );
}

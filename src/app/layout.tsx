import type { Metadata } from "next";
import { Barlow, Inter } from "next/font/google";
import "./globals.css";
import { COMPANY } from "@/lib/company";
import { getSiteUrl } from "@/lib/utils";
import { getPublicSiteSettings } from "@/db/queries";
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from "@/lib/seo";
import { QuoteProvider } from "@/components/quote/quote-context";
import { QuoteDrawer } from "@/components/quote/quote-drawer";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { AnalyticsScripts } from "@/components/analytics/analytics-scripts";
import { JsonLd } from "@/components/common/json-ld";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: COMPANY.seo.defaultTitle,
    template: "%s",
  },
  description: COMPANY.seo.defaultDescription,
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
    <html lang="pt-BR" className={`${barlow.variable} ${inter.variable}`}>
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

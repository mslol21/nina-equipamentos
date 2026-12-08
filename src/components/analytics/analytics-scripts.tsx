"use client";

import React, { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import {
  captureUtmParams,
  getAnalyticsConsentState,
  setAnalyticsConsent,
} from "@/lib/analytics";
import { Button } from "@/components/ui/button";

interface AnalyticsScriptsProps {
  gtmId?: string | null;
  ga4Id?: string | null;
  metaPixelId?: string | null;
  googleAdsId?: string | null;
}

export function AnalyticsScripts({
  gtmId,
  ga4Id,
  metaPixelId,
  googleAdsId,
}: AnalyticsScriptsProps) {
  const [consent, setConsent] = useState<"granted" | "denied" | "unset">("denied");
  const [showBanner, setShowBanner] = useState(false);

  const hasAnyTag = Boolean(gtmId || ga4Id || metaPixelId || googleAdsId);

  useEffect(() => {
    const state = getAnalyticsConsentState();
    setConsent(state);
    if (state === "unset") {
      setShowBanner(true);
    } else if (state === "granted") {
      captureUtmParams();
    }
  }, []);

  const handleAccept = () => {
    setAnalyticsConsent("granted");
    setConsent("granted");
    setShowBanner(false);
    captureUtmParams();
  };

  const handleDecline = () => {
    setAnalyticsConsent("denied");
    setConsent("denied");
    setShowBanner(false);
  };

  const shouldLoadGtm = consent === "granted" && Boolean(gtmId);
  const shouldLoadDirectGa = consent === "granted" && !gtmId && Boolean(ga4Id || googleAdsId);
  const shouldLoadDirectMeta = consent === "granted" && !gtmId && Boolean(metaPixelId);

  return (
    <>
      {shouldLoadGtm && gtmId ? (
        <Script id="gtm-loader" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId.replace(/[^A-Z0-9-]/gi, "")}');`}
        </Script>
      ) : null}

      {shouldLoadDirectGa && (ga4Id || googleAdsId) ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
              ga4Id || googleAdsId || ""
            )}`}
            strategy="afterInteractive"
          />
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
${ga4Id ? `gtag('config', '${ga4Id.replace(/[^A-Z0-9-]/gi, "")}', { anonymize_ip: true });` : ""}
${googleAdsId ? `gtag('config', '${googleAdsId.replace(/[^A-Z0-9-]/gi, "")}');` : ""}`}
          </Script>
        </>
      ) : null}

      {shouldLoadDirectMeta && metaPixelId ? (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${metaPixelId.replace(/[^0-9]/g, "")}');
fbq('track', 'PageView');`}
        </Script>
      ) : null}

      {showBanner && hasAnyTag ? (
        <aside
          aria-label="Aviso de privacidade e cookies"
          className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-2xl border border-[#CBD5E1] bg-white p-4 shadow-lg rounded-sm sm:bottom-5 sm:left-6 sm:right-auto"
        >
          <p className="text-xs leading-relaxed text-[#334155]">
            Utilizamos cookies de mensuração apenas com seu consentimento para entender o desempenho das páginas e melhorar o atendimento comercial. Saiba mais na{" "}
            <Link href="/politica-de-privacidade" className="font-semibold text-[#111827] underline">
              Política de Privacidade
            </Link>
            .
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button type="button" size="sm" variant="default" onClick={handleAccept}>
              Aceitar mensuração
            </Button>
            <Button type="button" size="sm" variant="outline" onClick={handleDecline}>
              Continuar sem cookies opcionais
            </Button>
          </div>
        </aside>
      ) : null}
    </>
  );
}

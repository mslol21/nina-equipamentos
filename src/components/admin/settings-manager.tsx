"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { PublicSiteSettings } from "@/db/queries";
import { saveSiteSettingsAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ImageUploader } from "./image-uploader";

export function SettingsManager({
  initialSettings,
}: {
  initialSettings: PublicSiteSettings;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<{ type: "ok" | "error"; text: string } | null>(
    null
  );

  const [companyName, setCompanyName] = useState(initialSettings.companyName);
  const [logoUrl, setLogoUrl] = useState(initialSettings.logoUrl ?? "");
  const [address, setAddress] = useState(initialSettings.address);
  const [whatsapp, setWhatsapp] = useState(initialSettings.whatsapp);
  const [phone, setPhone] = useState(initialSettings.phone);
  const [whatsappCatalogUrl, setWhatsappCatalogUrl] = useState(
    initialSettings.whatsappCatalogUrl ?? ""
  );
  const [instagramUrl, setInstagramUrl] = useState(initialSettings.instagramUrl ?? "");
  const [facebookUrl, setFacebookUrl] = useState(initialSettings.facebookUrl ?? "");
  const [openingHours, setOpeningHours] = useState(initialSettings.openingHours ?? "");
  const [commercialNotes, setCommercialNotes] = useState(
    initialSettings.commercialNotes ?? ""
  );
  const [gtmId, setGtmId] = useState(initialSettings.gtmId ?? "");
  const [ga4Id, setGa4Id] = useState(initialSettings.ga4Id ?? "");
  const [metaPixelId, setMetaPixelId] = useState(initialSettings.metaPixelId ?? "");
  const [googleAdsId, setGoogleAdsId] = useState(initialSettings.googleAdsId ?? "");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    startTransition(async () => {
      const res = await saveSiteSettingsAction({
        companyName,
        logoUrl: logoUrl || null,
        address,
        whatsapp,
        phone,
        whatsappCatalogUrl: whatsappCatalogUrl || null,
        instagramUrl: instagramUrl || null,
        facebookUrl: facebookUrl || null,
        openingHours: openingHours || null,
        commercialNotes: commercialNotes || null,
        gtmId: gtmId || null,
        ga4Id: ga4Id || null,
        metaPixelId: metaPixelId || null,
        googleAdsId: googleAdsId || null,
      });

      if (!res.ok) {
        setStatus({ type: "error", text: res.error ?? "Erro ao salvar." });
        return;
      }
      setStatus({ type: "ok", text: "Configurações atualizadas com sucesso." });
      router.refresh();
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-[#111827]">
          Configurações
        </h1>
        <p className="text-sm text-[#64748B]">
          Dados oficiais da empresa, canais de atendimento e identificadores de analytics.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 border border-[#CBD5E1] bg-white p-6 rounded-sm"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#334155]">
              Nome da empresa *
            </label>
            <Input
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#334155]">Endereço *</label>
            <Input required value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#334155]">WhatsApp *</label>
            <Input required value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#334155]">Telefone fixo *</label>
            <Input required value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <label className="text-xs font-semibold text-[#334155]">
              Logotipo oficial (URL ou upload)
            </label>
            <Input
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              placeholder="https://..."
            />
            <div className="pt-1">
              <ImageUploader onUploaded={(url) => setLogoUrl(url)} />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#334155]">
              Catálogo oficial WhatsApp
            </label>
            <Input
              value={whatsappCatalogUrl}
              onChange={(e) => setWhatsappCatalogUrl(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#334155]">
              Horário de funcionamento (somente se confirmado)
            </label>
            <Input
              value={openingHours}
              onChange={(e) => setOpeningHours(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#334155]">Instagram</label>
            <Input
              value={instagramUrl}
              onChange={(e) => setInstagramUrl(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#334155]">Facebook</label>
            <Input
              value={facebookUrl}
              onChange={(e) => setFacebookUrl(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#334155]">
            Observações comerciais autorizadas
          </label>
          <Textarea
            value={commercialNotes}
            onChange={(e) => setCommercialNotes(e.target.value)}
          />
        </div>

        <div className="border-t border-[#E2E8F0] pt-5 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#475569]">
            Analytics e mídia paga (deixe vazio até possuir IDs oficiais)
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#334155]">GTM ID</label>
              <Input
                placeholder="GTM-XXXXXXX"
                value={gtmId}
                onChange={(e) => setGtmId(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#334155]">GA4 ID</label>
              <Input
                placeholder="G-XXXXXXXXXX"
                value={ga4Id}
                onChange={(e) => setGa4Id(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#334155]">Google Ads ID</label>
              <Input
                placeholder="AW-XXXXXXXXX"
                value={googleAdsId}
                onChange={(e) => setGoogleAdsId(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#334155]">Meta Pixel ID</label>
              <Input
                placeholder="000000000000000"
                value={metaPixelId}
                onChange={(e) => setMetaPixelId(e.target.value)}
              />
            </div>
          </div>
        </div>

        {status ? (
          <p
            className={`rounded-sm border px-3 py-2 text-xs ${
              status.type === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-red-200 bg-red-50 text-red-800"
            }`}
          >
            {status.text}
          </p>
        ) : null}

        <div className="flex justify-end">
          <Button type="submit" disabled={isPending}>
            {isPending ? "Salvando..." : "Salvar configurações"}
          </Button>
        </div>
      </form>
    </div>
  );
}

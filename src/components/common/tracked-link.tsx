"use client";

import React from "react";
import {
  trackEvent,
  type AnalyticsEventName,
  type AnalyticsEventParams,
} from "@/lib/analytics";

interface TrackedExternalLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  eventName: AnalyticsEventName;
  eventParams?: AnalyticsEventParams;
  recordConversionProductId?: string;
}

export function TrackedExternalLink({
  eventName,
  eventParams,
  recordConversionProductId,
  onClick,
  children,
  ...props
}: TrackedExternalLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackEvent(eventName, eventParams);

    if (recordConversionProductId) {
      try {
        const body = JSON.stringify({
          eventType: eventName,
          productId: recordConversionProductId,
          ctaLocation: eventParams?.cta_location ?? "unknown",
          pagePath: typeof window !== "undefined" ? window.location.pathname : "/",
        });
        if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
          navigator.sendBeacon(
            "/api/events",
            new Blob([body], { type: "application/json" })
          );
        } else {
          fetch("/api/events", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body,
            keepalive: true,
          }).catch(() => undefined);
        }
      } catch {
        // telemetry must never block navigation
      }
    }

    onClick?.(e);
  };

  return (
    <a {...props} onClick={handleClick}>
      {children}
    </a>
  );
}

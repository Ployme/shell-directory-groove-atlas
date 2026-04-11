"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { ShopMapPoint } from "./shop-map-inner";

// Leaflet relies on `window`, so the inner component is only loaded
// client-side. ssr:false must live inside a client component for it to
// work in the App Router (per next/dynamic docs).
const ShopMapInner: ComponentType<{
  points: ShopMapPoint[];
  center: [number, number];
  zoom: number;
  focusedId?: string | null;
  height?: number | string;
  scrollWheelZoom?: boolean;
  showAttribution?: boolean;
}> = dynamic(() => import("./shop-map-inner"), {
  ssr: false,
  loading: () => (
    <div
      className="w-full rounded-sm border border-[var(--sand)] bg-[var(--sand)]/40 animate-pulse"
      style={{ height: 600 }}
    />
  ),
});

export type { ShopMapPoint } from "./shop-map-inner";
export { ShopMapInner as ShopMap };

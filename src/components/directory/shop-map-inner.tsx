"use client";

import { useEffect, useMemo } from "react";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Link from "next/link";
import { genreLabel } from "@/lib/types";
import type { Shop } from "@/lib/types";

export interface ShopMapPoint {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  latitude: number;
  longitude: number;
  featured: boolean;
  genres: Shop["genres"];
}

interface Props {
  points: ShopMapPoint[];
  center: [number, number];
  zoom: number;
  /** Shop id to focus + open popup. */
  focusedId?: string | null;
  /** Optional click handler invoked when a marker popup is dismissed. */
  height?: number | string;
  scrollWheelZoom?: boolean;
  showAttribution?: boolean;
}

// Build the small custom oxblood pin once. Featured shops also get a tiny
// gold dot in the corner.
function makeIcon(featured: boolean): L.DivIcon {
  const dot = featured
    ? '<span class="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#d4a017] ring-1 ring-white"></span>'
    : "";
  return L.divIcon({
    className: "groove-marker",
    html: `<div class="relative inline-flex"><svg width="26" height="34" viewBox="0 0 26 34" xmlns="http://www.w3.org/2000/svg"><path d="M13 0C5.82 0 0 5.78 0 12.92 0 22.61 13 34 13 34s13-11.39 13-21.08C26 5.78 20.18 0 13 0z" fill="#5b1a1a"/><circle cx="13" cy="12.5" r="4.5" fill="#f6f1e7"/></svg>${dot}</div>`,
    iconSize: [26, 34],
    iconAnchor: [13, 34],
    popupAnchor: [0, -30],
  });
}

function FocusController({
  focusedId,
  points,
}: {
  focusedId?: string | null;
  points: ShopMapPoint[];
}) {
  const map = useMap();
  useEffect(() => {
    if (!focusedId) return;
    const p = points.find((x) => x.id === focusedId);
    if (!p) return;
    map.flyTo([p.latitude, p.longitude], Math.max(map.getZoom(), 14), {
      duration: 0.6,
    });
  }, [focusedId, points, map]);
  return null;
}

export default function ShopMapInner({
  points,
  center,
  zoom,
  focusedId,
  height = 600,
  scrollWheelZoom = true,
  showAttribution = true,
}: Props) {
  const standardIcon = useMemo(() => makeIcon(false), []);
  const featuredIcon = useMemo(() => makeIcon(true), []);

  return (
    <div
      className="w-full overflow-hidden rounded-sm border border-[var(--sand)]"
      style={{ height }}
    >
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={scrollWheelZoom}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution={
            showAttribution
              ? '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              : ""
          }
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FocusController focusedId={focusedId} points={points} />
        {points.map((p) => (
          <Marker
            key={p.id}
            position={[p.latitude, p.longitude]}
            icon={p.featured ? featuredIcon : standardIcon}
          >
            <Popup>
              <div className="min-w-[180px]">
                <p
                  className="text-[16px] text-[#1c1a18] leading-tight"
                  style={{
                    fontFamily: "var(--font-display), Georgia, serif",
                    fontWeight: 700,
                  }}
                >
                  {p.name}
                </p>
                <p className="mt-1 text-[12px] italic text-[#1c1a18]/80">
                  {p.tagline}
                </p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {p.genres.slice(0, 3).map((g) => (
                    <span
                      key={g}
                      className="inline-flex items-center rounded-sm bg-[#e9e1cf] text-[#1c1a18] text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5"
                    >
                      {genreLabel(g)}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/shops/${p.slug}`}
                  className="mt-2 inline-block text-[12px] font-semibold text-[#5b1a1a] hover:underline"
                >
                  View shop →
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

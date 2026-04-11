"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ShopMap } from "@/components/directory/shop-map";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  GENRE_LABELS,
  REGION_LABELS,
  VIBE_LABELS,
  type Genre,
  type Region,
  type Shop,
  type Vibe,
} from "@/lib/types";

interface Props {
  shops: Shop[];
}

const UK_CENTER: [number, number] = [54.0, -2.5];
const UK_ZOOM = 6;

export function MapView({ shops }: Props) {
  const [region, setRegion] = useState<string>("all");
  const [genre, setGenre] = useState<string>("all");
  const [vibe, setVibe] = useState<string>("all");
  const [search, setSearch] = useState<string>("");
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return shops.filter((s) => {
      if (region !== "all" && s.region !== region) return false;
      if (genre !== "all" && !s.genres.includes(genre as Genre)) return false;
      if (vibe !== "all" && !s.vibes.includes(vibe as Vibe)) return false;
      if (q) {
        const hay = `${s.name} ${s.tagline} ${s.address.city}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [shops, region, genre, vibe, search]);

  const points = useMemo(
    () =>
      filtered.map((s) => ({
        id: s.id,
        slug: s.slug,
        name: s.name,
        tagline: s.tagline,
        latitude: s.latitude,
        longitude: s.longitude,
        featured: s.featured,
        genres: s.genres,
      })),
    [filtered]
  );

  return (
    <div className="mt-10">
      <div className="md:hidden">
        <ShopMap
          points={points}
          center={UK_CENTER}
          zoom={UK_ZOOM}
          focusedId={focusedId}
          height={400}
        />
      </div>
      <div className="hidden md:block">
        <ShopMap
          points={points}
          center={UK_CENTER}
          zoom={UK_ZOOM}
          focusedId={focusedId}
          height={600}
        />
      </div>

      {/* Filter bar */}
      <div className="mt-8 rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1.5">
            <Label className="text-[11px] uppercase tracking-[0.16em] text-[var(--warm-grey)]">
              Region
            </Label>
            <Select value={region} onValueChange={(v) => setRegion(v ?? "all")}>
              <SelectTrigger className="h-9 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All regions</SelectItem>
                {(Object.keys(REGION_LABELS) as Region[]).map((r) => (
                  <SelectItem key={r} value={r}>
                    {REGION_LABELS[r]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-[11px] uppercase tracking-[0.16em] text-[var(--warm-grey)]">
              Genre
            </Label>
            <Select value={genre} onValueChange={(v) => setGenre(v ?? "all")}>
              <SelectTrigger className="h-9 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All genres</SelectItem>
                {(Object.keys(GENRE_LABELS) as Genre[]).map((g) => (
                  <SelectItem key={g} value={g}>
                    {GENRE_LABELS[g]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-[11px] uppercase tracking-[0.16em] text-[var(--warm-grey)]">
              Vibe
            </Label>
            <Select value={vibe} onValueChange={(v) => setVibe(v ?? "all")}>
              <SelectTrigger className="h-9 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All vibes</SelectItem>
                {(Object.keys(VIBE_LABELS) as Vibe[]).map((v) => (
                  <SelectItem key={v} value={v}>
                    {VIBE_LABELS[v]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label
              htmlFor="map-search"
              className="text-[11px] uppercase tracking-[0.16em] text-[var(--warm-grey)]"
            >
              Search
            </Label>
            <Input
              id="map-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Name, city, tagline…"
              className="h-9"
            />
          </div>
        </div>
      </div>

      <p className="mt-5 text-[13px] text-[var(--warm-grey)] tabular-nums">
        Showing {filtered.length} of {shops.length} shops
      </p>

      {filtered.length === 0 ? (
        <p className="mt-6 text-[14px] text-[var(--warm-grey)]">
          No shops match those filters.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setFocusedId(s.id)}
              className={`text-left rounded-sm border p-3 bg-[var(--cream)] transition-colors hover:border-[var(--oxblood)] ${
                focusedId === s.id
                  ? "border-[var(--oxblood)]"
                  : "border-[var(--sand)]"
              }`}
            >
              <p
                className="text-[14px] tracking-tight text-[var(--ink)] leading-tight"
                style={{
                  fontFamily: "var(--font-display), Georgia, serif",
                  fontWeight: 700,
                }}
              >
                {s.name}
              </p>
              <p className="mt-1 text-[11px] text-[var(--warm-grey)]">
                {s.address.city}
              </p>
              <Link
                href={`/shops/${s.slug}`}
                onClick={(e) => e.stopPropagation()}
                className="mt-2 inline-block text-[11px] font-semibold text-[var(--oxblood)] hover:text-[var(--oxblood-dark)]"
              >
                View →
              </Link>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

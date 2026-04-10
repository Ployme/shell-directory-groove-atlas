"use client";

import { useMemo, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShopCard } from "@/components/directory/shop-card";
import {
  GENRE_LABELS,
  REGION_LABELS,
  VIBE_LABELS,
  type Genre,
  type Region,
  type Shop,
  type Vibe,
} from "@/lib/types";

export function ShopsBrowse({ shops }: { shops: Shop[] }) {
  const [region, setRegion] = useState<string>("all");
  const [genre, setGenre] = useState<string>("all");
  const [vibe, setVibe] = useState<string>("all");
  const [search, setSearch] = useState<string>("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return shops.filter((s) => {
      if (region !== "all" && s.region !== region) return false;
      if (genre !== "all" && !s.genres.includes(genre as Genre)) return false;
      if (vibe !== "all" && !s.vibes.includes(vibe as Vibe)) return false;
      if (q) {
        const hay = `${s.name} ${s.tagline} ${s.blurb} ${s.address.city}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [shops, region, genre, vibe, search]);

  const hasFilters =
    region !== "all" || genre !== "all" || vibe !== "all" || search !== "";

  function clearFilters() {
    setRegion("all");
    setGenre("all");
    setVibe("all");
    setSearch("");
  }

  return (
    <div>
      {/* Filters */}
      <div className="mt-10 rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-4">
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
              htmlFor="search"
              className="text-[11px] uppercase tracking-[0.16em] text-[var(--warm-grey)]"
            >
              Search
            </Label>
            <Input
              id="search"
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
        {filtered.length === shops.length
          ? `Showing ${shops.length} shops`
          : `Showing ${filtered.length} of ${shops.length} shops`}
      </p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-sm border border-dashed border-[var(--sand)] bg-[var(--cream)] p-12 text-center">
          <p className="text-[15px] text-[var(--warm-grey)]">
            No shops match these filters. Try widening your search.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 inline-flex items-center justify-center h-10 px-4 rounded-sm border border-[var(--oxblood)] text-[var(--oxblood)] hover:bg-[var(--oxblood)]/5 text-[13px] font-semibold"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {filtered.map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>
      )}
    </div>
  );
}

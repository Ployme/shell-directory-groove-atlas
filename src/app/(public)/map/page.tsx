import { shopsProvider } from "@/lib/providers";
import { MapView } from "./map-view";

export const metadata = {
  title: "Map · Groove Atlas",
  description: "Every shop in the directory on an interactive map.",
};

export default async function MapPage() {
  const shops = await shopsProvider.list();
  return (
    <div className="max-w-6xl mx-auto px-6 pt-12 pb-24">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--mustard)]">
        Map view
      </p>
      <h1
        className="mt-3 text-[44px] md:text-[48px] tracking-tight text-[var(--ink)] leading-[1.05]"
        style={{
          fontFamily: "var(--font-display), Georgia, serif",
          fontWeight: 800,
        }}
      >
        Every shop on the map
      </h1>
      <p className="mt-3 text-[16px] text-[var(--warm-grey)] max-w-2xl">
        Browse the directory geographically. Filter by region, genre, or vibe
        — markers update in place.
      </p>

      <MapView shops={shops} />
    </div>
  );
}

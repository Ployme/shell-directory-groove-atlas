import { shopsProvider } from "@/lib/providers";
import { ShopsBrowse } from "./shops-browse";

export default async function ShopsPage() {
  const shops = await shopsProvider.list();

  return (
    <div className="max-w-6xl mx-auto px-6 pt-16 pb-24">
      <header>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--mustard)]">
          The directory
        </p>
        <h1
          className="mt-3 text-[44px] md:text-[52px] tracking-tight text-[var(--ink)] leading-[1.02]"
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontWeight: 800,
          }}
        >
          All {shops.length} shops
        </h1>
        <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[var(--warm-grey)]">
          Every shop in the directory, from London basements to Hebridean
          corner stores. Filter by region, genre, or vibe — or just read
          your way down the list.
        </p>
      </header>

      <ShopsBrowse shops={shops} />
    </div>
  );
}

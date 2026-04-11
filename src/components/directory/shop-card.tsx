import Link from "next/link";
import { ShopImage } from "./shop-image";
import { SaveShopButton } from "./save-shop-button";
import { genreLabel, regionLabel } from "@/lib/types";
import type { Shop } from "@/lib/types";

interface Props {
  shop: Shop;
}

/**
 * Shared shop card used on the home page (featured), browse page, region
 * and genre pages, and the related-shops rail on the shop detail page.
 * Whole card is a link.
 */
export function ShopCard({ shop }: Props) {
  return (
    <Link
      href={`/shops/${shop.slug}`}
      className="group block rounded-sm focus-visible:outline-2 focus-visible:outline-[var(--oxblood)]"
    >
      <div className="relative">
        <ShopImage id={shop.id} name={shop.name} />
        <SaveShopButton shopId={shop.id} />
        <div className="absolute bottom-2 left-2 right-2 flex flex-wrap gap-1.5 pointer-events-none">
          {shop.genres.slice(0, 3).map((g) => (
            <span
              key={g}
              className="inline-flex items-center rounded-sm bg-[var(--sand)] text-[var(--ink)] text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5"
            >
              {genreLabel(g)}
            </span>
          ))}
        </div>
      </div>
      <h3
        className="mt-4 text-[22px] leading-tight tracking-tight text-[var(--ink)] group-hover:text-[var(--oxblood)] transition-colors"
        style={{
          fontFamily: "var(--font-display), Georgia, serif",
          fontWeight: 700,
        }}
      >
        {shop.name}
      </h3>
      <p className="mt-1 text-[13px] text-[var(--warm-grey)]">
        {shop.address.city} · {regionLabel(shop.region)}
      </p>
      <p className="mt-2 text-[15px] italic text-[var(--ink)] leading-snug">
        {shop.tagline}
      </p>
    </Link>
  );
}

"use client";

import Link from "next/link";
import { ShopCard } from "@/components/directory/shop-card";
import { useSavedShops } from "@/components/directory/saved-shops-context";
import type { Shop } from "@/lib/types";

interface Props {
  shops: Shop[];
}

export function SavedShopsView({ shops }: Props) {
  const { savedIds, savedCount, clearAll } = useSavedShops();

  // Preserve insertion order from savedIds where possible.
  const ids = [...savedIds];
  const shopsById = new Map(shops.map((s) => [s.id, s]));
  const savedShops = ids
    .map((id) => shopsById.get(id))
    .filter((s): s is Shop => Boolean(s));

  if (savedCount === 0) {
    return (
      <div className="mt-10 rounded-sm border border-dashed border-[var(--sand)] bg-[var(--cream)] p-12 text-center">
        <p className="text-[15px] text-[var(--warm-grey)]">
          You haven&rsquo;t saved any shops yet.
        </p>
        <Link
          href="/shops"
          className="mt-5 inline-flex items-center justify-center h-10 px-4 rounded-sm bg-[var(--oxblood)] hover:bg-[var(--oxblood-dark)] text-[var(--cream)] text-[13px] font-semibold"
        >
          Start browsing →
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mt-8 flex items-center justify-between">
        <p className="text-[13px] text-[var(--warm-grey)] tabular-nums">
          {savedCount} {savedCount === 1 ? "shop" : "shops"} saved
        </p>
        <button
          type="button"
          onClick={clearAll}
          className="h-9 px-3 rounded-sm border border-[var(--sand)] text-[12px] font-semibold text-[var(--ink)] hover:bg-[var(--sand)]/40"
        >
          Clear all
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
        {savedShops.map((shop) => (
          <div
            key={shop.id}
            className="transition-opacity duration-200"
          >
            <ShopCard shop={shop} />
          </div>
        ))}
      </div>
    </div>
  );
}

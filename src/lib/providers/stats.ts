import "server-only";

import type { ShopStats } from "@/lib/types";
import * as store from "@/lib/store/stats-store";
import { reviewsProvider } from "./reviews";

class KvStatsProvider {
  readonly name = "kv-stats";
  list = store.getAllStats;
  get = store.getStats;
  recordView = store.recordView;

  /**
   * Recalculate reviewCount + averageRating from currently-approved
   * reviews. Called whenever a review is approved/un-approved so the
   * dashboard and analytics page reflect reality.
   */
  async refreshDerivedStats(shopId: string): Promise<ShopStats> {
    const reviews = await reviewsProvider.getByShopId(shopId);
    const approved = reviews.filter((r) => r.status === "approved");
    const reviewCount = approved.length;
    const averageRating =
      reviewCount === 0
        ? 0
        : approved.reduce((sum, r) => sum + r.rating, 0) / reviewCount;
    return store.setDerivedStats(shopId, {
      reviewCount,
      averageRating: Math.round(averageRating * 10) / 10,
    });
  }
}

export const statsProvider = new KvStatsProvider();

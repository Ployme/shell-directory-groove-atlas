"use client";

import { useEffect } from "react";
import { recordShopViewAction } from "./view-action";

interface Props {
  shopId: string;
}

/**
 * Records a single view per browser session per shop. Uses sessionStorage
 * so refreshes don't double-count, but a fresh tab will record again.
 */
export function ShopViewTracker({ shopId }: Props) {
  useEffect(() => {
    const key = `groove:viewed:${shopId}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      // sessionStorage may be unavailable (private browsing in some
      // engines). Fall through and record the view anyway — better to
      // slightly over-count than miss data entirely.
    }
    void recordShopViewAction(shopId);
  }, [shopId]);
  return null;
}

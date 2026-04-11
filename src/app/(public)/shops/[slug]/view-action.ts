"use server";

import { statsProvider } from "@/lib/providers";

export async function recordShopViewAction(shopId: string): Promise<void> {
  if (!shopId) return;
  await statsProvider.recordView(shopId);
}

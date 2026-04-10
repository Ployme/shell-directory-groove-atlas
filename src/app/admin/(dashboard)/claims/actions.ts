"use server";

import { revalidatePath } from "next/cache";
import { claimsProvider, shopsProvider } from "@/lib/providers";

function revalidateAll(slug?: string) {
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/claims");
  revalidatePath("/admin/shops");
  revalidatePath("/shops");
  if (slug) revalidatePath(`/shops/${slug}`);
  revalidatePath("/");
}

export async function approveClaimAction(id: string) {
  const claim = await claimsProvider.get(id);
  if (!claim) throw new Error("Claim not found.");
  const shop = await shopsProvider.get(claim.shopId);
  await claimsProvider.update(id, { status: "approved" });
  if (shop) {
    await shopsProvider.update(shop.id, { claimed: true });
  }
  revalidateAll(shop?.slug);
}

export async function rejectClaimAction(id: string) {
  const claim = await claimsProvider.get(id);
  if (!claim) throw new Error("Claim not found.");
  await claimsProvider.update(id, { status: "rejected" });
  revalidateAll();
}

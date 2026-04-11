"use server";

import { revalidatePath } from "next/cache";
import { requireStaffSession } from "@/lib/auth/session";
import {
  reviewsProvider,
  shopsProvider,
  statsProvider,
} from "@/lib/providers";

function revalidateAll(slug?: string) {
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/reviews");
  if (slug) revalidatePath(`/shops/${slug}`);
}

async function refreshShopFromReview(reviewId: string): Promise<string | undefined> {
  const review = await reviewsProvider.get(reviewId);
  if (!review) return undefined;
  await statsProvider.refreshDerivedStats(review.shopId);
  const shop = await shopsProvider.get(review.shopId);
  return shop?.slug;
}

export async function approveReviewAction(id: string) {
  const session = await requireStaffSession();
  await reviewsProvider.update(id, {
    status: "approved",
    moderatedAt: new Date().toISOString(),
    moderatedBy: session.userId,
  });
  const slug = await refreshShopFromReview(id);
  revalidateAll(slug);
}

export async function rejectReviewAction(
  id: string,
  reason: string,
  notes: string
) {
  const session = await requireStaffSession();
  await reviewsProvider.update(id, {
    status: "rejected",
    moderatedAt: new Date().toISOString(),
    moderatedBy: session.userId,
    moderatorReason: reason.trim() || undefined,
    adminNotes: notes.trim() || undefined,
  });
  const slug = await refreshShopFromReview(id);
  revalidateAll(slug);
}

export async function flagReviewAction(id: string) {
  const session = await requireStaffSession();
  await reviewsProvider.update(id, {
    status: "flagged",
    moderatedAt: new Date().toISOString(),
    moderatedBy: session.userId,
  });
  revalidateAll();
}

export async function unapproveReviewAction(id: string) {
  const session = await requireStaffSession();
  await reviewsProvider.update(id, {
    status: "pending",
    moderatedAt: new Date().toISOString(),
    moderatedBy: session.userId,
  });
  const slug = await refreshShopFromReview(id);
  revalidateAll(slug);
}

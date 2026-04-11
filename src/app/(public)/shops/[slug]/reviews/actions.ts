"use server";

import { revalidatePath } from "next/cache";
import {
  emailProvider,
  reviewsProvider,
  shopsProvider,
  STAFF_MODERATION_INBOX,
} from "@/lib/providers";

export interface SubmitReviewInput {
  shopId: string;
  reviewerName: string;
  reviewerEmail: string;
  rating: number;
  title: string;
  body: string;
  visitedAt?: string;
}

export type SubmitReviewResult =
  | { ok: true }
  | { ok: false; error: string };

export async function submitReviewAction(
  input: SubmitReviewInput
): Promise<SubmitReviewResult> {
  const reviewerName = input.reviewerName.trim();
  const reviewerEmail = input.reviewerEmail.trim();
  const title = input.title.trim();
  const body = input.body.trim();

  if (!reviewerName) return { ok: false, error: "Please enter your name." };
  if (!reviewerEmail.includes("@"))
    return { ok: false, error: "Please enter a valid email address." };
  if (!title) return { ok: false, error: "Please give your review a title." };
  if (title.length > 80)
    return { ok: false, error: "Title must be 80 characters or fewer." };
  if (body.length < 50)
    return {
      ok: false,
      error: "Tell us a bit more — at least 50 characters.",
    };
  if (body.length > 1000)
    return { ok: false, error: "Reviews must be 1000 characters or fewer." };
  if (!Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5)
    return { ok: false, error: "Pick a rating between 1 and 5 stars." };

  const shop = await shopsProvider.get(input.shopId);
  if (!shop) return { ok: false, error: "Shop not found." };

  await reviewsProvider.create({
    shopId: input.shopId,
    reviewerName,
    reviewerEmail,
    rating: input.rating,
    title,
    body,
    visitedAt: input.visitedAt?.trim() || undefined,
    status: "pending",
    createdAt: new Date().toISOString(),
  });

  // Confirmation to the visitor
  await emailProvider.send({
    to: reviewerEmail,
    subject: `We got your review of ${shop.name}`,
    body: `Hi ${reviewerName},\n\nThanks for sharing your thoughts on ${shop.name}. Our editors check new reviews within 48 hours — once it's approved, it'll appear on the shop's page.\n\n— Groove Atlas`,
    tag: "review-received",
  });

  // Moderation alert to staff
  await emailProvider.send({
    to: STAFF_MODERATION_INBOX,
    subject: `New review pending: ${shop.name} (${input.rating}★)`,
    body: `A new review is waiting for moderation.\n\nShop: ${shop.name}\nRating: ${input.rating}/5\nTitle: ${title}\nBy: ${reviewerName} <${reviewerEmail}>\n\nReview: ${body.slice(0, 200)}${body.length > 200 ? "…" : ""}\n\nReview it: /admin/reviews`,
    tag: "review-moderation",
  });

  revalidatePath(`/shops/${shop.slug}`);
  revalidatePath("/admin/reviews");
  revalidatePath("/admin/dashboard");

  return { ok: true };
}

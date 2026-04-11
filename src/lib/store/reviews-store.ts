import "server-only";

import type { ShopReview } from "@/lib/types";
import { getKV, namespaced } from "./kv";

const KEY = namespaced("reviews:all");

let fallback: ShopReview[] | null = null;

async function readAll(): Promise<ShopReview[]> {
  const kv = getKV();
  if (!kv) {
    if (!fallback) fallback = [];
    return fallback;
  }
  const data = await kv.get<ShopReview[]>(KEY);
  if (data) return data;
  await kv.set(KEY, []);
  return [];
}

async function writeAll(rows: ShopReview[]): Promise<void> {
  const kv = getKV();
  if (!kv) {
    fallback = rows;
    return;
  }
  await kv.set(KEY, rows);
}

export async function getAllReviews(): Promise<ShopReview[]> {
  return readAll();
}

export async function getReviewById(id: string): Promise<ShopReview | null> {
  const rows = await readAll();
  return rows.find((r) => r.id === id) ?? null;
}

export async function getReviewsByShopId(shopId: string): Promise<ShopReview[]> {
  const rows = await readAll();
  return rows.filter((r) => r.shopId === shopId);
}

export async function createReview(
  data: Omit<ShopReview, "id">
): Promise<ShopReview> {
  const rows = await readAll();
  const id = `rev-${String(rows.length + 1).padStart(4, "0")}-${Date.now().toString(36)}`;
  const review: ShopReview = { ...data, id };
  rows.push(review);
  await writeAll(rows);
  return review;
}

export async function updateReview(
  id: string,
  patch: Partial<ShopReview>
): Promise<ShopReview | null> {
  const rows = await readAll();
  const i = rows.findIndex((r) => r.id === id);
  if (i === -1) return null;
  rows[i] = { ...rows[i], ...patch };
  await writeAll(rows);
  return rows[i];
}

export async function deleteReview(id: string): Promise<boolean> {
  const rows = await readAll();
  const i = rows.findIndex((r) => r.id === id);
  if (i === -1) return false;
  rows.splice(i, 1);
  await writeAll(rows);
  return true;
}

export interface ReviewsQuery {
  status?: ShopReview["status"];
  shopId?: string;
}

export async function queryReviews(filter: ReviewsQuery): Promise<ShopReview[]> {
  const rows = await readAll();
  return rows.filter((r) => {
    if (filter.status && r.status !== filter.status) return false;
    if (filter.shopId && r.shopId !== filter.shopId) return false;
    return true;
  });
}

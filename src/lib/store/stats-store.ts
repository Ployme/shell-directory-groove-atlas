import "server-only";

import type { ShopStats } from "@/lib/types";
import { getKV, namespaced } from "./kv";

const KEY = namespaced("stats:all");

let fallback: Record<string, ShopStats> | null = null;

async function readAll(): Promise<Record<string, ShopStats>> {
  const kv = getKV();
  if (!kv) {
    if (!fallback) fallback = {};
    return fallback;
  }
  const data = await kv.get<Record<string, ShopStats>>(KEY);
  if (data) return data;
  await kv.set(KEY, {});
  return {};
}

async function writeAll(rows: Record<string, ShopStats>): Promise<void> {
  const kv = getKV();
  if (!kv) {
    fallback = rows;
    return;
  }
  await kv.set(KEY, rows);
}

function emptyStats(shopId: string): ShopStats {
  return {
    shopId,
    totalViews: 0,
    viewsThisMonth: 0,
    viewsThisWeek: 0,
    lastViewedAt: "",
    reviewCount: 0,
    averageRating: 0,
  };
}

export async function getAllStats(): Promise<ShopStats[]> {
  const map = await readAll();
  return Object.values(map);
}

export async function getStats(shopId: string): Promise<ShopStats | null> {
  const map = await readAll();
  return map[shopId] ?? null;
}

/**
 * Increment view counters. The "this month" / "this week" counters are
 * implemented as simple windowed totals — when the cached lastViewedAt
 * crosses the boundary, the relevant counter resets to 1 for this view.
 */
export async function recordView(shopId: string): Promise<ShopStats> {
  const map = await readAll();
  const now = new Date();
  const existing = map[shopId] ?? emptyStats(shopId);

  let viewsThisMonth = existing.viewsThisMonth + 1;
  let viewsThisWeek = existing.viewsThisWeek + 1;

  if (existing.lastViewedAt) {
    const last = new Date(existing.lastViewedAt);
    if (
      last.getUTCFullYear() !== now.getUTCFullYear() ||
      last.getUTCMonth() !== now.getUTCMonth()
    ) {
      viewsThisMonth = 1;
    }
    if (!sameIsoWeek(last, now)) {
      viewsThisWeek = 1;
    }
  }

  const next: ShopStats = {
    ...existing,
    totalViews: existing.totalViews + 1,
    viewsThisMonth,
    viewsThisWeek,
    lastViewedAt: now.toISOString(),
  };
  map[shopId] = next;
  await writeAll(map);
  return next;
}

export async function setDerivedStats(
  shopId: string,
  patch: Pick<ShopStats, "reviewCount" | "averageRating">
): Promise<ShopStats> {
  const map = await readAll();
  const existing = map[shopId] ?? emptyStats(shopId);
  const next: ShopStats = { ...existing, ...patch };
  map[shopId] = next;
  await writeAll(map);
  return next;
}

function sameIsoWeek(a: Date, b: Date): boolean {
  return isoWeekKey(a) === isoWeekKey(b);
}

function isoWeekKey(d: Date): string {
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  // Thursday of the current ISO week
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((+t - +yearStart) / 86400000 + 1) / 7);
  return `${t.getUTCFullYear()}-W${week}`;
}

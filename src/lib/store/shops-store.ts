import "server-only";

import type { Genre, Region, Shop, Vibe } from "@/lib/types";
import { SHOPS } from "@/lib/data/shops";
import { getKV, namespaced } from "./kv";

const KEY = namespaced("shops:all");

let fallback: Shop[] | null = null;

async function readAll(): Promise<Shop[]> {
  const kv = getKV();
  if (!kv) {
    if (!fallback) fallback = [...SHOPS];
    return fallback;
  }
  const data = await kv.get<Shop[]>(KEY);
  if (data) return data;
  await kv.set(KEY, SHOPS);
  return [...SHOPS];
}

async function writeAll(rows: Shop[]): Promise<void> {
  const kv = getKV();
  if (!kv) {
    fallback = rows;
    return;
  }
  await kv.set(KEY, rows);
}

export async function getAllShops(): Promise<Shop[]> {
  return readAll();
}

export async function getShopById(id: string): Promise<Shop | null> {
  const rows = await readAll();
  return rows.find((s) => s.id === id) ?? null;
}

export async function getShopBySlug(slug: string): Promise<Shop | null> {
  const rows = await readAll();
  return rows.find((s) => s.slug === slug) ?? null;
}

export async function createShop(data: Omit<Shop, "id">): Promise<Shop> {
  const rows = await readAll();
  const id = `shop-${String(rows.length + 1).padStart(3, "0")}`;
  const shop: Shop = { ...data, id };
  rows.push(shop);
  await writeAll(rows);
  return shop;
}

export async function updateShop(
  id: string,
  patch: Partial<Shop>
): Promise<Shop | null> {
  const rows = await readAll();
  const i = rows.findIndex((s) => s.id === id);
  if (i === -1) return null;
  rows[i] = { ...rows[i], ...patch };
  await writeAll(rows);
  return rows[i];
}

export async function deleteShop(id: string): Promise<boolean> {
  const rows = await readAll();
  const i = rows.findIndex((s) => s.id === id);
  if (i === -1) return false;
  rows.splice(i, 1);
  await writeAll(rows);
  return true;
}

export interface ShopsQuery {
  region?: Region;
  genre?: Genre;
  vibe?: Vibe;
  featuredOnly?: boolean;
  search?: string;
}

export async function queryShops(filter: ShopsQuery): Promise<Shop[]> {
  const rows = await readAll();
  const q = filter.search?.trim().toLowerCase();
  return rows.filter((s) => {
    if (filter.region && s.region !== filter.region) return false;
    if (filter.genre && !s.genres.includes(filter.genre)) return false;
    if (filter.vibe && !s.vibes.includes(filter.vibe)) return false;
    if (filter.featuredOnly && !s.featured) return false;
    if (q) {
      const hay =
        `${s.name} ${s.tagline} ${s.address.city} ${s.blurb}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

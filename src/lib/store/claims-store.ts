import "server-only";

import type { Claim } from "@/lib/types";
import { CLAIMS } from "@/lib/data/claims";
import { getKV, namespaced } from "./kv";

const KEY = namespaced("claims:all");

let fallback: Claim[] | null = null;

async function readAll(): Promise<Claim[]> {
  const kv = getKV();
  if (!kv) {
    if (!fallback) fallback = [...CLAIMS];
    return fallback;
  }
  const data = await kv.get<Claim[]>(KEY);
  if (data) return data;
  await kv.set(KEY, CLAIMS);
  return [...CLAIMS];
}

async function writeAll(rows: Claim[]): Promise<void> {
  const kv = getKV();
  if (!kv) {
    fallback = rows;
    return;
  }
  await kv.set(KEY, rows);
}

export async function getAllClaims(): Promise<Claim[]> {
  return readAll();
}

export async function getClaimById(id: string): Promise<Claim | null> {
  const rows = await readAll();
  return rows.find((c) => c.id === id) ?? null;
}

export async function createClaim(data: Omit<Claim, "id">): Promise<Claim> {
  const rows = await readAll();
  const id = `clm-${String(rows.length + 1).padStart(4, "0")}`;
  const row: Claim = { ...data, id };
  rows.push(row);
  await writeAll(rows);
  return row;
}

export async function updateClaim(
  id: string,
  patch: Partial<Claim>
): Promise<Claim | null> {
  const rows = await readAll();
  const i = rows.findIndex((c) => c.id === id);
  if (i === -1) return null;
  rows[i] = { ...rows[i], ...patch };
  await writeAll(rows);
  return rows[i];
}

export async function deleteClaim(id: string): Promise<boolean> {
  const rows = await readAll();
  const i = rows.findIndex((c) => c.id === id);
  if (i === -1) return false;
  rows.splice(i, 1);
  await writeAll(rows);
  return true;
}

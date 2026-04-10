import "server-only";

import type { Submission } from "@/lib/types";
import { SUBMISSIONS } from "@/lib/data/submissions";
import { getKV, namespaced } from "./kv";

const KEY = namespaced("submissions:all");

let fallback: Submission[] | null = null;

async function readAll(): Promise<Submission[]> {
  const kv = getKV();
  if (!kv) {
    if (!fallback) fallback = [...SUBMISSIONS];
    return fallback;
  }
  const data = await kv.get<Submission[]>(KEY);
  if (data) return data;
  await kv.set(KEY, SUBMISSIONS);
  return [...SUBMISSIONS];
}

async function writeAll(rows: Submission[]): Promise<void> {
  const kv = getKV();
  if (!kv) {
    fallback = rows;
    return;
  }
  await kv.set(KEY, rows);
}

export async function getAllSubmissions(): Promise<Submission[]> {
  return readAll();
}

export async function getSubmissionById(
  id: string
): Promise<Submission | null> {
  const rows = await readAll();
  return rows.find((s) => s.id === id) ?? null;
}

export async function createSubmission(
  data: Omit<Submission, "id">
): Promise<Submission> {
  const rows = await readAll();
  const id = `sub-${String(rows.length + 1).padStart(4, "0")}`;
  const row: Submission = { ...data, id };
  rows.push(row);
  await writeAll(rows);
  return row;
}

export async function updateSubmission(
  id: string,
  patch: Partial<Submission>
): Promise<Submission | null> {
  const rows = await readAll();
  const i = rows.findIndex((s) => s.id === id);
  if (i === -1) return null;
  rows[i] = { ...rows[i], ...patch };
  await writeAll(rows);
  return rows[i];
}

export async function deleteSubmission(id: string): Promise<boolean> {
  const rows = await readAll();
  const i = rows.findIndex((s) => s.id === id);
  if (i === -1) return false;
  rows.splice(i, 1);
  await writeAll(rows);
  return true;
}

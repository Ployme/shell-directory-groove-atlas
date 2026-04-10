import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { StaffRole, StaffSession } from "./types";

const COOKIE_NAME = "groove-staff-session";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export async function getStaffSession(): Promise<StaffSession | null> {
  const store = await cookies();
  const raw = store.get(COOKIE_NAME)?.value;
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as StaffSession;
    if (
      typeof parsed?.userId === "string" &&
      typeof parsed?.email === "string" &&
      (parsed.role === "curator" || parsed.role === "editor")
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export async function signInStaff(
  email: string,
  password: string
): Promise<StaffSession> {
  if (!email.includes("@")) {
    throw new Error("Enter a valid email address.");
  }
  if (!password || password.trim().length === 0) {
    throw new Error("Enter a password.");
  }

  const local = email.split("@")[0]?.toLowerCase() ?? "";
  // "curator" anywhere in the local part promotes to curator. Everything
  // else is an editor.
  const role: StaffRole = local.includes("curator") ? "curator" : "editor";

  const name = local
    .replace(/^curator[.-]?/, "")
    .replace(/[._-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase()) || "Demo User";

  const session: StaffSession = {
    userId: `mock-${Buffer.from(email).toString("base64url")}`,
    email,
    name,
    role,
    signedInAt: new Date().toISOString(),
  };

  const store = await cookies();
  store.set(COOKIE_NAME, JSON.stringify(session), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
    secure: process.env.NODE_ENV === "production",
  });

  return session;
}

export async function signOutStaff(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

export async function requireStaffSession(): Promise<StaffSession> {
  const session = await getStaffSession();
  if (!session) redirect("/admin/login");
  return session;
}

/**
 * Curator-only gate. Editors get bounced back to the dashboard rather than
 * to the login page — they're already signed in, just not authorised.
 */
export async function requireCurator(): Promise<StaffSession> {
  const session = await requireStaffSession();
  if (session.role !== "curator") redirect("/admin/dashboard");
  return session;
}

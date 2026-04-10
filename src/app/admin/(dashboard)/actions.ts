"use server";

import { redirect } from "next/navigation";
import { signOutStaff } from "@/lib/auth/session";

export async function signOutAction() {
  await signOutStaff();
  redirect("/admin/login");
}

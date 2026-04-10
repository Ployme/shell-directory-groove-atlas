"use server";

import { revalidatePath } from "next/cache";
import { submissionsProvider } from "@/lib/providers";

export interface SubmitShopInput {
  shopName: string;
  city: string;
  submitterName: string;
  submitterEmail: string;
  whyWorthIt: string;
}

export type SubmitShopResult =
  | { ok: true }
  | { ok: false; error: string };

export async function submitShopAction(
  input: SubmitShopInput
): Promise<SubmitShopResult> {
  const shopName = input.shopName.trim();
  const city = input.city.trim();
  const submitterName = input.submitterName.trim();
  const submitterEmail = input.submitterEmail.trim();
  const whyWorthIt = input.whyWorthIt.trim();

  if (!shopName) return { ok: false, error: "Shop name is required." };
  if (!city) return { ok: false, error: "City is required." };
  if (!submitterName) return { ok: false, error: "Your name is required." };
  if (!submitterEmail.includes("@"))
    return { ok: false, error: "Please enter a valid email address." };
  if (whyWorthIt.length < 20)
    return {
      ok: false,
      error: "Tell us a bit more about what makes the shop worth a detour.",
    };

  await submissionsProvider.create({
    shopName,
    city,
    submitterName,
    submitterEmail,
    whyWorthIt,
    status: "pending",
    createdAt: new Date().toISOString(),
  });

  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/submissions");
  return { ok: true };
}

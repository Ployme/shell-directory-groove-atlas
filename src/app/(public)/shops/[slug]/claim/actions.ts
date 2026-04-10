"use server";

import { revalidatePath } from "next/cache";
import { claimsProvider, shopsProvider } from "@/lib/providers";

export interface SubmitClaimInput {
  shopId: string;
  claimantName: string;
  claimantEmail: string;
  claimantRole: string;
  phone?: string;
  message: string;
}

export type SubmitClaimResult =
  | { ok: true }
  | { ok: false; error: string };

export async function submitClaimAction(
  input: SubmitClaimInput
): Promise<SubmitClaimResult> {
  const name = input.claimantName.trim();
  const email = input.claimantEmail.trim();
  const role = input.claimantRole.trim();
  const message = input.message.trim();

  if (!name) return { ok: false, error: "Your name is required." };
  if (!email.includes("@"))
    return { ok: false, error: "Please enter a valid email address." };
  if (!role) return { ok: false, error: "Please pick your role." };
  if (message.length < 20)
    return {
      ok: false,
      error: "Tell us a bit more about how we can verify you.",
    };

  const shop = await shopsProvider.get(input.shopId);
  if (!shop) return { ok: false, error: "Shop not found." };
  if (shop.claimed)
    return { ok: false, error: "This listing has already been claimed." };

  await claimsProvider.create({
    shopId: input.shopId,
    claimantName: name,
    claimantEmail: email,
    claimantRole: role,
    message,
    status: "pending",
    createdAt: new Date().toISOString(),
  });

  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/claims");
  return { ok: true };
}

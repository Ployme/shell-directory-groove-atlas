"use server";

import { revalidatePath } from "next/cache";
import { submissionsProvider } from "@/lib/providers";

function revalidateAll() {
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/submissions");
}

// Approving a submission does NOT create a shop — a real workflow would
// open the shop editor pre-populated with the submission data. That's out
// of scope for D3; we just flip the flag.
export async function approveSubmissionAction(id: string) {
  const s = await submissionsProvider.get(id);
  if (!s) throw new Error("Submission not found.");
  await submissionsProvider.update(id, { status: "approved" });
  revalidateAll();
}

export async function rejectSubmissionAction(id: string) {
  const s = await submissionsProvider.get(id);
  if (!s) throw new Error("Submission not found.");
  await submissionsProvider.update(id, { status: "rejected" });
  revalidateAll();
}

"use server";

// Shared "save" for the settings page. Real persistence is out of scope
// for the Groove Atlas reference shell.
export async function demoSaveAction(): Promise<{ success: true }> {
  return { success: true };
}

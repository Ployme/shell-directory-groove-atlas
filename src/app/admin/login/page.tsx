import { redirect } from "next/navigation";
import Link from "next/link";
import { getStaffSession, signInStaff } from "@/lib/auth/session";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default async function StaffLoginPage() {
  const existing = await getStaffSession();
  if (existing) redirect("/admin/dashboard");

  async function handleSignIn(formData: FormData) {
    "use server";
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    await signInStaff(email, password);
    redirect("/admin/dashboard");
  }

  return (
    <main className="min-h-dvh flex flex-col items-center justify-center bg-[var(--cream)] px-6 py-12">
      <div className="w-full max-w-sm">
        <Link
          href="/"
          className="block text-[28px] tracking-tight text-[var(--ink)] leading-none"
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontWeight: 800,
          }}
        >
          Groove Atlas
        </Link>

        <Card className="mt-6 border border-[var(--sand)] shadow-sm bg-[var(--cream)]">
          <CardContent className="p-6">
            <h1
              className="text-[28px] leading-tight text-[var(--ink)]"
              style={{
                fontFamily: "var(--font-display), Georgia, serif",
                fontWeight: 800,
              }}
            >
              Sign in
            </h1>
            <p className="mt-1 text-[14px] text-[var(--warm-grey)]">
              Editorial team only.
            </p>

            <form action={handleSignIn} className="mt-6 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  defaultValue=""
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center h-11 rounded-sm bg-[var(--oxblood)] hover:bg-[var(--oxblood-dark)] text-[var(--cream)] text-[14px] font-semibold transition-colors"
              >
                Sign in
              </button>

              <p className="text-[11px] leading-snug text-[var(--warm-grey)]">
                Demo sign-in — any credentials work. Use{" "}
                <span className="font-mono">curator@groovealtlas.co</span>{" "}
                for curator access, anything else for editor.
              </p>
            </form>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-[12px] text-[var(--warm-grey)]">
          Groove Atlas — The record shops worth the detour.
        </p>
      </div>
    </main>
  );
}

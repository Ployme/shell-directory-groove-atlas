"use client";

import { Bell, Search } from "lucide-react";
import { usePathname } from "next/navigation";
import { Input } from "@/components/ui/input";

const TITLES: Record<string, string> = {
  "/admin/dashboard": "Dashboard",
  "/admin/shops": "Shops",
  "/admin/claims": "Claims",
  "/admin/submissions": "Submissions",
  "/admin/settings": "Settings",
};

function titleFor(pathname: string): string {
  if (TITLES[pathname]) return TITLES[pathname];
  if (pathname.startsWith("/admin/shops/")) return "Shop";
  return "Groove Atlas";
}

export function StaffTopbar() {
  const pathname = usePathname();
  const title = titleFor(pathname);

  return (
    <header className="h-14 shrink-0 border-b border-[var(--sand)] bg-[var(--cream)] flex items-center px-6 gap-4">
      <h1
        className="text-[18px] text-[var(--ink)] truncate shrink-0"
        style={{
          fontFamily: "var(--font-display), Georgia, serif",
          fontWeight: 800,
        }}
      >
        {title}
      </h1>

      <div className="flex-1 flex justify-center">
        <div className="relative w-full max-w-md hidden md:block">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--warm-grey)]" />
          <Input
            type="search"
            placeholder="Search shops, claims…"
            className="h-9 pl-8 bg-[var(--cream)] border-[var(--sand)]"
          />
        </div>
      </div>

      <button
        type="button"
        aria-label="Notifications"
        className="relative h-9 w-9 rounded-sm flex items-center justify-center text-[var(--ink)] hover:bg-[var(--sand)] transition-colors shrink-0"
      >
        <Bell className="h-[18px] w-[18px]" />
      </button>
    </header>
  );
}

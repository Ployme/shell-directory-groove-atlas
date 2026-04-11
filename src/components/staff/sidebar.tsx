"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Cog,
  Inbox,
  LayoutDashboard,
  LogOut,
  Mail,
  MessageSquare,
  Store,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { signOutAction } from "@/app/admin/(dashboard)/actions";
import type { StaffRole } from "@/lib/auth/types";

const ALL_NAV = [
  {
    href: "/admin/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    roles: ["curator", "editor"] as StaffRole[],
  },
  {
    href: "/admin/shops",
    label: "Shops",
    icon: Store,
    roles: ["curator", "editor"] as StaffRole[],
  },
  {
    href: "/admin/claims",
    label: "Claims",
    icon: Mail,
    roles: ["curator", "editor"] as StaffRole[],
  },
  {
    href: "/admin/reviews",
    label: "Reviews",
    icon: MessageSquare,
    roles: ["curator", "editor"] as StaffRole[],
  },
  {
    href: "/admin/submissions",
    label: "Submissions",
    icon: Inbox,
    roles: ["curator", "editor"] as StaffRole[],
  },
  {
    href: "/admin/settings",
    label: "Settings",
    icon: Cog,
    roles: ["curator"] as StaffRole[],
  },
] as const;

function initials(name: string): string {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() ?? "")
      .join("") || "?"
  );
}

const ROLE_LABEL: Record<StaffRole, string> = {
  curator: "Curator",
  editor: "Editor",
};

interface SidebarProps {
  name: string;
  email: string;
  role: StaffRole;
}

export function StaffSidebar({ name, email, role }: SidebarProps) {
  const pathname = usePathname();
  const items = ALL_NAV.filter((n) => n.roles.includes(role));

  return (
    <aside className="w-[260px] shrink-0 border-r border-[var(--sand)] bg-[var(--cream)] flex flex-col">
      <div className="px-6 py-5">
        <Link
          href="/admin/dashboard"
          className="text-[22px] tracking-tight text-[var(--ink)] leading-none"
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontWeight: 800,
          }}
        >
          Groove Atlas
        </Link>
      </div>

      <nav className="flex-1 px-3 space-y-0.5">
        {items.map(({ href, label, icon: Icon }) => {
          const active =
            pathname === href ||
            (href !== "/admin/dashboard" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-sm px-3 py-2 text-[14px] font-medium transition-colors",
                active
                  ? "bg-[var(--oxblood)] text-[var(--cream)]"
                  : "text-[var(--ink)] hover:bg-[var(--sand)]"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-[var(--sand)] p-3">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <button
                type="button"
                className="w-full flex items-center gap-3 rounded-sm px-2 py-2 text-left hover:bg-[var(--sand)] transition-colors outline-none"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--oxblood)] text-[var(--cream)] text-[13px] font-semibold">
                  {initials(name)}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-[13px] font-semibold text-[var(--ink)] truncate">
                    {name}
                  </span>
                  <span className="block text-[11px] text-[var(--warm-grey)] truncate">
                    {ROLE_LABEL[role]}
                  </span>
                </span>
              </button>
            }
          />
          <DropdownMenuContent align="end" side="top" className="w-56">
            <div className="px-2 py-1.5 text-[11px] text-[var(--warm-grey)] truncate">
              {email}
            </div>
            <DropdownMenuSeparator />
            <form action={signOutAction}>
              <DropdownMenuItem
                render={
                  <button type="submit" className="w-full">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </button>
                }
              />
            </form>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </aside>
  );
}

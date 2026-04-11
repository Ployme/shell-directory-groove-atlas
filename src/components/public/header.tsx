"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useSavedShops } from "@/components/directory/saved-shops-context";

const NAV = [
  { href: "/shops", label: "Shops" },
  { href: "/regions", label: "Regions" },
  { href: "/map", label: "Map" },
  { href: "/genres", label: "Genres" },
  { href: "/about", label: "About" },
] as const;

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  const { savedCount } = useSavedShops();

  return (
    <header className="sticky top-0 z-40 h-[72px] bg-[var(--cream)] border-b border-[var(--sand)]">
      <div className="max-w-6xl mx-auto h-full px-6 flex items-center justify-between relative">
        {/* Mobile menu trigger */}
        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <button
                  type="button"
                  aria-label="Open menu"
                  className="h-10 w-10 inline-flex items-center justify-center rounded-sm text-[var(--ink)] hover:bg-[var(--sand)] transition-colors"
                >
                  <Menu className="h-5 w-5" />
                </button>
              }
            />
            <SheetContent side="left" className="bg-[var(--cream)] w-72">
              <SheetHeader>
                <SheetTitle
                  className="text-[24px] text-[var(--ink)]"
                  style={{
                    fontFamily: "var(--font-display), Georgia, serif",
                    fontWeight: 800,
                  }}
                >
                  Groove Atlas
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-2 px-2 flex flex-col gap-1">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 rounded-sm text-[15px] font-medium text-[var(--ink)] hover:bg-[var(--sand)]"
                >
                  Home
                </Link>
                {NAV.map((n) => (
                  <Link
                    key={n.href}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="px-3 py-2 rounded-sm text-[15px] font-medium text-[var(--ink)] hover:bg-[var(--sand)]"
                  >
                    {n.label}
                  </Link>
                ))}
                {savedCount > 0 && (
                  <Link
                    href="/saved"
                    onClick={() => setOpen(false)}
                    className="px-3 py-2 rounded-sm text-[15px] font-medium text-[var(--ink)] hover:bg-[var(--sand)]"
                  >
                    Saved ({savedCount})
                  </Link>
                )}
                <Link
                  href="/submit"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 rounded-sm text-[15px] font-medium text-[var(--oxblood)] hover:bg-[var(--sand)]"
                >
                  Submit a shop
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        {/* Wordmark */}
        <Link
          href="/"
          className="text-[24px] text-[var(--ink)] tracking-tight leading-none"
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontWeight: 800,
          }}
        >
          Groove Atlas
        </Link>

        {/* Centre nav (desktop only) */}
        <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-8">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-[14px] font-medium text-[var(--ink)] hover:text-[var(--oxblood)] transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        {/* Right cluster: Saved + Submit */}
        <div className="hidden md:flex items-center gap-5">
          {savedCount > 0 && (
            <Link
              href="/saved"
              className="inline-flex items-center text-[13px] font-medium text-[var(--ink)] hover:text-[var(--oxblood)] transition-colors"
            >
              Saved{" "}
              <span className="ml-1 tabular-nums text-[var(--warm-grey)]">
                ({savedCount})
              </span>
            </Link>
          )}
          <Link
            href="/submit"
            className="inline-flex items-center text-[13px] font-medium text-[var(--ink)] hover:text-[var(--oxblood)] transition-colors"
          >
            Submit a shop →
          </Link>
        </div>
      </div>
    </header>
  );
}

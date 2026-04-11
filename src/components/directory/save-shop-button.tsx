"use client";

import { Heart } from "lucide-react";
import { useSavedShops } from "./saved-shops-context";
import { cn } from "@/lib/utils";

interface Props {
  shopId: string;
  className?: string;
}

export function SaveShopButton({ shopId, className }: Props) {
  const { isSaved, toggleSaved } = useSavedShops();
  const saved = isSaved(shopId);
  return (
    <button
      type="button"
      aria-label={saved ? "Remove from saved" : "Save this shop"}
      aria-pressed={saved}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleSaved(shopId);
      }}
      className={cn(
        "absolute top-2 right-2 z-10 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-[var(--cream)]/90 backdrop-blur-sm hover:bg-[var(--cream)] transition-colors shadow-sm",
        className
      )}
    >
      <Heart
        width={18}
        height={18}
        strokeWidth={1.75}
        className={
          saved
            ? "fill-[var(--oxblood)] text-[var(--oxblood)]"
            : "fill-none text-[var(--ink)]"
        }
      />
    </button>
  );
}

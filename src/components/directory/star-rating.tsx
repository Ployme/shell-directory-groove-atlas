import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  /** Rating from 0 to 5. Decimals are floored to nearest int for display. */
  value: number;
  /** Star size in px. */
  size?: number;
  className?: string;
}

/**
 * Display-only star rating. Filled stars in oxblood, empty in sand-dark.
 * For interactive 1–5 star input use <StarRatingInput>.
 */
export function StarRating({ value, size = 16, className }: Props) {
  const filled = Math.round(value);
  return (
    <div
      className={cn("inline-flex items-center gap-0.5", className)}
      role="img"
      aria-label={`${value} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          width={size}
          height={size}
          aria-hidden
          className={
            i <= filled
              ? "fill-[var(--oxblood)] text-[var(--oxblood)]"
              : "fill-[var(--sand)] text-[var(--sand)]"
          }
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

// Deterministic gradient placeholder for shop cards and hero bands.
// Same hash-to-gradient pattern as Oliveto's ProductImage — the gradient
// is derived from the shop id so every card for a given shop stays
// stable across renders, but the gallery as a whole feels varied.
//
// No network images for Groove Atlas. Every shop gets one of these.

const PALETTES: Array<[string, string, string]> = [
  // oxblood-led
  ["#8B1E2F", "#6B1723", "#1A1A1A"],
  // mustard-led
  ["#D9A441", "#A67C28", "#1A1A1A"],
  // deep teal
  ["#1F4A4B", "#0F2A2B", "#1A1A1A"],
  // terracotta
  ["#B85C38", "#7A3A22", "#1A1A1A"],
  // forest
  ["#3C5A3C", "#1F2F1F", "#1A1A1A"],
  // plum
  ["#5C2A5C", "#331533", "#1A1A1A"],
  // navy
  ["#1F2D4A", "#0F1828", "#1A1A1A"],
  // burnt orange
  ["#C77B3C", "#7A4721", "#1A1A1A"],
];

function hash(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) {
    h = (h * 31 + id.charCodeAt(i)) >>> 0;
  }
  return h;
}

function gradientFor(id: string): string {
  const [a, b, c] = PALETTES[hash(id) % PALETTES.length];
  const angle = 120 + (hash(id + "a") % 60); // 120–179°
  return `linear-gradient(${angle}deg, ${a} 0%, ${b} 60%, ${c} 100%)`;
}

/**
 * Two-character initials from a shop name for the gradient overlay.
 * Keeps acronyms readable — "Three Stylus" → "TS", "Auld Reekie" → "AR".
 */
function initials(name: string): string {
  return (
    name
      .split(/\s+/)
      .filter((w) => /[A-Za-z]/.test(w[0] ?? ""))
      .slice(0, 2)
      .map((w) => w[0]!.toUpperCase())
      .join("") || "??"
  );
}

type Size = "card" | "hero";

interface Props {
  id: string;
  name: string;
  size?: Size;
  className?: string;
}

export function ShopImage({
  id,
  name,
  size = "card",
  className = "",
}: Props) {
  const background = gradientFor(id);

  if (size === "hero") {
    return (
      <div
        aria-hidden
        className={`relative w-full overflow-hidden ${className}`}
        style={{
          minHeight: "240px",
          background,
        }}
      >
        <span
          className="absolute inset-0 flex items-center justify-center text-[120px] text-[var(--cream)]/10 md:text-[200px]"
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontWeight: 800,
            letterSpacing: "-0.04em",
          }}
        >
          {initials(name)}
        </span>
      </div>
    );
  }

  // card — 4:3 aspect
  return (
    <div
      aria-hidden
      className={`relative w-full overflow-hidden rounded-sm ${className}`}
      style={{ aspectRatio: "4 / 3", background }}
    >
      <span
        className="absolute inset-0 flex items-center justify-center text-[72px] text-[var(--cream)]/15"
        style={{
          fontFamily: "var(--font-display), Georgia, serif",
          fontWeight: 800,
          letterSpacing: "-0.03em",
        }}
      >
        {initials(name)}
      </span>
    </div>
  );
}

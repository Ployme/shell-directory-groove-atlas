import Link from "next/link";

const FOOTER_NAV = [
  { href: "/", label: "Home" },
  { href: "/shops", label: "Shops" },
  { href: "/regions", label: "Regions" },
  { href: "/genres", label: "Genres" },
  { href: "/about", label: "About" },
  { href: "/submit", label: "Submit a shop" },
] as const;

export function PublicFooter() {
  return (
    <footer className="mt-20 bg-[var(--ink)] text-[var(--cream)]">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <span
              className="text-[20px] text-[var(--cream)] tracking-tight leading-none"
              style={{
                fontFamily: "var(--font-display), Georgia, serif",
                fontWeight: 700,
              }}
            >
              Groove Atlas
            </span>
            <p className="mt-3 text-[14px] text-[var(--warm-grey)]">
              The record shops worth the detour.
            </p>
            <p className="mt-4 text-[14px] text-[var(--warm-grey)]">
              Hand-picked by people who actually shop in them.
            </p>
          </div>

          <div>
            <h3 className="text-[11px] uppercase tracking-[0.18em] text-[var(--warm-grey)]">
              Browse
            </h3>
            <ul className="mt-4 space-y-2">
              {FOOTER_NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="text-[14px] text-[var(--cream)] hover:text-[var(--mustard)] transition-colors"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:text-right">
            <p className="text-[12px] text-[var(--warm-grey)]">
              A Ployme reference shell.
            </p>
            <p className="mt-1 text-[12px] text-[var(--warm-grey)]">
              © 2026 Groove Atlas
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

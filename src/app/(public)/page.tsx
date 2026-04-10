import Link from "next/link";

export default function HomePage() {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-20 pb-24 md:pt-24 md:pb-24">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--mustard)]">
        UK Independent Record Shops · Curated
      </p>

      <h1
        className="mt-6 text-[var(--ink)] tracking-tight leading-[0.98] text-[52px] md:text-[80px] max-w-4xl"
        style={{
          fontFamily: "var(--font-display), Georgia, serif",
          fontWeight: 800,
        }}
      >
        The record shops worth the detour.
      </h1>

      <p className="mt-8 max-w-2xl text-[16px] md:text-[18px] leading-relaxed text-[var(--warm-grey)]">
        24 shops across the UK, hand-picked and honestly reviewed. No
        pay-to-list. No auto-scraped data. Just the places we&apos;d send a
        friend.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Link
          href="/shops"
          className="inline-flex items-center justify-center h-12 px-6 rounded-sm bg-[var(--oxblood)] hover:bg-[var(--oxblood-dark)] text-[var(--cream)] text-[14px] font-semibold tracking-tight transition-colors"
        >
          Browse all shops
        </Link>
        <Link
          href="/about"
          className="inline-flex items-center justify-center h-12 px-6 rounded-sm border border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--ink)]/5 text-[14px] font-semibold tracking-tight transition-colors"
        >
          Why we made this
        </Link>
      </div>
    </section>
  );
}

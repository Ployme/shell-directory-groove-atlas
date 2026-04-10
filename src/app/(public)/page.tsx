import Link from "next/link";
import { shopsProvider } from "@/lib/providers";
import {
  GENRE_LABELS,
  REGION_LABELS,
  regionLabel,
  type Genre,
  type Region,
} from "@/lib/types";
import { ShopCard } from "@/components/directory/shop-card";

export default async function HomePage() {
  const shops = await shopsProvider.list();

  const featured = shops.filter((s) => s.featured);

  // Region counts, in the order REGION_LABELS declares them
  const regionCounts = (Object.keys(REGION_LABELS) as Region[]).map((r) => ({
    region: r,
    count: shops.filter((s) => s.region === r).length,
  }));

  // Genre counts — only genres that appear on at least one shop
  const genreCounts = (Object.keys(GENRE_LABELS) as Genre[])
    .map((g) => ({
      genre: g,
      count: shops.filter((s) => s.genres.includes(g)).length,
    }))
    .filter((x) => x.count > 0);

  return (
    <>
      {/* Hero */}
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

      {/* Featured shops */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-24">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--mustard)]">
          Featured
        </p>
        <h2
          className="mt-3 text-[var(--ink)] tracking-tight text-[32px] md:text-[36px]"
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontWeight: 800,
          }}
        >
          This month&apos;s pick of the pick
        </h2>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {featured.map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/shops"
            className="text-[15px] font-semibold text-[var(--oxblood)] hover:text-[var(--oxblood-dark)]"
          >
            See all 24 shops →
          </Link>
        </div>
      </section>

      {/* Browse by region */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-24">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--mustard)]">
          By region
        </p>
        <h2
          className="mt-3 text-[var(--ink)] tracking-tight text-[32px] md:text-[36px]"
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontWeight: 800,
          }}
        >
          Across the UK
        </h2>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {regionCounts.map(({ region, count }) => (
            <Link
              key={region}
              href={`/regions/${region}`}
              className="group flex items-start justify-between rounded-sm bg-[var(--sand)] p-6 transition-colors hover:bg-[var(--sand)]/80"
            >
              <div>
                <h3
                  className="text-[22px] tracking-tight text-[var(--ink)]"
                  style={{
                    fontFamily: "var(--font-display), Georgia, serif",
                    fontWeight: 700,
                  }}
                >
                  {regionLabel(region)}
                </h3>
                <p className="mt-1 text-[13px] text-[var(--warm-grey)] tabular-nums">
                  {count} {count === 1 ? "shop" : "shops"}
                </p>
              </div>
              <span
                aria-hidden
                className="text-[var(--oxblood)] text-[20px] leading-none group-hover:translate-x-0.5 transition-transform"
              >
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Browse by genre */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-24">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--mustard)]">
          By genre
        </p>
        <h2
          className="mt-3 text-[var(--ink)] tracking-tight text-[32px] md:text-[36px]"
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontWeight: 800,
          }}
        >
          Find your sound
        </h2>

        <div className="mt-10 flex flex-wrap gap-3">
          {genreCounts.map(({ genre, count }) => (
            <Link
              key={genre}
              href={`/genres/${genre}`}
              className="inline-flex items-center rounded-sm border border-[var(--sand)] bg-[var(--cream)] px-5 py-3 text-[13px] font-medium text-[var(--ink)] hover:border-[var(--oxblood)] hover:text-[var(--oxblood)] transition-colors"
            >
              {GENRE_LABELS[genre]}{" "}
              <span className="ml-1.5 tabular-nums text-[var(--warm-grey)]">
                ({count})
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Editorial manifesto */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-24">
        <div className="max-w-3xl mx-auto rounded-sm border border-[var(--sand)] bg-[var(--cream)] p-8 md:p-12">
          <h2
            className="text-[28px] md:text-[32px] tracking-tight text-[var(--ink)]"
            style={{
              fontFamily: "var(--font-display), Georgia, serif",
              fontWeight: 800,
            }}
          >
            Why we made this
          </h2>
          <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-[var(--ink)]">
            <p>
              Every record shop in this directory was chosen by someone
              who&apos;s actually been in it. No algorithms. No top-10
              listicles scraped off the internet. No shops we&apos;ve never
              visited, lifted from a Google Maps query at two in the
              morning.
            </p>
            <p>
              Just the shops we&apos;d send a friend to — and the shops
              we&apos;d send a friend far out of their way to visit. We
              don&apos;t take payment to list anyone. We don&apos;t review
              shops we haven&apos;t walked into. If it&apos;s here, it&apos;s
              worth the detour.
            </p>
            <p>
              We&apos;re building slowly on purpose. A dozen good
              recommendations beat a thousand bad ones.
            </p>
          </div>
          <Link
            href="/about"
            className="mt-8 inline-block text-[15px] font-semibold text-[var(--oxblood)] hover:text-[var(--oxblood-dark)]"
          >
            Read the full story →
          </Link>
        </div>
      </section>
    </>
  );
}
